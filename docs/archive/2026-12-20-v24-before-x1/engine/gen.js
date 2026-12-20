// Generative melody. No audio here: pure data, so node can test it.
// One cycle = one breath: a list of events { s: step, n: note, v: velocity, off: seconds after the step }.
// n = -1 ding (low centre note), -2 ghost tap, 0..span-1 index into the scale notes.
// Each mood has a formula (engine/moods.js): rhythm group, chords, contour, interval weights, gestures.
// opts.breath names the breath pattern (engine/breath.js). Loudness follows its "size"; in a hold only a ding at its start sounds.
import { size, cycle, marks, curve, DEFAULT } from './breath.js';
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Loudness follows the breath clock: x = place in the cycle, 0..1.
const shape = id => { const c = cycle(id); return x => size(id, x * c); };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// What a caller gets when it gives no formula (the tests): a plain minor profile on D Kurd.
const PLAIN = { group: 4, chords: [[-1, 0, 3, 5, 7]], stable: [-1, 0, 3], contour: 'arch', intervalWeights: { 0: 0.08, 1: 0.42, 2: 0.32, 3: 0.13, 4: 0.05 },
  chordBias: 2, clashWindow: 1.5, minGap: 1, dyadProb: 0.15, ghostProb: 0.08, pickupProb: 0.12, swing: 0 };
const KURD = [57, 58, 60, 62, 64, 65, 67, 69], CONSONANT = [3, 4, 5, 7, 12];
const full = o => ({ steps: 16, density: 0.45, span: 8, breath: DEFAULT, midiNotes: KURD, ...PLAIN, ...o });

// The step where the first `out` phase starts: the first breakpoint of "size" after which it falls.
export function exhaleStep(id, steps) {
  const p = curve(id), i = p.findIndex((q, k) => k < p.length - 1 && p[k + 1][1] < q[1]);
  return Math.round(p[Math.max(0, i)][0] * steps / cycle(id)) % steps;
}

// The base of a phrase: where the notes fall, and one set of seeded numbers for each note. It is never changed;
// each cycle of the phrase is read from it (realize), so A can come back exactly.
function makeBase(r, o) {
  const { steps, group, minGap } = o, mark = marks(o.breath, steps), ex = exhaleStep(o.breath, steps);
  const free = s => s > 0 && s < steps && mark[s] === 'play';
  // Euclidean rhythm E(k, steps): k pulses as even as the grid allows (the pattern Bjorklund's algorithm gives, written
  // as its closed form), turned by a whole number of groups so the accents stay on the strong steps.
  const k = clamp(Math.round(o.density * steps), 3, steps), rot = group * Math.floor(r() * Math.ceil(steps / group));
  let on = [];
  for (let i = 0; i < steps; i++) { const s = (i + rot) % steps; if ((i * k) % steps < k && free(s)) on.push(s); }
  on.sort((a, b) => a - b); on = on.reduce((a, s) => (!a.length || s - a.at(-1) >= minGap ? [...a, s] : a), []);
  for (let t = 0; on.length < 3 && t < 200; t++) { const s = 1 + Math.floor(r() * (steps - 1)); if (free(s) && on.every(q => Math.abs(q - s) >= minGap)) on.push(s); }
  on.sort((a, b) => a - b);
  const strong = on.filter(s => s % group === 0), pick = [], ghosts = [];
  for (const s of strong) { // a soft pickup one step before a strong note
    const p = s - 1, before = on.filter(q => q < p).at(-1);
    if (free(p) && !on.includes(p) && (before === undefined || p - before >= minGap) && r() < o.pickupProb) pick.push(p);
  }
  for (const s of strong) if (free(s - 1) && !on.includes(s - 1) && !pick.includes(s - 1) && r() < o.ghostProb) ghosts.push({ s: s - 1, v: 0.18 + 0.14 * r() });
  const slots = [...on, ...pick].sort((a, b) => a - b).map(s => ({ s, pickup: pick.includes(s), u: r(), u2: r(), u3: r(), j: r(), vj: r() }));
  const exDing = steps >= 12 && free(ex) && !slots.some(q => q.s === ex) && r() < 0.35;
  return Object.freeze({ slots, ghosts, exDing, ex, mark });
}

