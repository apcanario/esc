// Ink (SPEC §7, Mystic): one hand-drawn line that draws itself. Pure: a function of the frame, no memory.
// Time is cut into strokes of PERIOD seconds. Stroke k's path is a closed form of k (hash, no Math.random): two slow
// sine pairs in x and y plus a small wobble, so it loops softly across the middle of the screen like a brush line.
// In the first 72 % of the stroke the pen draws the path from start to end (eased at both ends); the line then holds
// and fades out over the rest, and stroke k + 1 starts from nothing. The width swells and thins along the path like a
// brush; "size" makes the line a little wider and brighter. The pen's tip is a faint dot. Speeds are times f.speed.
import { css, lift, hash } from './common.js';
export const PERIOD = 48, DRAW = 0.72, POINTS = 160;
// the path of stroke k at s (0 to 1), in pixels
export function point(f, k, s) {
  const h = j => hash(k, 0, j), u = 2 * Math.PI * s;
  const a1 = 0.6 + 0.9 * h(1), a2 = 1.7 + 1.3 * h(2), b1 = 0.7 + 0.8 * h(3), b2 = 1.9 + 1.2 * h(4);
  const x = 0.5 + 0.29 * Math.sin(a1 * u + 6.28 * h(5)) + 0.07 * Math.sin(a2 * u + 6.28 * h(6)) + 0.008 * Math.sin(23 * u + 6.28 * h(9));
  const y = 0.46 + 0.22 * Math.sin(b1 * u + 6.28 * h(7)) + 0.06 * Math.sin(b2 * u + 6.28 * h(8)) + 0.006 * Math.sin(19 * u + 6.28 * h(10));
  return [f.w * x, f.h * y];
}
const ease = x => x * x * (3 - 2 * x);
// the stroke now: its index, the drawn share of the path (0 to 1), its alpha (1 while drawing, fading after)
export function stroke(f) {
  const t = f.t * f.speed, k = Math.floor(t / PERIOD), u = t / PERIOD - k;
  const drawn = ease(Math.min(1, u / DRAW)), fade = u < DRAW ? 1 : 1 - ease((u - DRAW) / (1 - DRAW));
  return { k, drawn, a: fade };
}
// the drawn line as segments: each with two points, a width and an alpha
export function segments(f) {
  const s = stroke(f), end = s.drawn * POINTS, n = Math.ceil(end), out = [];
  if (s.a <= 0 || end <= 0) return out;
  const wide = 1 + 0.35 * f.size, bright = 0.42 + 0.2 * f.size;
  let p = point(f, s.k, 0);
  for (let i = 1; i <= n; i++) {
    const v = Math.min(i, end) / POINTS, q = point(f, s.k, v); // the last segment ends exactly at the pen, so the line grows smoothly
    const brush = 0.55 + 0.45 * Math.sin(Math.PI * v) * (0.7 + 0.3 * Math.sin(2 * Math.PI * (3 * v + hash(s.k, 0, 11))));
    out.push({ p, q, w: 2.6 * brush * wide, a: bright * s.a });
    p = q;
  }
  return out;
}
// the pen's tip while it draws
export function tip(f) {
  const s = stroke(f); if (s.drawn >= 1 || s.drawn <= 0) return null;
  const [x, y] = point(f, s.k, s.drawn);
  return { x, y, r: 5 + 3 * f.size, a: 0.35 * s.a };
}
export function draw(g, f) {
  const c = lift(f.c[f.c.length - 1], 0.55);
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const s of segments(f)) {
    g.beginPath(); g.moveTo(s.p[0], s.p[1]); g.lineTo(s.q[0], s.q[1]);
    g.lineWidth = s.w; g.strokeStyle = css(c, s.a); g.stroke();
  }
  const t = tip(f);
  if (t) {
    const gr = g.createRadialGradient(t.x, t.y, 0, t.x, t.y, t.r);
    gr.addColorStop(0, css(lift(f.c[1], 0.7), t.a)); gr.addColorStop(1, css(lift(f.c[1], 0.7), 0));
    g.fillStyle = gr; g.fillRect(t.x - t.r, t.y - t.r, 2 * t.r, 2 * t.r);
  }
}
