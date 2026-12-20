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

test('with settle the melody is the same as before the clock', () => {
  // v0.6 formula, copied from docs/archive/2026-12-20-v06-before-b1/engine/gen.js through a dynamic import
  return import('../docs/archive/2026-12-20-v06-before-b1/engine/gen.js').then(old => {
    for (const [steps, span, density] of [[16, 8, 0.42], [12, 8, 0.36], [8, 5, 0.34], [16, 8, 0.62]]) {
      const a = new Stream(42, { steps, span, density, breath: 'settle' }), b = new old.Stream(42, { steps, span, density });
      for (let i = 0; i < 500; i++) {
        const x = a.nextCycle(0.5), y = b.nextCycle(0.5); assert.equal(x.length, y.length);
        x.forEach((e, k) => { assert.equal(e.s, y[k].s); assert.equal(e.n, y[k].n); close(e.v, y[k].v, 1e-12); });
      }
    }
  });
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