// Where the melody wants to be: an index into the scale notes, from the place in the cycle and the breath.
function target(contour, { x, z, top, inhale, beat, prev }) {
  switch (contour) {
    case 'pendulum': return Math.min(top, 3.5 + 1.5 * Math.sin(4 * Math.PI * x));
    case 'ascend': return inhale ? 1.5 + z * (top - 1.5) : 3.5 + z * (top - 3.5);
    case 'ostinato': return beat % 2 ? Math.min(top, 5) : 1;
    case 'wide': return prev === null ? top / 2 : prev < top / 2 ? top - 1 : 1;
    case 'descend': return inhale ? top * 0.6 : 2 + z * (top * 0.6 - 2);
    default: return 1 + z * (top - 2); // arch
  }
}

// One cycle of the phrase. idx = the cycle's number in the phrase: its chord is chords[idx mod count], and
// idx mod 4 gives A, A' (the last two notes vary), A, B (the last two vary and the last note lands on a stable tone).
// before = the events of the cycle before, so the semitone guard also sees across the cycle line.
function realize(base, o, idx = 0, before = []) {
  const { steps, span, group, midiNotes: midi } = o, sec = cycle(o.breath), dt = sec / steps, loud = shape(o.breath);
  const chord = new Set(o.chords[idx % o.chords.length]), phase = idx % 4, last = base.slots.length - 1, top = span - 1;
  const recent = before.filter(e => e.n >= 0 && e.n < span).map(e => ({ m: midi[e.n], t: e.s * dt - sec }));
  const clash = (p, t) => recent.some(q => Math.abs(midi[p] - q.m) === 1 && t - q.t < o.clashWindow);
  const ev = [{ s: 0, n: -1, v: 0.85, off: 0 }];
  let prev = null, leap = 0;
  base.slots.forEach((sl, i) => {
    const s = sl.s, z = loud(s / steps), t = s * dt, strong = s % group === 0;
    const u = (phase === 1 || phase === 3) && i >= last - 1 ? (sl.u + 0.38 * phase) % 1 : sl.u;
    const goal = target(o.contour, { x: s / steps, z, top, inhale: s < base.ex, beat: Math.floor(s / group), prev });
    const w = []; let sum = 0;
    for (let p = 0; p < span; p++) {
      let k = chord.has(p) ? o.chordBias : 1 / o.chordBias;
      if (prev !== null) {
        const d = p - prev; k *= o.intervalWeights[Math.min(4, Math.abs(d))] ?? 0.02;
        if (Math.abs(leap) >= 3 && d * leap < 0 && Math.abs(d) <= 2) k *= 2;                                  // fill the gap after a leap
        if (o.contour === 'ostinato' && ((prev === 3 && p === 4) || (prev === 4 && p === 3))) k *= 1.6;     // Hijaz: E♭ to F♯
      }
      k *= 0.15 + Math.exp(-((p - goal) ** 2) / (2 * (span * 0.28) ** 2));                                    // contour
      if (clash(p, t)) k *= 0.02;                                                                             // semitone guard
      if (phase === 3 && i === last && o.stable.includes(p)) k *= 10;                                          // cadence
      w.push(k); sum += k;
    }
    let n = 0, acc = u * sum; while (n < top && (acc -= w[n]) > 0) n++;
    leap = prev === null ? 0 : n - prev; prev = n;
    const v = clamp(0.36 + 0.38 * z + (strong ? 0.08 : 0) + (sl.vj - 0.5) * 0.12, 0.15, 1) * (sl.pickup ? 0.6 : 1);
    const off = (s % 2 ? o.swing : 0) - 0.004 + 0.014 * sl.j;
    ev.push({ s, n, v, off }); recent.push({ m: midi[n], t });
    if ((strong || s === base.ex) && sl.u2 < o.dyadProb * (phase === 2 ? 1.5 : 1)) { // a second note with the other hand
      const c = []; for (let p = 0; p < span; p++) if (p % 2 !== n % 2 && CONSONANT.includes(Math.abs(midi[p] - midi[n])) && !clash(p, t)) c.push(p);
      if (c.length) { const n2 = c[Math.floor(sl.u3 * c.length)]; ev.push({ s, n: n2, v: v * 0.75, off: off + 0.014 }); recent.push({ m: midi[n2], t }); }
    }
  });
  for (const g of base.ghosts) ev.push({ s: g.s, n: -2, v: g.v, off: 0 });
  if (base.exDing) ev.push({ s: base.ex, n: -1, v: 0.5, off: 0 });
  base.mark.forEach((m, s) => { if (m === 'ding' && !ev.some(e => e.s === s)) ev.push({ s, n: -1, v: 0.5, off: 0 }); }); // the start of a hold
  return ev.sort((a, b) => a.s - b.s || (b.n === -1) - (a.n === -1) || a.off - b.off);
}

