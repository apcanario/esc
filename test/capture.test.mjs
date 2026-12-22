import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { score } from '../engine/capture.js';
import { MOODS } from '../engine/moods.js';
import { SCALES } from '../engine/pan.js';
import { NOTES } from '../engine/visual.js';

const mood = id => { const m = MOODS[id]; return { ...m, ...m.formula, id, midiNotes: SCALES[m.scale].notes, breath: 'settle' }; };

test('capture: the notes at a time are the same in any order of calls, and from a new score', () => {
  for (const id of Object.keys(MOODS)) {
    const a = score(mood(id), 0.3, 0.6), up = [0, 7.3, 31, 95].map(a), b = score(mood(id), 0.3, 0.6), down = [95, 31, 7.3, 0].map(b).reverse();
    assert.deepEqual(up, down); assert.deepEqual(a(31), up[2]);
  } });
test('capture: at most 24 notes, in the order of their steps, none scheduled past the look-ahead', () => {
  for (const id of Object.keys(MOODS)) { const n = score(mood(id), 0.3, 0.6)(120); assert.ok(n.length > 0 && n.length <= NOTES);
    n.forEach((e, i) => { assert.ok(e.step < 120.6); if (i) assert.ok(e.step >= n[i - 1].step); }); } });
test('capture: only the flag loads the hook; no page or module imports it at load', () => {
  assert.ok(!readFileSync('index.html', 'utf8').includes('capture'));
  const lines = readFileSync('engine/main.js', 'utf8').split('\n').filter(l => l.includes('capture'));
  assert.equal(lines.length, 1); assert.match(lines[0], /^if \(new URLSearchParams\(location\.search\)\.get\('capture'\) === '1'\) import\('\.\/capture\.js'\)/); });
