const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const context = { __M: {}, Uint8Array, Float32Array, Uint16Array, atob };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/data/bodyvista.js'), 'utf8'), context);
const model = context.__M['data/bodyvista'];
const parts = model.getParts();
assert.equal(parts.length, 460);
assert.equal(model.getParts(), parts, 'decode once across region switches');
const provenance = JSON.parse(fs.readFileSync(path.join(root, 'assets/models/bodyvista/provenance.json')));
assert.deepEqual(Array.from(parts, p => p.id), provenance.parts.map(p => p.id));
for (const part of parts) {
  assert.equal(part.positions.length, part.normals.length);
  assert.equal(part.indices.length % 3, 0);
  assert(part.positions.every(Number.isFinite));
  assert(part.normals.every(Number.isFinite));
  assert(part.indices.every(i => i < part.positions.length / 3));
  for (let i = 0; i < part.positions.length; i += 3) {
    // 位置是 Int16 量化的，解码后每个轴最多偏 0.837/32767/2 ≈ 1.3e-5（约 0.013 mm），
    // 半径容差留到 1e-4 足以覆盖三轴叠加，同时仍能挡住真正跑偏的顶点。
    assert(Math.hypot(...part.positions.subarray(i, i + 3).map((n, axis) => n - part.center[axis])) <= part.radius + 1e-4,
      'picking bounds enclose every vertex');
  }
}
for (const region of ['shoulder-neck', 'chest-back', 'hip']) assert(parts.some(p => p.region === region));
console.log('PASS: 460 surfaces, geometry/index validity, picking bounds, region mapping, attribution, decode cache.');

// Exercise real input handlers without a GPU; inspect submitted draw calls and camera matrices.
context.__M['data/regions'] = { regions: [{id: 'hip', color: '#fff'}] };
context.__M['data/structures'] = { structures: [], structureById() {} };
context.__M.ui = { attr: String, esc: String };
const frames = [], timers = new Map();
let timerId = 0, draws = 0, matrix, scales = [], selections = 0;
context.requestAnimationFrame = fn => frames.push(fn);
context.setTimeout = fn => { timers.set(++timerId, fn); return timerId; };
context.clearTimeout = id => timers.delete(id);
context.window = { devicePixelRatio: 1 };
context.document = { createElement: () => ({style: {}, remove() {}}), body: {appendChild() {}} };
context.getComputedStyle = () => ({color: 'rgb(255,255,255)'});
const gl = new Proxy({
  getShaderParameter: () => true, getProgramParameter: () => true,
  getExtension: () => ({loseContext() {}}),
  drawElements() { draws++; },
  uniformMatrix4fv(location, transpose, value) { matrix = Array.from(value); },
}, {get(target, name) { return target[name] || (/^[A-Z_]+$/.test(name) ? 1 : () => ({})); }});
const handlers = {};
const canvas = { isConnected: true, clientWidth: 500, clientHeight: 640, width: 500, height: 640,
  classList: {add() {}, remove() {}}, getContext: () => gl, focus() {}, setPointerCapture() {},
  setAttribute() {}, addEventListener(name, fn) { handlers[name] = fn; },
  getBoundingClientRect: () => ({left: 0, top: 0, width: 500, height: 640}) };
const map = {dataset: {bodySlot: 'explore', bodyScale: '1', bodyView: 'front', bodyRegion: 'hip'},
  querySelector: selector => selector === 'canvas' ? canvas : null, querySelectorAll: () => []};
const host = {querySelector: () => map, addEventListener() {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/components/body-map.js'), 'utf8'), context);
const api = context.__M['components/body-map'];
const batches = api.batchParts(parts);
assert(batches.length < 20, 'batch hundreds of surfaces into fewer than 20 draws');
assert.equal(batches.reduce((n, b) => n + b.mesh.indices.length, 0), parts.reduce((n, p) => n + p.indices.length, 0));
for (const {mesh} of batches) assert(mesh.indices.every(i => i < 65536 && i < mesh.positions.length / 3));
api.bindBodyMap(host, {onScaleChange: s => scales.push(s), onSelectRegion: () => selections++});
const emit = (name, values = {}) => handlers[name]({pointerId: 1, clientX: 250, clientY: 320,
  button: 0, preventDefault() {}, ...values});
frames.shift()();
assert(draws > 0 && draws < 21);
const original = matrix;
emit('wheel', {deltaY: -100, deltaMode: 0});
assert(scales.at(-1) > 1, 'wheel works without focus or Ctrl');
frames.shift()();
assert.notDeepEqual(matrix, original);
api.setBodyMapScale(host, 100); assert.equal(scales.at(-1), 3);
api.setBodyMapScale(host, .01); assert.equal(scales.at(-1), .6);
api.setBodyMapScale(host, 1, true); assert.equal(scales.at(-1), 1);
frames.shift()(); const beforeDrag = matrix;
emit('pointerdown'); emit('pointermove', {clientX: 300, buttons: 0}); emit('pointerup', {clientX: 300});
frames.shift()(); assert.notDeepEqual(matrix, beforeDrag, 'captured drag does not depend on buttons flag');
assert.equal(timers.size, 0, 'drag does not trigger region selection');
emit('dblclick'); frames.shift()(); const beforeVertical = matrix;
emit('pointerdown'); emit('pointermove', {clientY: 450}); emit('pointerup', {clientY: 450});
frames.shift()(); assert.notDeepEqual(matrix, beforeVertical, 'ordinary vertical drag repositions the model');
assert.deepEqual(matrix.slice(0, 12), beforeVertical.slice(0, 12), 'vertical drag translates without tilt or rotation');
assert.equal(timers.size, 0, 'vertical drag does not select a region');
emit('dblclick'); frames.shift()(); assert.deepEqual(matrix, beforeVertical, 'reset restores vertical position');
const beforePan = matrix;
emit('pointerdown', {shiftKey: true}); emit('pointermove', {clientY: 400, shiftKey: true}); emit('pointerup');
frames.shift()(); assert.notDeepEqual(matrix, beforePan, 'zoomed model can be repositioned');
emit('dblclick');
emit('pointerdown', {clientX: 200}); emit('pointerdown', {pointerId: 2, clientX: 300});
emit('pointermove', {pointerId: 2, clientX: 400}); assert.equal(scales.at(-1), 2);
emit('pointerup', {pointerId: 2}); emit('pointerup');
assert.equal(timers.size, 0, 'pinch does not trigger selection');
emit('pointerdown'); emit('pointerup'); assert.equal(timers.size, 1);
emit('dblclick'); assert.equal(timers.size, 0, 'double click cancels deferred picking');
emit('pointerdown'); emit('pointercancel'); emit('pointerup'); assert.equal(timers.size, 0);
assert.equal(selections, 0);
console.log(`PASS: ${batches.length} draw batches, direct wheel zoom, 60–300% limits, center-axis rotation without tilt, pan, pinch, reset and no accidental gesture selection.`);
