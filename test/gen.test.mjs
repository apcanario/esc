import test from 'node:test'; import assert from 'node:assert/strict';
import { rng, newMotif, mutate, Stream, repeatsFor, speedFor } from '../engine/gen.js';
const ok = (m, steps, span) => { assert.equal(m[0].s, 0); assert.equal(m[0].n, -1);
  for (const e of m) { assert.ok(e.s >= 0 && e.s < steps); assert.ok(e.n >= -2 && e.n < span); assert.ok(e.v > 0 && e.v <= 1); } };
test('same seed, same motif', () => assert.deepEqual(newMotif(rng(7)), newMotif(rng(7))));
test('motifs stay in the scale and the bar', () => { for (let s = 1; s < 300; s++) for (const [steps, span] of [[16, 8], [12, 8], [8, 5]])
  { const m = newMotif(rng(s), { steps, span, density: 0.2 + (s % 5) / 10 }); ok(m, steps, span); assert.ok(m.length >= 3 && m.length <= 4 * steps); } }); // since 0.26 two hands play: a step may carry more than one note
test('mutation changes little', () => { const r = rng(3), m = newMotif(r); const n = mutate(r, m); ok(n, 16, 8); assert.ok(Math.abs(n.length - m.length) <= 1); });
test('rate maps to repeats', () => { assert.equal(repeatsFor(1), 2); assert.equal(repeatsFor(0), 30); });
test('stream runs 2000 cycles and changes motif', () => { const st = new Stream(11, { steps: 16, span: 8, density: 0.45 }); const seen = new Set();
  for (let i = 0; i < 2000; i++) { const m = st.nextCycle(0.8); ok(m, 16, 8); seen.add(JSON.stringify(m)); } assert.ok(seen.size > 50); });

// ---- the mood formulas (SPEC §12) ----
import { MOODS } from '../engine/moods.js'; import { SCALES } from '../engine/pan.js';
import { steps as bsteps, marks, cycle, ORDER } from '../engine/breath.js';
const IDS = Object.keys(MOODS);
// the step in which an event really sounds (its step and its offset)
const at = (o, e) => e.off === 0 ? e.s : Math.floor((e.s * cycle(o.breath) / o.steps + e.off) / (cycle(o.breath) / o.steps) + 1e-6);
// the mood as engine/main.js gives it to the stream
const optsFor = (id, breath = 'settle', speed = 0.3) => { const m = MOODS[id]; return { ...m, ...m.formula, id, steps: bsteps(m.steps * speedFor(speed, m.formula.speedRange), breath, m.formula.group), midiNotes: SCALES[m.scale].notes, breath }; };
const run = (id, seed, n, breath, rate = 0.3, speed = 0.3) => { const st = new Stream(seed, optsFor(id, breath, speed)); return Array.from({ length: n }, () => st.nextCycle(rate)); };

test('every mood: the same seed gives the same 8 cycles; events are whole', () => {
  for (const id of IDS) for (const seed of [1, 2, 99]) {
    const a = run(id, seed, 8), b = run(id, seed, 8); assert.deepEqual(a, b);
    const o = optsFor(id); for (const m of a) { ok(m, o.steps, o.span); assert.equal(m[0].off, 0); for (const e of m) { assert.equal(typeof e.off, 'number'); assert.ok(Math.abs(e.off) < 0.4); assert.ok(e.decay >= 0.5 && e.decay <= 1.2); } } // 0.26: strums, rolls and cascades sit off the step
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
  for (const to of ['relax', 'mystic']) { // 48 steps and 8 tone fields, as Calm
    const st = new Stream(8, optsFor('calm')); st.nextCycle(0); st.nextCycle(0); const old = st.base; assert.equal(st.cycleIdx, 2);
    st.set(optsFor(to)); assert.equal(st.base, null); assert.equal(st.motif, null); assert.equal(st.cycleIdx, 0);
    const m = st.nextCycle(0); assert.notEqual(st.base, old); assert.equal(st.cycleIdx, 1); ok(m, 48, 8);
  }
  const st = new Stream(8, optsFor('calm')); st.nextCycle(0); const b = st.base; st.set(optsFor('calm')); assert.equal(st.base, b); // the same mood again: no reset
});
// pairs of tone-field notes one semitone apart that sound closer than the mood's clashWindow, also across the cycle line
const clashes = (id, seed, n) => { const o = optsFor(id), sec = cycle(o.breath), dt = sec / o.steps, all = []; let k = 0;
  run(id, seed, n).forEach((m, c) => { for (const e of m) if (e.n >= 0) all.push({ m: o.midiNotes[e.n], t: c * sec + e.s * dt + e.off }); }); all.sort((a, b) => a.t - b.t);
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length && all[j].t - all[i].t < o.clashWindow; j++) if (Math.abs(all[i].m - all[j].m) === 1) k++;
  return k; };
