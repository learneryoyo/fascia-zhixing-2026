/* components/body-map —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { regions } = __M["data/regions"];
  const { structures, structureById } = __M["data/structures"];
  const { attr, esc } = __M["ui"];

/**
 * Schematic 3D body.
 *
 * Ellipsoids and capsules, drawn with a few dozen lines of WebGL. No model
 * file and no external service, so the page still opens from disk.
 * shortcut: proportions are invented, not scanned anatomy; swap in a glTF
 * only if a licensed mesh exists and the site is served over http.
 */

const MARKERS = {
  "st-upper-trap": [0.13, 0.5, -0.11],
  "st-levator": [-0.11, 0.54, -0.1],
  "st-cervical-fascia": [0, 0.6, -0.09],
  "st-pec-major": [0.1, 0.3, 0.12],
  "st-latissimus": [-0.15, 0.16, -0.11],
  "st-thoracolumbar-fascia": [0, 0.04, -0.12],
  "st-glute-medius": [0.11, -0.16, -0.11],
  "st-iliopsoas": [-0.06, -0.05, 0.12],
  "st-hip-joint": [0.12, -0.1, 0.1],
};

/** 使用真实 BodyVista 肌肉模型的槽位；其余槽位沿用椭球示意人体。 */
const REAL_SLOTS = new Set([
  "board",
  "explore",
  "posture",
  "posture-stage",
  "posture-workbench",
  "home",
]);

const poses = {};

function poseFor(slot) {
  if (!poses[slot]) poses[slot] = { yaw: Math.PI, pitch: 0, view: "" };
  return poses[slot];
}

function applyView(pose, view) {
  const next = view === "front" ? "front" : "back";
  if (pose.view === next) return;
  pose.view = next;
  pose.yaw = next === "front" ? 0 : Math.PI;
  pose.pitch = 0;
}

function ellipsoid(cx, cy, cz, rx, ry, rz, lat, lon) {
  const positions = [];
  const normals = [];
  const indices = [];
  for (let i = 0; i <= lat; i++) {
    const theta = (i / lat) * Math.PI;
    const st = Math.sin(theta);
    const ct = Math.cos(theta);
    for (let j = 0; j <= lon; j++) {
      const phi = (j / lon) * Math.PI * 2;
      const nx = st * Math.cos(phi);
      const ny = ct;
      const nz = st * Math.sin(phi);
      positions.push(cx + nx * rx, cy + ny * ry, cz + nz * rz);
      const ix = nx / rx;
      const iy = ny / ry;
      const iz = nz / rz;
      const len = Math.hypot(ix, iy, iz) || 1;
      normals.push(ix / len, iy / len, iz / len);
    }
  }
  const stride = lon + 1;
  for (let i = 0; i < lat; i++) {
    for (let j = 0; j < lon; j++) {
      const a = i * stride + j;
      const b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { positions, normals, indices };
}

function sphere(cx, cy, cz, r, lat, lon) {
  return ellipsoid(cx, cy, cz, r, r, r, lat || 14, lon || 18);
}

function cylinder(ax, ay, az, bx, by, bz, r0, r1, segs) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1;
  const yx = dx / len;
  const yy = dy / len;
  const yz = dz / len;
  let hx = 0;
  let hy = 1;
  let hz = 0;
  if (Math.abs(yy) > 0.9) {
    hx = 1;
    hy = 0;
  }
  let sx = hy * yz - hz * yy;
  let sy = hz * yx - hx * yz;
  let sz = hx * yy - hy * yx;
  const sl = Math.hypot(sx, sy, sz) || 1;
  sx /= sl;
  sy /= sl;
  sz /= sl;
  const fx = yy * sz - yz * sy;
  const fy = yz * sx - yx * sz;
  const fz = yx * sy - yy * sx;
  const positions = [];
  const normals = [];
  const indices = [];
  const n = segs || 16;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const nx = sx * c + fx * s;
    const ny = sy * c + fy * s;
    const nz = sz * c + fz * s;
    positions.push(ax + nx * r0, ay + ny * r0, az + nz * r0);
    normals.push(nx, ny, nz);
    positions.push(bx + nx * r1, by + ny * r1, bz + nz * r1);
    normals.push(nx, ny, nz);
  }
  for (let i = 0; i < n; i++) {
    const o = i * 2;
    indices.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  }
  return { positions, normals, indices };
}

function lathe(points, segs) {
  const positions = [];
  const normals = [];
  const indices = [];
  const n = segs || 22;
  points.forEach((point, i) => {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    const dy = next[0] - prev[0] || 1;
    const dr = next[1] - prev[1];
    let ox = dy;
    let oy = -dr;
    const ol = Math.hypot(ox, oy) || 1;
    ox /= ol;
    oy /= ol;
    for (let j = 0; j <= n; j++) {
      const a = (j / n) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      positions.push(c * point[1], point[0], s * point[2]);
      const nx = c * ox;
      const nz = s * ox;
      const len = Math.hypot(nx, oy, nz) || 1;
      normals.push(nx / len, oy / len, nz / len);
    }
  });
  const stride = n + 1;
  for (let i = 0; i < points.length - 1; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * stride + j;
      const b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { positions, normals, indices };
}

function disc(y, r, segs) {
  const positions = [0, y, 0];
  const normals = [0, 1, 0];
  const indices = [];
  const n = segs || 28;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    positions.push(Math.cos(a) * r, y, Math.sin(a) * r);
    normals.push(0, 1, 0);
  }
  for (let i = 1; i <= n; i++) indices.push(0, i, i + 1);
  return { positions, normals, indices };
}

