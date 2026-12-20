// Tide (SPEC §7, Calm): layered wave lines that rise with "size". Pure: a function of the frame.
// Five lines from back to front; each is two slow sine waves. The whole set rises by up to 9 % of the height as
// "size" goes from 0 to 1; the front lines move a little more. Speeds are radians a second, times f.speed.
import { css, lift } from './common.js';
export const LINES = 5, POINTS = 48;
const W = [[1.1, 0.21, 0.6, -0.13], [1.4, 0.17, 0.8, -0.11], [0.9, 0.24, 1.7, -0.09], [1.2, 0.19, 0.7, -0.15], [1.6, 0.15, 1.1, -0.12]];
// the y of line i at x (both in pixels) for a frame
export function y(f, i, x) {
  const [k1, s1, k2, s2] = W[i], u = 2 * Math.PI * x / f.w, t = f.t * f.speed, a = f.h * 0.016 * (1 + 0.3 * i);
  const base = f.h * (0.44 + 0.11 * i) - f.size * f.h * 0.09 * (0.8 + 0.1 * i);
  return base + a * Math.sin(k1 * u + s1 * t + i * 1.9) + 0.5 * a * Math.sin(k2 * u + s2 * t + i * 0.7);
}
export function lines(f) {
  const out = [];
  for (let i = 0; i < LINES; i++) { const p = []; for (let j = 0; j <= POINTS; j++) { const x = f.w * j / POINTS; p.push([x, y(f, i, x)]); } out.push(p); }
  return out;
}
export function draw(g, f) {
  const ls = lines(f);
  g.lineWidth = 1.5;
  ls.forEach((p, i) => {
    const c = f.c[i % f.c.length];
    g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (let j = 1; j < p.length; j++) g.lineTo(p[j][0], p[j][1]);
    g.strokeStyle = css(lift(c, 0.45), 0.22 + 0.04 * i); g.stroke();
    g.lineTo(f.w, f.h); g.lineTo(0, f.h); g.closePath(); g.fillStyle = css(c, 0.05); g.fill();
  });
}
