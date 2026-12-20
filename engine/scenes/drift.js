// Drift (SPEC §7, Sleep): dark colour fields that move very slowly and dim. Pure: a function of the frame, no memory.
// Four large soft fields (radial gradients) of the palette's colours, each on its own slow loop (periods 110 to 190 s,
// a few % of the screen). They dim in two ways, both closed forms of the frame: with the breath ("size" low = dimmer)
// and over the audio clock, from full to DIM over the first SETTLE seconds, so a long Sleep session grows darker.
// The fields are lifted only a little toward white: on Night they stay near black. Motion speeds are times f.speed;
// the dimming over time reads the clock itself (it is not motion).
import { css, lift } from './common.js';
export const SETTLE = 600, DIM = 0.45;
// x, y: centre (share of the screen); r: radius (share of the longer side); p: loop period (s); ax, ay: loop size (share)
const FIELDS = [
  { x: 0.28, y: 0.30, r: 0.62, p: 151, ax: 0.06, ay: 0.04 }, { x: 0.78, y: 0.48, r: 0.55, p: 187, ax: -0.05, ay: 0.05 },
  { x: 0.40, y: 0.78, r: 0.60, p: 127, ax: 0.05, ay: -0.04 }, { x: 0.70, y: 0.12, r: 0.45, p: 113, ax: -0.04, ay: 0.03 },
];
// 1 at the start of the clock, down to DIM after SETTLE seconds, eased
export function dim(t) { const k = Math.min(1, Math.max(0, t) / SETTLE); return 1 - (1 - DIM) * k * k * (3 - 2 * k); }
export function fields(f) {
  const t = f.t * f.speed, m = Math.max(f.w, f.h), light = dim(f.t) * (0.75 + 0.25 * f.size);
  return FIELDS.map((d, i) => {
    const u = 2 * Math.PI * t / d.p + i * 1.7;
    return { x: (d.x + d.ax * Math.sin(u)) * f.w, y: (d.y + d.ay * Math.sin(0.73 * u + 0.9)) * f.h, r: d.r * m, c: f.c[i % f.c.length], a: 0.34 * light };
  });
}
export function draw(g, f) {
  for (const d of fields(f)) {
    const c = lift(d.c, 0.12), gr = g.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
    gr.addColorStop(0, css(c, d.a)); gr.addColorStop(0.55, css(c, d.a * 0.4)); gr.addColorStop(1, css(c, 0));
    g.fillStyle = gr; g.fillRect(d.x - d.r, d.y - d.r, 2 * d.r, 2 * d.r);
  }
}
