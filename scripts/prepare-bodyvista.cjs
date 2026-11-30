// Run after downloading the pinned BodyVista files into _reference/BodyVista.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const source = path.join(root, '_reference/BodyVista');
const read = name => fs.readFileSync(path.join(source, name));
const tree = JSON.parse(read('tree.json'));
for (const [local, upstream] of Object.entries({
  'catalog.json': 'catalog.json', 'atlas-muscles.json': 'experiments/body-lab/atlas-muscles.json',
  'ASSET_ATTRIBUTION.md': 'experiments/body-lab/ASSET_ATTRIBUTION.md',
  'Z-Anatomy-License.txt': 'experiments/body-lab/licenses/Z-Anatomy-License.txt',
  'THIRD_PARTY_NOTICES.md': 'THIRD_PARTY_NOTICES.md', 'LICENSE': 'LICENSE',
})) {
  const data = read(local);
  assert.equal(crypto.createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex'),
    tree.tree.find(x => x.path === upstream).sha, `pinned source: ${local}`);
}
const raw = read('muscular.js');
const blob = crypto.createHash('sha1').update(`blob ${raw.length}\0`).update(raw).digest('hex');
assert.equal(blob, tree.tree.find(x => x.path === 'assets/muscular.js').sha);
const wrapper = raw.toString().trim();
assert(wrapper.startsWith('window.Bio2MeshAssetReady(') && wrapper.endsWith(');'));
const asset = JSON.parse(wrapper.slice('window.Bio2MeshAssetReady('.length, -2));
const buffer = Buffer.from(asset.glb, 'base64');
assert.equal(buffer.readUInt32LE(0), 0x46546c67);
const jsonSize = buffer.readUInt32LE(12);
const gltf = JSON.parse(buffer.subarray(20, 20 + jsonSize));
const binary = buffer.subarray(28 + jsonSize);
const atlas = JSON.parse(read('atlas-muscles.json'));
const audited = new Set(atlas.parts.map(p => p.id));
const catalog = JSON.parse(read('catalog.json'));
const records = new Map(catalog.parts.map(p => [p.id, p]));
function values(index) {
  const a = gltf.accessors[index], v = gltf.bufferViews[a.bufferView];
  assert(!a.sparse && !v.byteStride);
  const count = a.count * (a.type === 'VEC3' ? 3 : 1);
  const start = (v.byteOffset || 0) + (a.byteOffset || 0);
  const view = new DataView(binary.buffer, binary.byteOffset + start);
  const size = a.componentType === 5123 ? 2 : 4;
  return Array.from({length: count}, (_, i) => a.componentType === 5126
    ? view.getFloat32(i * size, true) : size === 2 ? view.getUint16(i * size, true) : view.getUint32(i * size, true));
}
// 先把每个面片读成原始 Float32，量化要等全局包围盒算出来才能做。
const surfaces = [], provenance = [];
for (const mesh of gltf.meshes) {
  if (!audited.has(mesh.name)) continue;
  const record = records.get(mesh.name), p = mesh.primitives[0];
  const positions = values(p.attributes.POSITION), normals = values(p.attributes.NORMAL), indices = values(p.indices);
  assert(indices.every(i => i >= 0 && i < positions.length / 3 && i < 65536));
  for (let i = 0; i < positions.length; i += 3) {
    const [x, y, z] = positions.slice(i, i + 3);
    positions.splice(i, 3, x * .68, z * .68 - .06, -y * .68);
    const [nx, ny, nz] = normals.slice(i, i + 3);
    normals.splice(i, 3, nx, nz, -ny);
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  positions.forEach((n, i) => { min[i % 3] = Math.min(min[i % 3], n); max[i % 3] = Math.max(max[i % 3], n); });
  const center = min.map((n, i) => (n + max[i]) / 2);
  const region = /trapezius|levator scapulae|sternocleidomastoid|scalene|splenius/.test(record.english) ? 'shoulder-neck'
    : /pectoralis|latissimus|serratus|rhomboid|intercostal|erector spinae/.test(record.english) ? 'chest-back'
    : /glute|iliacus|psoas|piriformis|obturator|gemell/.test(record.english) ? 'hip' : '';
  surfaces.push({id: mesh.name, name: record.name, region, center, radius: Math.hypot(...max.map((n, i) => n - min[i])) / 2,
    positions, normals, indices});
  provenance.push({id: record.id, name: record.name, english: record.english, source_attribution: record.source_attribution});
}
assert.equal(surfaces.length, 460);

// 量化：位置 Float32 → Int16（按全局包围盒归一），法线 Float32 → Int8。
// 全身跨度 1.67 m 分到 65535 级，步长 0.026 mm，画面上看不出来；
// 法线 127 级，着色器里本来就 normalize，只有 1.4° 的取整误差。
// 传输体积 12.3 MB → 7.2 MB（gzip 后 8.5 MB → 4.5 MB），解码回 Float32 是毫秒级。
const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
for (const part of surfaces) for (let i = 0; i < part.positions.length; i += 3) for (let k = 0; k < 3; k++) {
  lo[k] = Math.min(lo[k], part.positions[i + k]); hi[k] = Math.max(hi[k], part.positions[i + k]);
}
const origin = lo.map((n, i) => (n + hi[i]) / 2);
const extent = Math.max(...hi.map((n, i) => (n - lo[i]) / 2));
const LEVELS = 32767;

const chunks = [], parts = [];
let offset = 0;
function append(array, Type) {
  while (offset % 4) { chunks.push(Buffer.alloc(1)); offset++; }
  const data = Buffer.from(new Type(array).buffer);
  const location = [offset, array.length];
  chunks.push(data); offset += data.length;
  return location;
}
for (const part of surfaces) {
  const count = part.positions.length;
  const qPos = new Int16Array(count), qNrm = new Int8Array(count);
  for (let i = 0; i < count; i++) {
    const n = Math.round((part.positions[i] - origin[i % 3]) / extent * LEVELS);
    qPos[i] = Math.max(-LEVELS, Math.min(LEVELS, n));
    qNrm[i] = Math.max(-127, Math.min(127, Math.round(part.normals[i] * 127)));
  }
  parts.push({...part, positions: append(qPos, Int16Array), normals: append(qNrm, Int8Array),
    indices: append(part.indices, Uint16Array)});
}
assert.equal(parts.length, 460);
const output = path.join(root, 'assets/models/bodyvista');
fs.mkdirSync(output, {recursive: true});
const encoded = Buffer.concat(chunks).toString('base64');
const quant = {origin, extent, levels: LEVELS};
fs.writeFileSync(path.join(root, 'assets/js/data/bodyvista.js'), `/* BodyVista ${tree.sha}; 460 audited Z-Anatomy muscle/tendon surfaces; CC BY-SA 4.0. See assets/models/bodyvista. */
(function () {
  const quant = ${JSON.stringify(quant)};
  const metadata = ${JSON.stringify(parts)};
  let parts;
  __M['data/bodyvista'] = { getParts() {
    if (parts) return parts;
    const bytes = Uint8Array.from(atob('${encoded}'), c => c.charCodeAt(0));
    // 位置是 Int16、法线是 Int8，这里一次性还原成 Float32，调用方拿到的仍是普通 Float32Array。
    parts = metadata.map(p => {
      const qp = new Int16Array(bytes.buffer, ...p.positions);
      const positions = new Float32Array(qp.length);
      for (let i = 0; i < qp.length; i++) positions[i] = quant.origin[i % 3] + qp[i] / quant.levels * quant.extent;
      const qn = new Int8Array(bytes.buffer, ...p.normals);
      const normals = new Float32Array(qn.length);
      for (let i = 0; i < qn.length; i++) normals[i] = qn[i] / 127;
      return {...p, positions, normals, indices: new Uint16Array(bytes.buffer, ...p.indices)};
    });
    return parts;
  } };
})();
`);
for (const file of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'ASSET_ATTRIBUTION.md', 'Z-Anatomy-License.txt', 'atlas-muscles.json']) fs.copyFileSync(path.join(source, file), path.join(output, file));
fs.writeFileSync(path.join(output, 'provenance.json'), JSON.stringify({repository: 'https://github.com/FreedomIntelligence/BodyVista', commit: tree.sha,
  license: 'CC BY-SA 4.0; retain BodyParts3D CC BY-SA 2.1 Japan attribution',
  modifications: 'Selected the 460 audited muscle/tendon IDs; reused main-atlas display geometry; changed coordinates to Y-up and uniformly scaled; quantized positions to 16-bit integers and normals to 8-bit integers over the whole-body bounding box, decoded to Float32 in the browser; repacked as local typed arrays. No motion bindings or force data reused.', parts: provenance}, null, 2));
console.log(`Prepared ${parts.length} surfaces, ${(offset / 1024 / 1024).toFixed(1)} MiB quantized geometry.`);
