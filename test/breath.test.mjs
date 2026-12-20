import test from 'node:test'; import assert from 'node:assert/strict';
import { PATTERNS, ORDER, DEFAULT, cycle, at, size, curve, steps, marks, NEEDS, NEED_ORDER } from '../engine/breath.js';
import { rng, newMotif, Stream } from '../engine/gen.js';

const close = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
const SPEC = { // SPEC §3: phases and words
  settle: [['in', 4, 'in'], ['out', 6, 'out']],
  sigh: [['in', 2.5, 'in'], ['in', 1, 'a little more'], ['out', 6.5, 'long out']],
  small: [['in', 3, 'small in'], ['out', 5, 'slow out']],
  box: [['in', 4, 'in'], ['hold', 4, 'hold'], ['out', 4, 'out'], ['hold', 4, 'hold']],
  478: [['in', 4, 'in'], ['hold', 7, 'hold'], ['out', 8, 'out']],
};
const CYCLE = { settle: 10, sigh: 10, small: 8, box: 16, 478: 19 };

test('patterns are SPEC §3', () => {
  assert.deepEqual(Object.keys(PATTERNS).sort(), Object.keys(SPEC).sort()); assert.equal(DEFAULT, 'settle');
  for (const [id, ph] of Object.entries(SPEC)) { assert.deepEqual(PATTERNS[id].phases.map(p => [p.kind, p.sec, p.word]), ph); assert.equal(cycle(id), CYCLE[id]); }
  assert.deepEqual(Object.entries(PATTERNS).filter(([, p]) => p.optional).map(([id]) => id).sort(), ['478', 'box']);
  assert.deepEqual([PATTERNS.settle.name, PATTERNS.sigh.name, PATTERNS.small.name, PATTERNS.box.name, PATTERNS[478].name], ['Settle', 'Sigh', 'Small', 'Box', '4-7-8']);
});

test('phase order, lengths, words and progress', () => {
  for (const [id, ph] of Object.entries(SPEC)) {
    let t0 = 0;
    ph.forEach(([kind, sec, word], i) => {
      for (const f of [0, 0.25, 0.5, 0.999]) { const a = at(id, t0 + f * sec); assert.equal(a.index, i); assert.equal(a.kind, kind); assert.equal(a.word, word); close(a.progress, f); }
      t0 += sec;
    });
    assert.equal(at(id, t0).index, 0); // wraps
    assert.deepEqual(at(id, 3 * t0 + 1), at(id, 1)); assert.deepEqual(at(id, -t0 + 1), at(id, 1));
  }
});

test('size: 0 to 1 and back, continuous, rises in in, stays in hold, falls in out', () => {
  for (const id of Object.keys(SPEC)) {
    const c = cycle(id), dt = 0.001; close(size(id, 0), 0); let last = size(id, 0), max = 0;
    for (let t = dt; t < c; t += dt) {
      const { kind, size: s } = at(id, t); assert.ok(s >= 0 && s <= 1);
      assert.ok(Math.abs(s - last) < 0.001, `${id} jumps at ${t}`);
      if (kind === 'in') assert.ok(s > last - 1e-12); if (kind === 'out') assert.ok(s < last + 1e-12); if (kind === 'hold') close(s, last);
      last = s; max = Math.max(max, s);
    }
    close(max, 1, 0.001); close(size(id, c - 1e-9), 0, 1e-6);
  }
  close(size('box', 6), 1); close(size('box', 14), 0); close(size('478', 9), 1); close(size('sigh', 2.5), 2.5 / 3.5);
});

test('settle size is the old melody curve (up 40 %, down 60 %)', () => {
  const old = x => (x < 0.4 ? x / 0.4 : 1 - (x - 0.4) / 0.6);
  for (let x = 0; x < 1; x += 1 / 480) close(size('settle', x * 10), old(x), 1e-12);
});

test('curve: breakpoints of size over one cycle', () => {
  assert.deepEqual(curve('settle'), [[0, 0], [4, 1], [10, 0]]);
  assert.deepEqual(curve('box'), [[0, 0], [4, 1], [8, 1], [12, 0], [16, 0]]);
  for (const id of Object.keys(SPEC)) for (const [t, v] of curve(id)) if (t < cycle(id)) close(size(id, t), v);
});

test('steps in a cycle: mood steps × cycle ÷ 10, even', () => {
  for (const ms of [8, 12, 16]) { assert.equal(steps(ms, 'settle'), ms); assert.equal(steps(ms, 'sigh'), ms); }
  assert.deepEqual([16, 12, 8].map(m => steps(m, 'small')), [12, 10, 6]);
  assert.deepEqual([16, 12, 8].map(m => steps(m, 'box')), [26, 20, 12]);
  assert.deepEqual([16, 12, 8].map(m => steps(m, '478')), [30, 22, 16]);
});

test('marks: in a hold only the first step may sound', () => {
  for (const ms of [8, 12, 16]) assert.ok(marks('settle', ms).every(m => m === 'play'));
  for (const id of ['box', '478']) for (const ms of [8, 12, 16]) {
    const n = steps(ms, id), mk = marks(id, n), c = cycle(id);
    mk.forEach((m, s) => assert.equal(m === 'play', at(id, s * c / n).kind !== 'hold'));
    assert.equal(mk.filter(m => m === 'ding').length, id === 'box' ? 2 : 1);
  }
});