test('semitone guard: Sleep and Mystic play no two notes a semitone apart inside their window, 20 cycles', () => {
  for (const id of ['sleep', 'mystic']) for (const seed of [1, 2, 3, 4, 5]) assert.equal(clashes(id, seed, 20), 0, `${id} seed ${seed}`);
});
test('holds: Box and 4-7-8 give only a ding at a hold start and nothing in the rest of a hold, every mood', () => {
  for (const id of IDS) for (const br of ['box', '478']) { const o = optsFor(id, br), mk = marks(br, o.steps);
    for (const m of run(id, 4, 40, br, 0.8)) { for (const e of m) { assert.notEqual(mk[e.s], 'rest', `${id} ${br} sounds in a hold`); if (e.off !== 0) assert.equal(mk[at(o, e)], 'play', `${id} ${br} a note off the step lands in a hold`); if (mk[e.s] === 'ding') assert.equal(e.n, -1); }
      mk.forEach((k, s) => { if (k === 'ding') assert.ok(m.length === 1 || m.some(e => e.s === s && e.n === -1), `${id} ${br} no ding at ${s}`); }); } }
});
test('each mood keeps its group in every breath pattern', () => {
  for (const id of IDS) for (const br of ORDER) assert.equal(optsFor(id, br).steps % MOODS[id].formula.group, 0, `${id} ${br}`);
});

// ---- three hand layers, 16th-note grooves (SPEC §15) ----
const SEEDS = [1, 2, 3, 4, 5];
// the pitched notes of n cycles with their real times; tone fields and dings, no taps
const timed = (id, seed, n = 4, breath = 'settle', speed = 0.3) => { const o = optsFor(id, breath, speed), sec = cycle(breath), dt = sec / o.steps;
  return run(id, seed, n, breath, 0, speed).flatMap((m, c) => m.filter(e => e.n !== -2).map(e => ({ ...e, c, t: c * sec + e.s * dt + e.off }))).sort((a, b) => a.t - b.t); };
