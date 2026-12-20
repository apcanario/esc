// Generative melody. No audio here: pure data, so node can test it.
// A motif is one breath cycle: a list of events { s: step, n: note, v: velocity }.
// n = -1 ding (low centre note), -2 ghost tap, 0..span-1 index into the scale notes.
// opts.breath names the breath pattern (engine/breath.js). Loudness follows its "size"; in a hold only a ding at its start sounds.
import { size, cycle, marks, DEFAULT } from './breath.js';
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Loudness follows the breath clock: x = place in the cycle, 0..1.
const shape = id => { const c = cycle(id); return x => size(id, x * c); };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function onsets(r, steps, density, mark) {
  const on = [];
  for (let s = 1; s < steps; s++) {
    const p = density * (s % 2 === 0 ? 1.25 : 0.7) * (s % 4 === 0 ? 1.15 : 1);
    if (r() < p && mark[s] === 'play') on.push(s);
  }
  for (let k = 0; on.length < 3 && k < 200; k++) { const s = 1 + Math.floor(r() * (steps - 1)); if (!on.includes(s) && mark[s] === 'play') on.push(s); }
  on.sort((a, b) => a - b);
  return on.slice(0, Math.ceil(steps * 0.7));
}
function walk(r, count, span) {
  const out = []; let i = Math.floor(r() * Math.min(4, span)), peak = Math.floor(count * 0.4);
  for (let k = 0; k < count; k++) {
    let dir = k < peak ? 1 : -1; if (r() < 0.15) dir = -dir;
    const size = r() < 0.7 ? 1 : r() < 0.8 ? 2 : 3;
    i += dir * size; if (i < 0) i = -i; if (i > span - 1) i = 2 * (span - 1) - i; i = clamp(i, 0, span - 1);
    out.push(i);
  }
  return out;
}
function build(r, steps, on, pitches, mark, breath) {
  const ev = [{ s: 0, n: -1, v: 0.85 }];
  on.forEach((s, k) => {
    const ghost = r() < 0.12, v = clamp(0.38 + 0.4 * breath(s / steps) + (r() - 0.5) * 0.14, 0.15, 1);
    ev.push({ s, n: ghost ? -2 : pitches[k % pitches.length], v: ghost ? v * 0.5 : v });
  });
  if (steps >= 12 && r() < 0.35 && mark[steps / 2] !== 'rest') ev.push({ s: steps / 2, n: -1, v: 0.5 });
  for (let s = 1; s < steps; s++) if (mark[s] === 'ding' && !ev.some(e => e.s === s)) ev.push({ s, n: -1, v: 0.5 }); // the start of a hold
  return ev.sort((a, b) => a.s - b.s);
}
export function newMotif(r, { steps = 16, density = 0.45, span = 8, keep = null, prev = null, breath = DEFAULT } = {}) {
  const mark = marks(breath, steps);
  const prevOn = prev ? prev.filter(e => e.s > 0 && e.n !== -1 && mark[e.s] === 'play').map(e => e.s) : null;
  const prevPitch = prev ? prev.filter(e => e.n >= 0).map(e => e.n) : null;
  const on = keep === 'rhythm' && prevOn?.length ? prevOn : onsets(r, steps, density, mark);
  const pitches = keep === 'pitch' && prevPitch?.length ? prevPitch : walk(r, on.length, span);
  return build(r, steps, on, pitches, mark, shape(breath));
}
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
      m.push({ s, n: clamp(m[k].n + (r() < 0.5 ? -1 : 1), 0, span - 1), v: 0.3 + 0.3 * loud(s / steps) }); }
  }
  return m.sort((a, b) => a.s - b.s);
}
// rate 0 = a motif stays about 5 minutes. rate 1 = about 20 seconds.
export const repeatsFor = rate => Math.round(2 + 28 * (1 - clamp(rate, 0, 1)) ** 1.5);

// The phrase clock. Ask for one cycle at a time.
export class Stream {
  constructor(seed = Date.now(), opts = {}) { this.r = rng(seed); this.opts = opts; this.motif = null; this.age = 0; this.changes = 0; this.rest = false; }
  set(opts) { if (opts.steps !== this.opts.steps || opts.span !== this.opts.span || opts.breath !== this.opts.breath) this.motif = null; this.opts = opts; }
  skip() { this.age = Infinity; }
  nextCycle(rate = 0.3) {
    const { r, opts } = this;
    if (!this.motif) { this.motif = newMotif(r, opts); this.age = 0; }
    else if (this.age >= repeatsFor(rate)) {
      this.changes++; this.age = 0;
      if (this.changes % 4 === 0 && !this.rest) { // a breath of near silence before a fully new motif
        this.rest = true; this.age = Infinity; return [{ s: 0, n: -1, v: 0.7 }];
      }
      const keep = this.rest ? null : this.changes % 2 ? 'rhythm' : 'pitch';
      this.rest = false; this.motif = newMotif(r, { ...opts, keep, prev: this.motif });
    } else if (r() < 0.15 + 0.5 * rate) this.motif = mutate(r, this.motif, opts);
    this.age++;
    return this.motif;
  }
}
