import test from 'node:test'; import assert from 'node:assert/strict';
import { rng, newMotif, mutate, Stream, repeatsFor } from '../engine/gen.js';
const ok = (m, steps, span) => { assert.equal(m[0].s, 0); assert.equal(m[0].n, -1);
  for (const e of m) { assert.ok(e.s >= 0 && e.s < steps); assert.ok(e.n >= -2 && e.n < span); assert.ok(e.v > 0 && e.v <= 1); } };
test('same seed, same motif', () => assert.deepEqual(newMotif(rng(7)), newMotif(rng(7))));
test('motifs stay in the scale and the bar', () => { for (let s = 1; s < 300; s++) for (const [steps, span] of [[16, 8], [12, 8], [8, 5]])
  { const m = newMotif(rng(s), { steps, span, density: 0.2 + (s % 5) / 10 }); ok(m, steps, span); assert.ok(m.length >= 4 && m.length <= steps); } });
test('mutation changes little', () => { const r = rng(3), m = newMotif(r); const n = mutate(r, m); ok(n, 16, 8); assert.ok(Math.abs(n.length - m.length) <= 1); });
test('rate maps to repeats', () => { assert.equal(repeatsFor(1), 2); assert.equal(repeatsFor(0), 30); });
test('stream runs 2000 cycles and changes motif', () => { const st = new Stream(11, { steps: 16, span: 8, density: 0.45 }); const seen = new Set();
  for (let i = 0; i < 2000; i++) { const m = st.nextCycle(0.8); ok(m, 16, 8); seen.add(JSON.stringify(m)); } assert.ok(seen.size > 50); });

// ---- the mood formulas (SPEC §12) ----
import { MOODS } from '../engine/moods.js'; import { SCALES } from '../engine/pan.js';
import { steps as bsteps, marks, cycle, ORDER } from '../engine/breath.js';
const IDS = Object.keys(MOODS);
// the mood as engine/main.js gives it to the stream
const optsFor = (id, breath = 'settle') => { const m = MOODS[id]; return { ...m, ...m.formula, id, steps: bsteps(m.steps, breath, m.formula.group), midiNotes: SCALES[m.scale].notes, breath }; };
const run = (id, seed, n, breath, rate = 0.3) => { const st = new Stream(seed, optsFor(id, breath)); return Array.from({ length: n }, () => st.nextCycle(rate)); };

test('every mood: the same seed gives the same 8 cycles; events are whole', () => {
  for (const id of IDS) for (const seed of [1, 2, 99]) {
    const a = run(id, seed, 8), b = run(id, seed, 8); assert.deepEqual(a, b);
    const o = optsFor(id); for (const m of a) { ok(m, o.steps, o.span); for (const e of m) { assert.equal(typeof e.off, 'number'); assert.ok(Math.abs(e.off) < 0.05); if (e.s === 0) assert.equal(e.off, 0); } }
  }
});
test('a phrase is A, A\', A, B: the third cycle has the rhythm of the first, and each cycle keeps the onsets', () => {
  for (const id of IDS) { const c = run(id, 5, 4, 'settle', 0); const on = m => [...new Set(m.filter(e => e.n !== -2).map(e => e.s))].join();
    for (const m of c) assert.equal(on(m), on(c[0]), id); }
  // one chord only: A comes back note for note
  const st = new Stream(3, { ...optsFor('calm'), chords: [[-1, 0, 3, 5, 7]], dyadProb: 0 }), c = [0, 1, 2, 3].map(() => st.nextCycle(0));
  assert.deepEqual(c[2], c[0]);
});
test('a mood switch with the same steps and span starts a new phrase at once', () => {
  for (const to of ['happy', 'energy']) {
    const st = new Stream(8, optsFor('calm')); st.nextCycle(0); st.nextCycle(0); const old = st.base; assert.equal(st.cycleIdx, 2);
    st.set(optsFor(to)); assert.equal(st.base, null); assert.equal(st.motif, null); assert.equal(st.cycleIdx, 0);
    const m = st.nextCycle(0); assert.notEqual(st.base, old); assert.equal(st.cycleIdx, 1); ok(m, 16, 8);
  }
  const st = new Stream(8, optsFor('calm')); st.nextCycle(0); const b = st.base; st.set(optsFor('calm')); assert.equal(st.base, b); // the same mood again: no reset
});
// pairs of tone-field notes one semitone apart that sound closer than the mood's clashWindow, also across the cycle line
const clashes = (id, seed, n) => { const o = optsFor(id), sec = cycle(o.breath), dt = sec / o.steps, all = []; let k = 0;
  run(id, seed, n).forEach((m, c) => { for (const e of m) if (e.n >= 0) all.push({ m: o.midiNotes[e.n], t: c * sec + e.s * dt }); });
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length && all[j].t - all[i].t < o.clashWindow; j++) if (Math.abs(all[i].m - all[j].m) === 1) k++;
  return k; };
test('semitone guard: Sleep and Mystic play no two notes a semitone apart inside their window, 20 cycles', () => {
  for (const id of ['sleep', 'mystic']) for (const seed of [1, 2, 3, 4, 5]) assert.equal(clashes(id, seed, 20), 0, `${id} seed ${seed}`);
});
test('holds: Box and 4-7-8 give only a ding at a hold start and nothing in the rest of a hold, every mood', () => {
  for (const id of IDS) for (const br of ['box', '478']) { const o = optsFor(id, br), mk = marks(br, o.steps);
    for (const m of run(id, 4, 40, br, 0.8)) { for (const e of m) { assert.notEqual(mk[e.s], 'rest', `${id} ${br} sounds in a hold`); if (mk[e.s] === 'ding') assert.equal(e.n, -1); }
      mk.forEach((k, s) => { if (k === 'ding') assert.ok(m.length === 1 || m.some(e => e.s === s && e.n === -1), `${id} ${br} no ding at ${s}`); }); } }
});
test('each mood keeps its group in every breath pattern', () => {
  for (const id of IDS) for (const br of ORDER) assert.equal(optsFor(id, br).steps % MOODS[id].formula.group, 0, `${id} ${br}`);
});