// moments: notes less than 65 ms apart are one moment; a moment of two or more notes is a two-hand strike
const moments = list => { const out = []; for (const e of list) (out.length && e.t - out.at(-1).at(-1).t < 0.065 ? out.at(-1) : out[out.push([]) - 1]).push(e); return out; };
test('polyphony: every mood plays two-hand strikes in 4 cycles; Mystic and Sleep on more than half of their accents', () => {
  for (const id of IDS) { let two = 0, steps = 0;
    for (const seed of SEEDS) { const mo = moments(timed(id, seed)); assert.ok(mo.some(g => g.length > 1), `${id} seed ${seed}: no two-hand strike`);
      // an accent = a step of a cycle that carries a note; it is polyphonic when two of its notes are less than 65 ms apart
      const by = new Map(); for (const e of timed(id, seed)) by.set(e.c + ':' + e.s, [...(by.get(e.c + ':' + e.s) ?? []), e]);
      for (const g of by.values()) { steps++; if (g.some((a, i) => g.some((b, j) => j > i && Math.abs(a.t - b.t) < 0.065))) two++; } }
    if (id === 'mystic' || id === 'sleep') assert.ok(two / steps > 0.5, `${id}: ${two} of ${steps}`);
  }
});
test('syncopation: Calm, Happy and Energy play tone fields on odd 16th steps, not only on the beat', () => {
  for (const id of ['calm', 'happy', 'energy']) for (const seed of SEEDS) { const o = optsFor(id), ev = run(id, seed, 4, 'settle', 0).flat().filter(e => e.n >= 0);
    const odd = ev.filter(e => e.s % 2 === 1).length, off = ev.filter(e => e.s % 4 !== 0).length;
    assert.ok(odd >= 4, `${id} seed ${seed}: ${odd} notes on odd steps`); assert.ok(off > ev.length / 2, `${id} seed ${seed}: ${off} of ${ev.length} off the quarter notes`); assert.equal(o.steps % 16, 0); }
});
test('speed: the slider gives each mood a slow, a default and a fast step count, in whole groups, never under 0.12 s a step', () => {
  assert.equal(speedFor(0.3, [0.75, 1.5]), 1); assert.equal(speedFor(0, [0.75, 1.5]), 0.75); assert.equal(speedFor(1, [0.75, 1.5]), 1.5); assert.equal(speedFor(0.5), 1);
  for (const id of IDS) for (const br of ORDER) { const n = [0, 0.3, 1].map(sp => optsFor(id, br, sp).steps), g = MOODS[id].formula.group;
    assert.ok(n[0] < n[1] && n[1] < n[2], `${id} ${br} ${n}`);
    for (let sp = 0; sp <= 1.001; sp += 0.05) { const k = optsFor(id, br, sp).steps; assert.equal(k % g, 0, `${id} ${br} ${k}`); assert.ok(cycle(br) / k >= 0.12, `${id} ${br} ${k}`); } }
  for (const id of IDS) assert.equal(optsFor(id).steps, MOODS[id].steps); // the default place of the slider is the mood's own speed
  // a new step count is a new phrase: the stream starts it at once when it is told
  const st = new Stream(4, optsFor('happy')); st.nextCycle(0); st.set(optsFor('happy', 'settle', 1)); assert.equal(st.base, null); ok(st.nextCycle(0), 80, 8);
});
test('mood divergence: event counts, tap counts and note spacing differ between the six moods', () => {
  const stat = {};
  for (const id of IDS) { let events = 0, taps = 0, gap = 0, gaps = 0;
    for (const seed of SEEDS) { const all = run(id, seed, 4, 'settle', 0).flat(); events += all.length; taps += all.filter(e => e.n === -2).length;
      const mo = moments(timed(id, seed)); for (let i = 1; i < mo.length; i++) { gap += mo[i][0].t - mo[i - 1][0].t; gaps++; } }
    stat[id] = { events, taps, ioi: gap / gaps }; }
  assert.ok(stat.energy.taps > stat.happy.taps && stat.happy.taps > stat.calm.taps && stat.calm.taps > 0, JSON.stringify(stat)); assert.equal(stat.sleep.taps, 0); assert.equal(stat.mystic.taps, 0);
  assert.equal(new Set(IDS.map(id => stat[id].events)).size, 6, JSON.stringify(stat));
  const order = ['energy', 'happy', 'relax', 'calm', 'mystic', 'sleep']; // from the closest notes to the widest
  for (let i = 1; i < order.length; i++) assert.ok(stat[order[i]].ioi > stat[order[i - 1]].ioi * 1.1, `${order[i - 1]} ${stat[order[i - 1]].ioi} ${order[i]} ${stat[order[i]].ioi}`);
});
test('Sleep stays sparse: 2 to 4 moments of tone fields or dings by step in a cycle; Mystic never repeats its first bar in its second', () => {
  for (const seed of SEEDS) for (const m of run('sleep', seed, 12, 'settle', 0.8)) { if (m.length === 1) continue; const k = new Set(m.map(e => e.s)).size; assert.ok(k >= 2 && k <= 4, `sleep seed ${seed}: ${k}`); }
  for (let seed = 1; seed <= 40; seed++) { const m = run('mystic', seed, 1)[0], rel = b => [...new Set(m.filter(e => Math.floor(e.s / 24) === b).map(e => e.s % 24))].sort((a, c) => a - c).join();
    assert.notEqual(rel(0), rel(1), `mystic seed ${seed}`); }
});
test('holds, every speed: no note, strum, pickup, roll or cascade sounds in the rest of a hold (Box, 4-7-8)', () => {
  for (const id of IDS) for (const br of ['box', '478']) for (const sp of [0, 0.3, 1]) { const o = optsFor(id, br, sp), mk = marks(br, o.steps);
    for (const m of run(id, 6, 24, br, 0.8, sp)) for (const e of m) { assert.equal(mk[at(o, e)] === 'rest', false, `${id} ${br} ${sp}`); assert.notEqual(mk[e.s], 'rest'); if (e.off !== 0 && e.n !== -1) assert.equal(mk[at(o, e)], 'play', `${id} ${br} ${sp}`); } }
});
test('semitone guard at every speed: Sleep and Mystic, 20 cycles, no semitone pair inside the window', () => {
  for (const id of ['sleep', 'mystic']) for (const sp of [0, 1]) for (const seed of SEEDS) { const o = optsFor(id, 'settle', sp), all = timed(id, seed, 20, 'settle', sp).filter(e => e.n >= 0);
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length && all[j].t - all[i].t < o.clashWindow; j++) assert.notEqual(Math.abs(o.midiNotes[all[i].n] - o.midiNotes[all[j].n]), 1, `${id} ${sp} seed ${seed}`); }
});
test('loudness order: the first ding is the loudest note; taps are the softest layer; roll notes ring shorter than anchors', () => {
  for (const id of IDS) for (const seed of SEEDS) for (const m of run(id, seed, 4, 'settle', 0)) {
    assert.equal(m[0].v, 0.85); assert.ok(m.every(e => e.v <= 0.85)); for (const e of m) if (e.n === -2) { assert.ok(e.v >= 0.18 && e.v <= 0.36); assert.equal(e.decay, 0.55); }
    assert.equal(m[0].decay, 1.1); }
});