function merge(parts) {
  const positions = [];
  const normals = [];
  const indices = [];
  parts.forEach((part) => {
    const offset = positions.length / 3;
    positions.push(...part.positions);
    normals.push(...part.normals);
    part.indices.forEach((index) => indices.push(index + offset));
  });
  return { positions, normals, indices };
}

function mirrorX(mesh) {
  const positions = mesh.positions.map((value, index) => (index % 3 === 0 ? -value : value));
  const normals = mesh.normals.map((value, index) => (index % 3 === 0 ? -value : value));
  const indices = [];
  for (let i = 0; i < mesh.indices.length; i += 3) {
    indices.push(mesh.indices[i], mesh.indices[i + 2], mesh.indices[i + 1]);
  }
  return { positions, normals, indices };
}

function inflate(mesh, scale) {
  let x = 0;
  let y = 0;
  let z = 0;
  let n = 0;
  for (let i = 0; i < mesh.positions.length; i += 3) {
    x += mesh.positions[i];
    y += mesh.positions[i + 1];
    z += mesh.positions[i + 2];
    n += 1;
  }
  x /= n;
  y /= n;
  z /= n;
  const positions = [];
  for (let i = 0; i < mesh.positions.length; i += 3) {
    positions.push(
      x + (mesh.positions[i] - x) * scale,
      y + (mesh.positions[i + 1] - y) * scale,
      z + (mesh.positions[i + 2] - z) * scale,
    );
  }
  return { positions, normals: mesh.normals, indices: mesh.indices };
}

function checkMesh(mesh, name) {
  const verts = mesh.positions.length / 3;
  const bad =
    mesh.positions.length % 3 !== 0 ||
    mesh.normals.length !== mesh.positions.length ||
    mesh.indices.length % 3 !== 0 ||
    mesh.indices.length < 3 ||
    mesh.indices.some((index) => index < 0 || index >= verts);
  if (bad) throw new Error("body mesh " + name);
}

function buildFigure() {
  const head = sphere(0, 0.74, 0.01, 0.105, 16, 20);
  const torsoProfile = [
    [0.6, 0.046, 0.046],
    [0.54, 0.1, 0.07],
    [0.48, 0.23, 0.09],
    [0.4, 0.175, 0.095],
    [0.3, 0.158, 0.098],
    [0.18, 0.132, 0.084],
    [0.08, 0.148, 0.094],
    [-0.04, 0.168, 0.104],
    [-0.14, 0.158, 0.096],
    [-0.24, 0.08, 0.055],
  ];
  const torso = lathe(torsoProfile, 24);
  const shoulderZone = lathe(torsoProfile.slice(0, 4), 24);
  const chestZone = lathe(torsoProfile.slice(3, 7), 24);
  const hip = lathe(torsoProfile.slice(6), 24);
  const arm = merge([
    cylinder(0.18, 0.46, 0.02, 0.28, 0.2, 0.04, 0.048, 0.04, 14),
    sphere(0.28, 0.2, 0.04, 0.042, 10, 12),
    cylinder(0.28, 0.2, 0.04, 0.3, 0.0, 0.05, 0.038, 0.03, 12),
    sphere(0.3, 0.0, 0.05, 0.032, 10, 12),
  ]);
  const leg = merge([
    cylinder(0.075, -0.16, 0.01, 0.09, -0.52, 0.02, 0.06, 0.046, 14),
    sphere(0.09, -0.52, 0.02, 0.05, 10, 12),
    cylinder(0.09, -0.52, 0.02, 0.07, -0.9, 0.015, 0.044, 0.032, 12),
    sphere(0.07, -0.9, 0.015, 0.034, 10, 12),
  ]);
  const limbs = merge([arm, mirrorX(arm), leg, mirrorX(leg)]);
  const figure = {
    shadow: disc(-0.97, 0.34, 28),
    body: merge([head, torso, limbs]),
    zones: [
      { id: "shoulder-neck", mesh: merge([head, shoulderZone]), shell: inflate(shoulderZone, 1.05) },
      { id: "chest-back", mesh: chestZone, shell: inflate(chestZone, 1.05) },
      { id: "hip", mesh: hip, shell: inflate(hip, 1.05) },
    ],
    marker: sphere(0, 0, 0, 1, 8, 10),
  };
  checkMesh(figure.body, "body");
  figure.zones.forEach((zone) => checkMesh(zone.mesh, zone.id));
  const sample = [0.2, -0.4, 0.7];
  const turned = applyModel(sample, 1.1, -0.4);
  const back = invModel(turned, 1.1, -0.4);
  const drift = Math.hypot(back[0] - sample[0], back[1] - sample[1], back[2] - sample[2]);
  const byMatrix = transformPoint(modelMatrix(1.1, -0.4), sample);
  const matrixDrift = Math.hypot(byMatrix[0] - turned[0], byMatrix[1] - turned[1], byMatrix[2] - turned[2]);
  if (drift > 1e-4 || matrixDrift > 1e-4) throw new Error("body rotation inverse");
  return figure;
}

