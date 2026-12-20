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
