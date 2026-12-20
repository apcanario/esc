// Light (SPEC §7, Happy): a soft sun that swells; slow colour bands. Pure: a function of the frame.
// The sun sits high in the middle; its radius goes from 17 % to 26 % of the shorter side as "size" goes from 0 to 1,
// and a wide halo goes with it. Below it, five soft bands of colour lie across the screen; each waves a little, drifts
// up and down over 40 to 70 s and turns slowly from one palette colour to the next (period 50 to 90 s). Speeds are
// times f.speed. The notes are not read here: the bokeh under every scene already answers them.
import { css, lift, mix } from './common.js';
export const BANDS = 5, POINTS = 24;
// per band: base y (share of the height), thickness (share), wave count across, wave speed (rad/s),
// drift period (s), colour period (s)
const B = [[0.50, 0.07, 0.8, 0.05, 47, 53], [0.59, 0.08, 1.1, -0.04, 61, 71], [0.68, 0.08, 0.7, 0.06, 43, 59],
  [0.77, 0.09, 1.3, -0.05, 67, 83], [0.87, 0.10, 0.9, 0.04, 53, 89]];
export function sun(f) {
  const m = Math.min(f.w, f.h);
  return { x: f.w * 0.5, y: f.h * 0.3, r: m * (0.17 + 0.09 * f.size), a: 0.26 + 0.12 * f.size };
}
// one band: its top edge as points, thickness in pixels, colour and alpha
export function bands(f) {
  const t = f.t * f.speed;
  return B.map(([y0, th, k, s, dp, cp], i) => {
    const base = f.h * (y0 + 0.02 * Math.sin(2 * Math.PI * t / dp + i)), amp = f.h * 0.012, pts = [];
    for (let j = 0; j <= POINTS; j++) { const x = f.w * j / POINTS; pts.push([x, base + amp * Math.sin(2 * Math.PI * k * x / f.w + s * t + i * 1.3)]); }
    const turn = (1 - Math.cos(2 * Math.PI * t / cp)) / 2; // 0 to 1 and back, eased
    return { pts, th: f.h * th, c: mix(f.c[i % f.c.length], f.c[(i + 1) % f.c.length], turn), a: 0.07 + 0.03 * f.size };
  });
}
export function draw(g, f) {
  const s = sun(f), core = lift(f.c[f.c.length - 1], 0.75), halo = lift(f.c[1], 0.6);
  let gr = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2.4);
  gr.addColorStop(0, css(halo, 0.42 * s.a)); gr.addColorStop(0.5, css(halo, 0.06)); gr.addColorStop(1, css(halo, 0));
  g.fillStyle = gr; g.fillRect(s.x - s.r * 2.4, s.y - s.r * 2.4, s.r * 4.8, s.r * 4.8);
  gr = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
  gr.addColorStop(0, css(core, s.a)); gr.addColorStop(0.7, css(core, s.a * 0.7)); gr.addColorStop(1, css(core, 0));
  g.fillStyle = gr; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 2 * Math.PI); g.fill();
  for (const b of bands(f)) {
    g.beginPath(); g.moveTo(b.pts[0][0], b.pts[0][1]);
    for (let j = 1; j < b.pts.length; j++) g.lineTo(b.pts[j][0], b.pts[j][1]);
    for (let j = b.pts.length - 1; j >= 0; j--) g.lineTo(b.pts[j][0], b.pts[j][1] + b.th);
    g.closePath(); g.fillStyle = css(lift(b.c, 0.3), b.a); g.fill();
  }
}
