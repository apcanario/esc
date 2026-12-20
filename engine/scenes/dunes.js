// Dunes (SPEC §7, Energy): particles that follow a wind field. Pure: a function of the frame, no memory.
// A particle has a fixed start (a hash of its index, no Math.random) and a speed from 3 % to 7 % of the width a
// second, left to right. Its height is a streamline of the wind field: its own line plus two slow sine waves of x and t,
// so all particles at one place bend the same way. Each is drawn as a short streak (its places 0.2 s and 0.4 s ago),
// fades in at the left edge and out at the right, so nothing pops. With "size" the particles lift by up to 6 % of the
// height and brighten. Three dune ridges lie low and shift very slowly. Speeds are times f.speed.
import { css, lift, hash } from './common.js';
export const COUNT = 110, EDGE = 0.08, TAIL = [0, 0.2, 0.4];
const V0 = 0.03, V1 = 0.04, LIFT = 0.06;
// where particle i is at scaled time t (wrapped across the width plus an edge each side); u = 0 to 1 across that width
function at(f, i, t) {
  const W = f.w * (1 + 2 * EDGE), v = f.w * (V0 + V1 * hash(i, 0, 3));
  const u = (((hash(i, 0, 1) * W + v * t) % W) + W) % W / W, x = u * W - f.w * EDGE;
  const lane = f.h * (0.12 + 0.68 * hash(i, 0, 2)) - f.size * f.h * LIFT * (0.5 + 0.5 * hash(i, 0, 4));
  const y = lane + f.h * 0.015 * Math.sin(2 * Math.PI * x / f.w * 1.3 + 0.11 * t) + f.h * 0.004 * Math.sin(2 * Math.PI * x / f.w * 3.1 - 0.07 * t + lane / f.h * 4);
  return [x, y, u];
}
export function particles(f) {
  const t = f.t * f.speed, out = [];
  for (let i = 0; i < COUNT; i++) {
    const pts = TAIL.map(d => at(f, i, t - d)), u = pts[0][2];
    if (pts.some((p, j) => j && p[0] > pts[j - 1][0])) continue; // the streak crosses the wrap: skip this frame (it is invisible there)
    const edge = Math.min(1, u / 0.15, (1 - u) / 0.15);
    out.push({ pts: pts.map(([x, y]) => [x, y]), c: i % f.c.length, a: (0.22 + 0.2 * f.size) * edge * (0.6 + 0.4 * hash(i, 0, 5)) });
  }
  return out;
}
// three ridges, back to front: points of each top line
export function ridges(f) {
  const t = f.t * f.speed;
  return [0.74, 0.82, 0.9].map((y0, i) => {
    const pts = [];
    for (let j = 0; j <= 32; j++) {
      const x = f.w * j / 32, u = 2 * Math.PI * x / f.w;
      pts.push([x, f.h * y0 + f.h * 0.025 * Math.sin(u * (0.8 + 0.3 * i) + 0.015 * t + i * 2.1) + f.h * 0.01 * Math.sin(u * 2.3 - 0.01 * t + i)]);
    }
    return pts;
  });
}
export function draw(g, f) {
  ridges(f).forEach((p, i) => {
    const c = f.c[i % f.c.length];
    g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (let j = 1; j < p.length; j++) g.lineTo(p[j][0], p[j][1]);
    g.strokeStyle = css(lift(c, 0.45), 0.16 + 0.04 * i); g.lineWidth = 1.2; g.stroke();
    g.lineTo(f.w, f.h); g.lineTo(0, f.h); g.closePath(); g.fillStyle = css(c, 0.06); g.fill();
  });
  g.lineWidth = 1.4; g.lineCap = 'round';
  for (const p of particles(f)) {
    g.beginPath(); g.moveTo(p.pts[0][0], p.pts[0][1]); for (let j = 1; j < p.pts.length; j++) g.lineTo(p.pts[j][0], p.pts[j][1]);
    g.strokeStyle = css(lift(f.c[p.c], 0.6), p.a); g.stroke();
  }
}