const figure = buildFigure();

function applyModel(v, yaw, pitch) {
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  const y = v[1] * cx - v[2] * sx;
  const z = v[1] * sx + v[2] * cx;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  return [v[0] * cy + z * sy, y, -v[0] * sy + z * cy];
}

function invModel(v, yaw, pitch) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = v[0] * cy - v[2] * sy;
  const z1 = v[0] * sy + v[2] * cy;
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  return [x1, v[1] * cx + z1 * sx, -v[1] * sx + z1 * cx];
}

function mat4mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] =
        a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

function modelMatrix(yaw, pitch) {
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const rx = new Float32Array([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]);
  const ry = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
  return mat4mul(ry, rx);
}

function perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  const o = new Float32Array(16);
  o[0] = f / aspect;
  o[5] = f;
  o[10] = (far + near) * nf;
  o[11] = -1;
  o[14] = 2 * far * near * nf;
  return o;
}

function lookAt(eye, center, up) {
  let zx = eye[0] - center[0];
  let zy = eye[1] - center[1];
  let zz = eye[2] - center[2];
  let len = Math.hypot(zx, zy, zz);
  zx /= len;
  zy /= len;
  zz /= len;
  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz);
  xx /= len;
  xy /= len;
  xz /= len;
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;
  const o = new Float32Array(16);
  o[0] = xx;
  o[1] = yx;
  o[2] = zx;
  o[4] = xy;
  o[5] = yy;
  o[6] = zy;
  o[8] = xz;
  o[9] = yz;
  o[10] = zz;
  o[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  o[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  o[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  o[15] = 1;
  return { matrix: o, right: [xx, xy, xz], camUp: [yx, yy, yz], back: [zx, zy, zz] };
}

function normalMatrix(model) {
  return new Float32Array([
    model[0], model[1], model[2],
    model[4], model[5], model[6],
    model[8], model[9], model[10],
  ]);
}

function markerMatrix(yaw, pitch, center, radius) {
  const pose = modelMatrix(yaw, pitch);
  const t = new Float32Array(16);
  t[0] = radius;
  t[5] = radius;
  t[10] = radius;
  t[15] = 1;
  t[12] = center[0];
  t[13] = center[1];
  t[14] = center[2];
  return mat4mul(pose, t);
}

function readColor(value) {
  const probe = document.createElement("span");
  probe.style.color = value;
  probe.hidden = true;
  document.body.appendChild(probe);
  const raw = getComputedStyle(probe).color;
  probe.remove();
  const parts = raw.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return [0.72, 0.78, 0.75];
  return [Number(parts[0]) / 255, Number(parts[1]) / 255, Number(parts[2]) / 255];
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log || "shader");
  }
  return shader;
}

function program(gl) {
  const vs = compile(
    gl,
    gl.VERTEX_SHADER,
    "attribute vec3 aPos;attribute vec3 aNrm;uniform mat4 uMvp;uniform mat3 uNrm;varying vec3 vN;void main(){vN=uNrm*aNrm;gl_Position=uMvp*vec4(aPos,1.0);}",
  );
  const fs = compile(
    gl,
    gl.FRAGMENT_SHADER,
    "precision mediump float;varying vec3 vN;uniform vec3 uColor;uniform float uLit;uniform float uAlpha;void main(){vec3 n=normalize(vN);float lambert=max(dot(n,normalize(vec3(0.28,0.86,0.42))),0.0);float fill=max(dot(n,normalize(vec3(-0.45,0.15,-0.25))),0.0);float shade=mix(1.0,0.34+0.66*lambert+0.14*fill,uLit);float rim=pow(1.0-max(dot(n,normalize(vec3(0.0,0.12,1.0))),0.0),2.2);vec3 color=uColor*shade+vec3(0.86,0.93,0.9)*rim*0.2*uLit;gl_FragColor=vec4(color,uAlpha);}",
  );
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
  return {
    prog,
    aPos: gl.getAttribLocation(prog, "aPos"),
    aNrm: gl.getAttribLocation(prog, "aNrm"),
    uMvp: gl.getUniformLocation(prog, "uMvp"),
    uNrm: gl.getUniformLocation(prog, "uNrm"),
    uColor: gl.getUniformLocation(prog, "uColor"),
    uLit: gl.getUniformLocation(prog, "uLit"),
    uAlpha: gl.getUniformLocation(prog, "uAlpha"),
  };
}

function upload(gl, mesh) {
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.positions), gl.STATIC_DRAW);
  const nbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, nbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.normals), gl.STATIC_DRAW);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.indices), gl.STATIC_DRAW);
  return { vbo, nbo, ibo, count: mesh.indices.length };
}

function triangles(mesh) {
  const out = [];
  const p = mesh.positions;
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const a = mesh.indices[i] * 3;
    const b = mesh.indices[i + 1] * 3;
    const c = mesh.indices[i + 2] * 3;
    out.push([
      [p[a], p[a + 1], p[a + 2]],
      [p[b], p[b + 1], p[b + 2]],
      [p[c], p[c + 1], p[c + 2]],
    ]);
  }
  return out;
}

const zoneTris = figure.zones.map((zone) => ({ id: zone.id, tris: triangles(zone.mesh) }));