test('melody: hold steps carry only a ding at the hold start; loudness follows size', () => {
  for (const id of Object.keys(SPEC)) for (const [ms, span] of [[16, 8], [12, 8], [8, 5]]) {
    const n = steps(ms, id), mk = marks(id, n), st = new Stream(5, { steps: n, span, density: 0.5, breath: id });
    for (let i = 0; i < 300; i++) for (const e of st.nextCycle(0.8)) {
      assert.ok(e.s >= 0 && e.s < n); assert.notEqual(mk[e.s], 'rest', `${id} sounds in a hold`);
      if (mk[e.s] === 'ding') assert.equal(e.n, -1);
    }
    for (const s of mk.map((m, s) => (m === 'ding' ? s : -1)).filter(s => s >= 0)) assert.ok(newMotif(rng(9), { steps: n, span, breath: id }).some(e => e.s === s && e.n === -1));
  }
});

// Retired on 2026-12-20 (0.23): 'with settle the melody is the same as before the clock'. It proved that B1 changed no
// note of v0.6. The melody formula was replaced on Pedro's order (SPEC §12), so that equality ended on purpose.

test('steps with a group: threes stay threes and fours stay fours in every pattern', () => {
  for (const id of ORDER) {
    for (const ms of [12]) { const n = steps(ms, id, 3); assert.equal(n % 3, 0, `${id} ${n}`); assert.ok(n >= 6); }
    for (const ms of [16]) { const n = steps(ms, id, 4); assert.equal(n % 4, 0, `${id} ${n}`); assert.ok(n >= 8); }
    for (const ms of [8, 12, 16]) assert.equal(steps(ms, id, 2), steps(ms, id)); // the default is the old rule
  }
  assert.deepEqual(ORDER.map(id => steps(12, id, 3)), [12, 12, 9, 18, 24]);
  assert.deepEqual(ORDER.map(id => steps(16, id, 4)), [16, 16, 12, 24, 32]);
  assert.equal(steps(1, 'small', 4), 8); assert.equal(steps(1, 'small', 3), 6);
});

test('count: the second of the phase, 1 up to the phase length rounded up', () => {
  assert.deepEqual([0, 0.99, 1, 3.99, 4, 9.99].map(t => at('settle', t).count), [1, 1, 2, 4, 1, 6]);
  assert.deepEqual([0, 1, 2, 2.49, 2.5, 3.49, 3.5].map(t => at('sigh', t).count), [1, 2, 3, 3, 1, 1, 1]);
  for (const id of Object.keys(PATTERNS)) {
    const c = cycle(id); let last = null;
    for (let t = 0; t < c; t += 0.01) {
      const a = at(id, t), n = Math.ceil(PATTERNS[id].phases[a.index].sec);
      assert.ok(a.count >= 1 && a.count <= n, `${id} ${t}`);
      if (last && last.index === a.index) assert.ok(a.count === last.count || a.count === last.count + 1, `${id} ${t} steps by one`);
      if (last && last.index !== a.index) assert.equal(a.count, 1, `${id} ${t} a new phase starts at 1`);
      last = a;
    }
  }
});

test('ORDER is the SPEC table order and holds every pattern once', () => {
  assert.deepEqual(ORDER, ['settle', 'sigh', 'small', 'box', '478']);
  assert.deepEqual([...ORDER].sort(), Object.keys(PATTERNS).sort());
});
test('SPEC §11.3: four cards, their lines, patterns and lengths; no card reaches Box or 4-7-8', () => {
  assert.deepEqual(NEED_ORDER, Object.keys(NEEDS));
  assert.deepEqual(NEED_ORDER.map(k => [NEEDS[k].name, NEEDS[k].line, NEEDS[k].pattern, NEEDS[k].min]), [
    ['Panic', 'Small, slow breaths through the nose. No deep breath.', 'small', 5],
    ['Calm down', 'Two breaths in, one long breath out.', 'sigh', 5],
    ['Unwind', 'In for 4, out for 6. Slow and even.', 'settle', 5],
    ['Sleep', 'Long, slow out. The sound fades.', 'settle', 10]]);
  for (const k of NEED_ORDER) { assert.ok(PATTERNS[NEEDS[k].pattern]); assert.ok(!['box', '478'].includes(NEEDS[k].pattern)); }
  assert.ok(PATTERNS.box && PATTERNS['478']); });

// ---- 16th-note steps (SPEC §15) ----
test('steps: groups of 6 and 8, and a step is never shorter than 0.12 s', () => {
  assert.deepEqual(ORDER.map(id => steps(48, id, 8)), [48, 48, 40, 80, 88]);
  assert.deepEqual(ORDER.map(id => steps(48, id, 6)), [48, 48, 36, 78, 90]);
  assert.deepEqual(ORDER.map(id => steps(64, id, 8)), [64, 64, 48, 104, 120]);
  assert.equal(steps(1, 'small', 8), 16); assert.equal(steps(1, 'small', 6), 12); assert.equal(steps(48, 'settle', 5), steps(48, 'settle')); // 5 is not a group
  for (const id of ORDER) for (const g of [2, 3, 4, 6, 8]) for (const ms of [32, 48, 64, 90, 96, 200, 1000]) { const n = steps(ms, id, g);
    assert.equal(n % g, 0, `${id} ${g} ${ms}`); assert.ok(cycle(id) / n >= 0.12 - 1e-9, `${id} ${g} ${ms}: ${cycle(id) / n}`); }
  assert.equal(steps(96, 'settle', 8), 80); assert.equal(steps(1000, 'settle', 6), 78); // the ceiling, in whole groups
});
