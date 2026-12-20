// Ripples (SPEC §7, Relax): still water; each note is a ring that spreads. Pure: a function of the frame.
// A note lands at a place drawn from its own index and start time (hash, no Math.random). It sends two rings, the
// second 0.7 s later; they spread at 6 % of the shorter side a second (ding 1.3 ×, tap 0.6 ×) and fade over 6 s.
// Rings are ellipses, flattened as on a surface seen from above at a slant. The water's faint lines brighten with "size".
import { css, lift, hash } from './common.js';
export const LIFE = 6, ECHO = 0.7, SPREAD = 0.06, FLAT = 0.42, SURFACE = 6;
export function rings(f) {
  const m = Math.min(f.w, f.h), out = [];
  for (const n of f.notes) {
    const x = f.w * (0.14 + 0.72 * hash(n.n, n.t, 1)), y = f.h * (0.2 + 0.66 * hash(n.n, n.t, 2));
    const v = n.n === -1 ? 1.3 : n.n === -2 ? 0.6 : 1, life = n.n === -2 ? LIFE / 2 : LIFE;
    for (const lag of [0, ECHO]) {
      const age = f.t - n.t - lag; if (age < 0 || age >= life) continue;
      const r = m * (0.01 + SPREAD * v * age * f.speed), k = 1 - age / life;
      out.push({ x, y, r, a: 0.5 * Math.min(1, n.v) * k * k * (lag ? 0.6 : 1), c: ((n.n % f.c.length) + f.c.length) % f.c.length });
    }
  }
  return out;
}
// the water's lines: y and alpha
export const surface = f => Array.from({ length: SURFACE }, (_, i) => ({ y: f.h * (0.3 + 0.11 * i), a: 0.04 + 0.08 * f.size }));
export function draw(g, f) {
  g.lineWidth = 1;
  for (const s of surface(f)) { g.beginPath(); g.moveTo(0, s.y); g.lineTo(f.w, s.y); g.strokeStyle = css(lift(f.c[1], 0.5), s.a); g.stroke(); }
  g.lineWidth = 1.6;
  for (const r of rings(f)) {
    g.beginPath(); g.ellipse(r.x, r.y, r.r, r.r * FLAT, 0, 0, 2 * Math.PI);
    g.strokeStyle = css(lift(f.c[r.c], 0.55), r.a); g.stroke();
  }
}