function hitTri(ro, rd, tri) {
  const a = tri[0];
  const b = tri[1];
  const c = tri[2];
  const e1x = b[0] - a[0];
  const e1y = b[1] - a[1];
  const e1z = b[2] - a[2];
  const e2x = c[0] - a[0];
  const e2y = c[1] - a[1];
  const e2z = c[2] - a[2];
  const px = rd[1] * e2z - rd[2] * e2y;
  const py = rd[2] * e2x - rd[0] * e2z;
  const pz = rd[0] * e2y - rd[1] * e2x;
  const det = e1x * px + e1y * py + e1z * pz;
  if (Math.abs(det) < 1e-6) return null;
  const inv = 1 / det;
  const tx = ro[0] - a[0];
  const ty = ro[1] - a[1];
  const tz = ro[2] - a[2];
  const u = (tx * px + ty * py + tz * pz) * inv;
  if (u < 0 || u > 1) return null;
  const qx = ty * e1z - tz * e1y;
  const qy = tz * e1x - tx * e1z;
  const qz = tx * e1y - ty * e1x;
  const v = (rd[0] * qx + rd[1] * qy + rd[2] * qz) * inv;
  if (v < 0 || u + v > 1) return null;
  const t = (e2x * qx + e2y * qy + e2z * qz) * inv;
  return t > 0.001 ? t : null;
}

function hitSphere(ro, rd, center, radius) {
  const ox = ro[0] - center[0];
  const oy = ro[1] - center[1];
  const oz = ro[2] - center[2];
  const b = ox * rd[0] + oy * rd[1] + oz * rd[2];
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const h = b * b - c;
  if (h < 0) return null;
  const t = -b - Math.sqrt(h);
  return t > 0.001 ? t : null;
}

function transformPoint(m, v) {
  return [
    m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12],
    m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13],
    m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14],
  ];
}

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

const sessions = {};
let anatomyBatchCache;

// Keep WebGL 1's 16-bit indices while reducing hundreds of draws to a few batches.
function batchParts(parts) {
  const batches = [];
  for (const region of new Set(parts.map(p => p.region))) {
    let group = [], vertices = 0;
    const flush = () => { if (group.length) batches.push({ region, mesh: merge(group) }); group = []; vertices = 0; };
    for (const part of parts.filter(p => p.region === region)) {
      if (vertices + part.positions.length / 3 > 60000) flush();
      group.push(part); vertices += part.positions.length / 3;
    }
    flush();
  }
  return batches;
}

function setBodyMapScale(root, scale, reset = false) {
  const map = root?.querySelector?.('.body-map');
  const session = sessions[map?.dataset.bodySlot];
  if (reset) session?.reset();
  else session?.setScale(scale);
}

/**
 * 原地更新已存在的画布：只改状态属性，不重建 DOM、不重建 WebGL 会话。
 * 真实模型有 460 个表面，重绘一次要重新上传全部顶点，切换体态时不能走这条路。
 * @returns {boolean} 宿主里没有画布时返回 false，调用方应重新渲染并 bindBodyMap
 */
function setBodyMapState(root, { regionId, structureId, view, scale, tensionChain } = {}) {
  const map = root?.querySelector?.('.body-map');
  if (!map) return false;

  const slot = map.dataset.bodySlot || "figure";
  const pose = poseFor(slot);

  if (regionId !== undefined) map.dataset.bodyRegion = regionId || "";
  if (structureId !== undefined) map.dataset.bodyStructure = structureId || "";
  if (view) {
    applyView(pose, view);
    map.dataset.bodyView = view === "front" ? "front" : "back";
  }
  if (Number.isFinite(scale)) {
    const session = sessions[slot];
    if (session) session.setScale(scale);
    else map.dataset.bodyScale = String(scale);
  }
  if (tensionChain !== undefined) {
    const on = Boolean(
      tensionChain && tensionChain.active && tensionChain.shortRegionId && tensionChain.longRegionId,
    );
    map.dataset.chainActive = on ? "1" : "0";
    map.dataset.chainShort = on ? tensionChain.shortRegionId : "";
    map.dataset.chainLong = on ? tensionChain.longRegionId : "";
  }
  return true;
}