// One cycle from a new base. opts.cycleIdx chooses the cycle of the phrase (0 = A).
export function newMotif(r, opts = {}) { const o = full(opts); return realize(makeBase(r, o), o, opts.cycleIdx ?? 0); }
// One small change to a list of events: a note moves one step in the scale, leaves, or a soft note arrives.
export function mutate(r, motif, { steps = 16, span = 8, breath = DEFAULT } = {}) {
  const mark = marks(breath, steps), loud = shape(breath);
  const m = motif.map(e => ({ ...e })), idx = m.map((e, i) => (e.n >= 0 ? i : -1)).filter(i => i >= 0);
  if (!idx.length) return m;
  const k = idx[Math.floor(r() * idx.length)], roll = r();
  if (roll < 0.6) m[k].n = clamp(m[k].n + (r() < 0.5 ? -1 : 1), 0, span - 1);
  else if (roll < 0.8 && idx.length > 3) m.splice(k, 1);
  else {
    const free = []; for (let s = 1; s < steps; s++) if (!m.some(e => e.s === s) && mark[s] === 'play') free.push(s);
    if (free.length) { const s = free[Math.floor(r() * free.length)];
      m.push({ s, n: clamp(m[k].n + (r() < 0.5 ? -1 : 1), 0, span - 1), v: 0.3 + 0.3 * loud(s / steps), off: 0 }); }
  }
  return m.sort((a, b) => a.s - b.s);
}
// rate 0 = a phrase stays about 5 minutes. rate 1 = about 20 seconds.
export const repeatsFor = rate => Math.round(2 + 28 * (1 - clamp(rate, 0, 1)) ** 1.5);

// The phrase clock. Ask for one cycle at a time. A phrase is one base read as A, A', A, B, again and again, with the
// chord moving on each cycle, until the clock (rate) replaces the base.
const KEYS = ['id', 'scale', 'density', 'steps', 'span', 'breath'];
export class Stream {
  constructor(seed = Date.now(), opts = {}) { this.r = rng(seed); this.opts = opts; this.base = null; this.motif = null; this.cycleIdx = 0; this.age = 0; this.changes = 0; this.rest = false; }
  set(opts) { if (KEYS.some(k => opts[k] !== this.opts[k])) { this.motif = null; this.base = null; this.cycleIdx = 0; } this.opts = opts; }
  skip() { this.age = Infinity; }
  nextCycle(rate = 0.3) {
    const o = full(this.opts);
    if (!this.base) { this.base = makeBase(this.r, o); this.age = 0; this.cycleIdx = 0; }
    else if (this.age >= repeatsFor(rate)) {
      this.changes++; this.age = 0;
      if (this.changes % 4 === 0 && !this.rest) { // a breath of near silence before a fully new phrase
        this.rest = true; this.age = Infinity; return this.motif = [{ s: 0, n: -1, v: 0.7, off: 0 }];
      }
      this.rest = false; this.base = makeBase(this.r, o); this.cycleIdx = 0;
    }
    this.age++;
    return this.motif = realize(this.base, o, this.cycleIdx++, this.motif ?? []);
  }
}
