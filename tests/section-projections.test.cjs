// Run from the repository root: node --test tests/section-projections.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({ drawings: {} });
for (const sheet of ['broken', 'removed']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'sheets', sheet + '.js'), 'utf8'), context);
}
const { broken, removed } = context.drawings;
const range = points => [Math.min(...points.map(p => p[1])), Math.max(...points.map(p => p[1]))];
const offsets = (values, axis) => values.map(v => v - axis);

test('broken-out hub: two collinear fixing holes project as one Ø8 pair in the base', () => {
  const planCircles = broken.items.filter(i => i.view === 0 && i.kind === 'circle');
  const axial = planCircles.find(i => i.r === 8);
  const [axisX, axisY] = axial.p[0];
  const fixings = planCircles.filter(i => i.r === 4 && i.p[0][0] === axisX && i.p[0][1] !== axisY);
  assert.equal(fixings.length, 2);
  const base = broken.items.find(i => i.view === 1 && i.kind === 'path' && i.closed);
  const [lo, hi] = range(base.p);
  const edges = broken.items.filter(i => i.view === 1 && i.layer === 'Hidden' &&
    i.p.length === 2 && i.p[0][0] === i.p[1][0] && i.p[0][1] === lo && i.p[1][1] === hi);
  const edgeXs = Array.from(edges, i => i.p[0][0]).sort((a,b) => a-b);
  assert.deepEqual(edgeXs, [36-4,36+4,axisX-4,axisX+4,104-4,104+4]);
  // The hub bore is Ø16, distinct from the mounting holes.
  assert.equal(2 * axial.r, 16);
  assert.ok(broken.items.some(i => i.view === 1 && i.layer === 'Hidden' &&
    i.p[0][0] === axisX - axial.r && i.p[0][1] === hi && i.p[1][1] > hi));
});

test('removed A–A: cut neck lands match the neck, and the outline matches the flange behind', () => {
  const parent = removed.items.filter(i => i.view === 0 && i.kind === 'path' && i.closed);
  const [flange, neck] = parent;
  const section = removed.items.filter(i => i.view === 2);
  const neckAxis = 40, sectionAxis = 105;
  const lands = section.filter(i => i.kind === 'path' && i.closed);
  assert.equal(lands.length, 4);
  assert.equal(section.filter(i => i.kind === 'hatch').length, 4);
  assert.deepEqual(offsets(range(lands.flatMap(i => i.p)), sectionAxis), offsets(range(neck.p), neckAxis));
  const background = section.find(i => i.kind === 'arc');
  assert.deepEqual(offsets(range(background.p), sectionAxis), offsets(range(flange.p), neckAxis));
  // The visible flange arc is centered on the section axis, with the nominal 20 mm radius.
  for (const [x,y] of background.p) assert.ok(Math.abs(Math.hypot(x-40, y-sectionAxis)-20) < 0.001);
});