function bodyMapMarkup({
  selectedRegionId,
  selectedStructureId = "",
  view = "back",
  scale = 1,
  slot = "figure",
  tensionChain = null,
  poster = null,
  hint = "",
} = {}) {
  const pose = poseFor(slot);
  applyView(pose, view);
  const selectedRegion = regions.find((region) => region.id === selectedRegionId);
  const selectedStructure = structureById(selectedStructureId);
  const caption = selectedStructure
    ? `<div class="body-map__caption">
        <span class="body-map__caption-code">${esc(selectedStructure.latin)}</span>
        <strong>${esc(selectedStructure.name)}</strong>
      </div>`
    : "";
  const facing = view === "front" ? "正面朝前" : "背面朝前";
  const real = REAL_SLOTS.has(slot);
  const anatomy = real && __M["data/bodyvista"];
  if (slot === "board" && pose.scale) scale = pose.scale;
  const chainOn = Boolean(tensionChain && tensionChain.active && tensionChain.shortRegionId && tensionChain.longRegionId);
  const loadState = real ? (anatomy ? "ready" : "idle") : "";
  // 海报图先出图，模型就绪后由 CSS 淡出；WebGL 不可用时它就是最终画面。
  const posterMarkup = poster
    ? `<img class="body-map__poster" src="${attr(poster.src)}"${
        poster.width ? ` width="${Number(poster.width)}"` : ""
      }${poster.height ? ` height="${Number(poster.height)}"` : ""} alt="${attr(
        poster.alt || "",
      )}" decoding="async"${poster.priority ? ' fetchpriority="high"' : ""} />`
    : "";
  return `
    <div class="body-map" data-body-slot="${attr(slot)}" data-body-load="${loadState}" data-body-view="${attr(
      view,
    )}" data-body-scale="${Number(scale) || 1}" data-body-region="${attr(
      selectedRegionId || "",
    )}" data-body-structure="${attr(selectedStructureId || "")}" data-chain-active="${
      chainOn ? "1" : "0"
    }" data-chain-short="${attr(tensionChain?.shortRegionId || "")}" data-chain-long="${attr(
      tensionChain?.longRegionId || "",
    )}">
      <div class="body-map__stage">
        ${posterMarkup}
        <canvas class="body-map__canvas" tabindex="0" aria-label="可旋转的人体示意，${facing}，当前选中${attr(
          selectedRegion?.name ?? "",
        )}。按住拖拽旋转，左右方向键切换区域。"></canvas>
        ${real ? `<p class="body-map__loading" role="status">肌肉模型加载中（约 5 MB，慢网络请稍等）…</p>` : ""}
      </div>
      ${anatomy && slot === "board" ? `<div class="body-map__tools" role="group" aria-label="模型缩放">
        <button type="button" data-body-action="out" aria-label="缩小模型">−</button>
        <output data-body-zoom>${Math.round(scale * 100)}%</output>
        <button type="button" data-body-action="in" aria-label="放大模型">＋</button>
        <button type="button" data-body-action="reset">复位</button></div>` : ""}
      <p class="body-map__hint">${esc(
        hint || "左右拖动旋转 · 上下拖动移动 · 滚轮或双指缩放 · 双击复位",
      )}</p>
      ${real ? '<div class="body-map__caption"><strong>BodyVista · 肌肉与肌腱</strong><a href="image-credits.html#bodyvista">模型来源与许可</a></div>' : caption}
    </div>`;
}

function bindBodyMap(root, { onSelectRegion, onSelectStructure, onScaleChange } = {}) {
  if (!root) return () => {};

  // 区域按钮统一走宿主上的单一 click 委托：重复渲染不会叠加监听器。
  root.__bodyMapSelect = (id) => onSelectRegion?.(id);
  root.__bodyMapStructure = (id) => onSelectStructure?.(id);
  if (!root.__bodyMapClickBound) {
    root.__bodyMapClickBound = true;
    root.addEventListener("click", (event) => {
      const target = event.target?.closest?.("[data-region]");
      const id = target?.dataset?.region;
      if (!id) return;
      root.__bodyMapSelect?.(id);
    });
  }

  const map = root.querySelector?.(".body-map");
  const canvas = map?.querySelector?.("canvas");
  if (!map || !canvas) return () => {};

  // 无 WebGL 能力（例如测试桩或受限浏览器）时保留委托，不做绘制。
  if (typeof canvas.getContext !== "function") return () => {};

  const slot = map.dataset.bodySlot || "figure";
  const real = REAL_SLOTS.has(slot);
  sessions[slot]?.stop();

  const handlers = { onSelectRegion, onSelectStructure, onScaleChange };
  const stopSlot = () => {
    sessions[slot]?.stop();
  };

  // 真实模型取不到时不再退回那个粗糙的椭球示意人体：它和真实解剖差得太远，
  // 摆在教学页上会被当成"这就是肌肉"。改为留空并说明，图注照旧给出模型来源。
  const fallback = () => {
    map.dataset.bodyLoad = "failed";
    const caption = map.querySelector?.(".body-map__caption");
    if (caption) {
      caption.innerHTML =
        '<strong>三维肌肉模型未能加载</strong><a href="image-credits.html#bodyvista">模型来源与许可</a>';
    }
    const stage = map.querySelector?.(".body-map__stage");
    // 有海报图时海报本身就是真实模型的静态渲染，不再叠一句失败提示。
    if (stage && !stage.querySelector(".body-map__poster") && !stage.querySelector(".body-map__fallback")) {
      stage.insertAdjacentHTML(
        "beforeend",
        '<p class="body-map__fallback">检查网络后刷新页面即可恢复；下方的部位、结构与经线说明不依赖这个模型。</p>',
      );
    }
  };

  if (!real) {
    createSession(root, map, canvas, slot, null, handlers);
    return stopSlot;
  }

  if (__M["data/bodyvista"]) {
    map.dataset.bodyLoad = "ready";
    createSession(root, map, canvas, slot, __M["data/bodyvista"], handlers);
    return stopSlot;
  }

  const loader = __M["services/bodyvista-loader"];
  if (!loader) {
    fallback();
    return stopSlot;
  }

  const settle = (result) => {
    // 加载期间宿主可能已被重绘或移除，此时不再启动，避免泄漏 WebGL 上下文。
    if (map.isConnected === false) return;
    if (result?.ok && __M["data/bodyvista"]) {
      map.dataset.bodyLoad = "ready";
      createSession(root, map, canvas, slot, __M["data/bodyvista"], handlers);
    } else {
      fallback();
    }
  };

  const start = () => {
    map.dataset.bodyLoad = "loading";
    try {
      loader.loadBodyVista().then(settle).catch(() => settle({ ok: false }));
    } catch (error) {
      settle({ ok: false });
    }
  };

  // 用户自己开了流量节省模式：别替他决定花掉这 5 MB，等点一下再下。
  // 页面其余部分（文字、部位说明、其它插图）不依赖模型，先看这些完全够用。
  const connection =
    typeof navigator !== "undefined" &&
    (navigator.connection || navigator.mozConnection || navigator.webkitConnection);
  if (connection && connection.saveData) {
    map.dataset.bodyLoad = "deferred";
    const stage = map.querySelector?.(".body-map__stage");
    if (stage && typeof stage.insertAdjacentHTML === "function") {
      stage.insertAdjacentHTML(
        "beforeend",
        '<button type="button" class="body-map__defer">加载三维肌肉模型（约 5 MB）</button>',
      );
      stage.querySelector?.(".body-map__defer")?.addEventListener("click", (event) => {
        event.currentTarget.remove();
        start();
      });
    }
    return stopSlot;
  }

  start();

  return stopSlot;
}

/**
 * 建立一个绘制会话：上传网格、绑定指针交互、启动渲染循环。
 * @param {object|null} anatomy  BodyVista 数据；为空时用椭球示意人体
 * @returns {() => void} 停止会话
 */
function createSession(
  root,
  map,
  canvas,
  slot,
  anatomy,
  { onSelectRegion, onSelectStructure, onScaleChange } = {},
) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) {
    map.dataset.bodyLoad = "nogl";
    map.insertAdjacentHTML("beforeend", `<p class="body-map__hint">当前浏览器无法显示立体人体。</p>`);
    return () => {};
  }

  let prog;
  let gpuBody;
  let gpuShadow;
  let gpuZones;
  let gpuMarker;
  let anatomyParts;
  let anatomyBatches;
  try {
    prog = program(gl);
    anatomyParts = anatomy?.getParts();
    if (anatomyParts) {
      anatomyBatchCache ||= batchParts(anatomyParts);
      anatomyBatches = anatomyBatchCache.map(batch => ({ region: batch.region, gpu: upload(gl, batch.mesh) }));
    }
    if (!anatomyParts) gpuBody = upload(gl, figure.body);
    gpuShadow = upload(gl, figure.shadow);
    gpuZones = figure.zones.map((zone) => ({ id: zone.id, gpu: upload(gl, zone.shell) }));
    gpuMarker = upload(gl, figure.marker);
  } catch (error) {
    map.insertAdjacentHTML("beforeend", `<p class="body-map__hint">立体人体未能启动。</p>`);
    return () => {};
  }

  const colors = {};
  regions.forEach((region) => {
    colors[region.id] = readColor(region.color);
  });
  const bodyColor = [0.8, 0.86, 0.83];
  const pose = poseFor(slot);
  let hoverId = "";
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastY = 0;
  let alive = true;
  let lastFrame = "";
  const pointers = new Map();
  let pinchDistance = 0;
  let gesture = false;
  let panning = false;
  let clickTimer;
  const defaultScale = Number(map.dataset.bodyScale) || (slot === 'board' ? 1.35 : 1);
  const cameraFit = slot === 'explore' ? 1.25 : 1;
  const setScale = (scale) => {
    if (!Number.isFinite(scale)) return;
    pose.scale = Math.max(.6, Math.min(3, scale));
    map.dataset.bodyScale = String(pose.scale);
    const label = map.querySelector('[data-body-zoom]');
    if (label) label.textContent = `${Math.round(pose.scale * 100)}%`;
    onScaleChange?.(pose.scale);
  };
  const reset = () => {
    clearTimeout(clickTimer);
    pose.yaw = map.dataset.bodyView === 'front' ? 0 : Math.PI;
    pose.pitch = 0;
    pose.panX = pose.panY = 0;
    setScale(defaultScale);
  };

  const stop = () => {
    if (!alive) return;
    alive = false;
    clearTimeout(clickTimer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    if (sessions[slot]?.stop === stop) delete sessions[slot];
  };

  function ray(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = (Number(map.dataset.bodyScale) || 1) * cameraFit;
    const dist = 3.9 / scale;
    const fovy = 0.66;
    const width = canvas.width;
    const height = canvas.height;
    const x = ((event.clientX - rect.left) / rect.width) * width;
    const y = ((event.clientY - rect.top) / rect.height) * height;
    const aspect = width / height;
    const eye = [pose.panX || 0, 0.04 + (pose.panY || 0), dist];
    const center = [pose.panX || 0, -0.05 + (pose.panY || 0), 0];
    const cam = lookAt(eye, center, [0, 1, 0]);
    const ndcX = (x / width) * 2 - 1;
    const ndcY = 1 - (y / height) * 2;
    const tan = Math.tan(fovy / 2);
    const dir = normalize([
      -cam.back[0] + cam.right[0] * ndcX * aspect * tan + cam.camUp[0] * ndcY * tan,
      -cam.back[1] + cam.right[1] * ndcX * aspect * tan + cam.camUp[1] * ndcY * tan,
      -cam.back[2] + cam.right[2] * ndcX * aspect * tan + cam.camUp[2] * ndcY * tan,
    ]);
    return {
      ro: invModel(eye, pose.yaw, pose.pitch),
      rd: normalize(invModel(dir, pose.yaw, pose.pitch)),
    };
  }

  function pick(event) {
    const { ro, rd } = ray(event);
    if (anatomyParts) {
      let nearest = null;
      anatomyParts.forEach((part) => {
        if (hitSphere(ro, rd, part.center, part.radius) === null) return;
        part.tris ||= triangles(part);
        part.tris.forEach((tri) => {
          const t = hitTri(ro, rd, tri);
          if (t !== null && (!nearest || t < nearest.t)) nearest = { t, regionId: part.region };
        });
      });
      return nearest?.regionId ? nearest : null;
    }
    const regionId = map.dataset.bodyRegion;
    let best = null;
    structures.forEach((structure) => {
      if (structure.regionId !== regionId) return;
      const center = MARKERS[structure.id];
      if (!center) return;
      const t = hitSphere(ro, rd, center, 0.055);
      if (t !== null && (!best || t < best.t)) best = { t, structureId: structure.id, regionId: structure.regionId };
    });
    zoneTris.forEach((zone) => {
      zone.tris.forEach((tri) => {
        const t = hitTri(ro, rd, tri);
        if (t !== null && (!best || t < best.t)) best = { t, regionId: zone.id };
      });
    });
    return best;
  }

  function drawMesh(gpu, mvp, nrm, color, lit, alpha) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.vbo);
    gl.enableVertexAttribArray(prog.aPos);
    gl.vertexAttribPointer(prog.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.nbo);
    gl.enableVertexAttribArray(prog.aNrm);
    gl.vertexAttribPointer(prog.aNrm, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpu.ibo);
    gl.uniformMatrix4fv(prog.uMvp, false, mvp);
    gl.uniformMatrix3fv(prog.uNrm, false, nrm);
    gl.uniform3fv(prog.uColor, color);
    gl.uniform1f(prog.uLit, lit);
    gl.uniform1f(prog.uAlpha, alpha);
    gl.drawElements(gl.TRIANGLES, gpu.count, gl.UNSIGNED_SHORT, 0);
  }

  function frame() {
    if (!alive) return;
    if (!canvas.isConnected) {
      stop();
      return;
    }
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (cssW < 2 || cssH < 2) {
      requestAnimationFrame(frame);
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(cssW * dpr);
    const height = Math.round(cssH * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const signature = [width, height, pose.yaw, pose.pitch, pose.panX, pose.panY, map.dataset.bodyScale, hoverId, map.dataset.bodyRegion, map.dataset.bodyStructure, map.dataset.chainActive, map.dataset.chainShort, map.dataset.chainLong].join('|');
    if (signature === lastFrame) { requestAnimationFrame(frame); return; }
    lastFrame = signature;
    const scale = (Number(map.dataset.bodyScale) || 1) * cameraFit;
    const dist = 3.9 / scale;
    const fovy = 0.66;
    const eye = [pose.panX || 0, 0.04 + (pose.panY || 0), dist];
    const center = [pose.panX || 0, -0.05 + (pose.panY || 0), 0];
    const cam = lookAt(eye, center, [0, 1, 0]);
    const proj = perspective(fovy, width / height, 0.08, 20);
    const model = modelMatrix(pose.yaw, pose.pitch);
    const mvp = mat4mul(proj, mat4mul(cam.matrix, model));
    const nrm = normalMatrix(model);
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(prog.prog);
    drawMesh(gpuShadow, mvp, nrm, [0.05, 0.08, 0.09], 0, 0.28);
    const chainOn = map.dataset.chainActive === "1";
    const colorFor = (regionId) => {
      if (chainOn && regionId && regionId === map.dataset.chainShort) return [0.173, 0.42, 0.373];
      if (chainOn && regionId && regionId === map.dataset.chainLong) return [0.659, 0.282, 0.227];
      if (regionId && regionId === map.dataset.bodyRegion) return colors[regionId] || [0.65, 0.36, 0.32];
      if (regionId && regionId === hoverId) return [0.72, 0.64, 0.39];
      return chainOn ? [0.55, 0.58, 0.56] : [0.65, 0.36, 0.32];
    };
    if (anatomyParts) {
      anatomyBatches.forEach((part) => {
        drawMesh(part.gpu, mvp, nrm, colorFor(part.region), 1, 1);
      });
      requestAnimationFrame(frame);
      return;
    }
    drawMesh(gpuBody, mvp, nrm, bodyColor, 1, 1);
    const selected = map.dataset.bodyRegion;
    gl.depthMask(false);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(-1.2, -1.2);
    gpuZones.forEach((zone) => {
      let alpha = zone.id === selected ? 0.78 : zone.id === hoverId ? 0.5 : 0.26;
      let color = colors[zone.id] || bodyColor;
      if (chainOn && zone.id === map.dataset.chainShort) {
        color = [0.173, 0.42, 0.373];
        alpha = 0.82;
      } else if (chainOn && zone.id === map.dataset.chainLong) {
        color = [0.659, 0.282, 0.227];
        alpha = 0.72;
      } else if (chainOn) {
        alpha = 0.16;
      }
      drawMesh(zone.gpu, mvp, nrm, color, 1, alpha);
    });
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.depthMask(true);
    const activeStructure = map.dataset.bodyStructure;
    structures.forEach((structure) => {
      if (structure.regionId !== selected) return;
      const center = MARKERS[structure.id];
      if (!center) return;
      const active = structure.id === activeStructure;
      const mvpMark = mat4mul(proj, mat4mul(cam.matrix, markerMatrix(pose.yaw, pose.pitch, center, active ? 0.034 : 0.022)));
      drawMesh(gpuMarker, mvpMark, normalMatrix(markerMatrix(pose.yaw, pose.pitch, center, 1)), active ? [0.95, 0.97, 0.96] : colors[structure.regionId] || bodyColor, 1, 1);
    });
    requestAnimationFrame(frame);
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0 && event.button !== 2) return;
    clearTimeout(clickTimer);
    canvas.focus({ preventScroll: true });
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1) gesture = false;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      gesture = true;
    }
    panning = event.shiftKey || event.button === 2;
    dragging = true;
    moved = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture?.(event.pointerId);
  });
  if (anatomyParts) {
    canvas.setAttribute('aria-label', 'BodyVista 三维肌肉模型。左右拖动绕竖直中心轴旋转，上下拖动移动模型，滚轮或双指缩放，双击复位。Shift 或右键拖动可自由平移。加减键缩放，0 复位，方向键切换部位。');
    canvas.addEventListener('wheel', (event) => {
      event.preventDefault();
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1);
      setScale(Number(map.dataset.bodyScale) * Math.exp(-Math.max(-160, Math.min(160, pixels)) * .002));
    }, { passive: false });
    canvas.addEventListener('dblclick', reset);
    canvas.addEventListener('contextmenu', event => event.preventDefault());
    map.querySelectorAll('[data-body-action]').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.bodyAction === 'reset') reset();
      else setScale(Number(map.dataset.bodyScale) * (button.dataset.bodyAction === 'in' ? 1.2 : 1 / 1.2));
    }));
  }
  canvas.addEventListener("pointermove", (event) => {
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDistance > 0) setScale(Number(map.dataset.bodyScale) * distance / pinchDistance);
      pinchDistance = distance;
      return;
    }
    if (dragging && pointers.has(event.pointerId)) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      lastX = event.clientX;
      lastY = event.clientY;
      if (moved > 4) {
        canvas.classList.add("is-dragging");
        const units = 2 * (3.9 / (Number(map.dataset.bodyScale) * cameraFit)) * Math.tan(.33) / canvas.clientHeight;
        pose.panY = Math.max(-1.5, Math.min(1.5, (pose.panY || 0) + dy * units));
        if (panning || event.shiftKey) {
          pose.panX = Math.max(-1.5, Math.min(1.5, (pose.panX || 0) - dx * units));
        } else {
          pose.yaw += dx * .012;
        }
        hoverId = "";
      }
      return;
    }
    // Detailed triangle picking is reserved for clicks, keeping pointer motion cheap.
    if (!anatomyParts) hoverId = pick(event)?.regionId || "";
  });
  const endDrag = (event) => {
    const wasClick = dragging && moved < 5 && !gesture && !panning;
    pointers.delete(event.pointerId);
    pinchDistance = 0;
    if (pointers.size) {
      const remaining = [...pointers.values()][0];
      lastX = remaining.x; lastY = remaining.y;
      return;
    }
    dragging = false;
    canvas.classList.remove("is-dragging");
    if (!wasClick) return;
    const location = { clientX: event.clientX, clientY: event.clientY };
    clickTimer = setTimeout(() => {
      if (!alive) return;
      const hit = pick(location);
      if (!hit) return;
      onSelectRegion?.(hit.regionId);
      if (hit.structureId) onSelectStructure?.(hit.structureId);
    }, 280);
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", () => {
    pointers.clear();
    pinchDistance = 0;
    gesture = true;
    dragging = false;
    canvas.classList.remove("is-dragging");
  });
  canvas.addEventListener('lostpointercapture', (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.clear();
    dragging = false;
    gesture = true;
    canvas.classList.remove('is-dragging');
  });
  canvas.addEventListener("pointerleave", () => {
    if (!dragging) hoverId = "";
  });
  canvas.addEventListener("keydown", (event) => {
    if (anatomyParts && ['+', '=', '-', '_', '0'].includes(event.key)) {
      event.preventDefault();
      if (event.key === '0') reset();
      else setScale(Number(map.dataset.bodyScale) * (['+', '='].includes(event.key) ? 1.2 : 1 / 1.2));
      return;
    }
    const ids = regions.map((region) => region.id);
    const index = ids.indexOf(map.dataset.bodyRegion);
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % ids.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + ids.length) % ids.length;
    else return;
    event.preventDefault();
    onSelectRegion?.(ids[next]);
  });

  sessions[slot] = { stop, setScale, reset };
  requestAnimationFrame(frame);
  return stop;
}

  __M["components/body-map"] = {
    bodyMapMarkup,
    bindBodyMap,
    setBodyMapScale,
    setBodyMapState,
    batchParts,
  };
})();
