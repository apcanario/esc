import test from 'node:test'; import assert from 'node:assert/strict';
import { SCENES, FALLBACK, sceneFor, NOTES, FPS, Visual } from '../engine/visual.js';
import * as bokeh from '../engine/scenes/bokeh.js';
import * as tide from '../engine/scenes/tide.js';
import * as rings from '../engine/scenes/rings.js';
import * as light from '../engine/scenes/light.js';
import * as wind from '../engine/scenes/wind.js';
import * as ink from '../engine/scenes/ink.js';
import * as drift from '../engine/scenes/drift.js';
import { hash, rgb, life } from '../engine/scenes/common.js';
import { MOODS } from '../engine/moods.js';
import { CHOICES } from '../engine/store.js';

const C = ['#2a7fd0', '#19b3b0', '#35c48e'].map(rgb);
const F = (o = {}) => ({ w: 390, h: 844, t: 20, size: 0.5, c: C, notes: [], speed: 1, drift: true, ...o });
// a 2D context that records every call and property set, and refuses blur and shadows (SPEC §7)
function fake() {
  const log = [], grad = { addColorStop: (...a) => log.push(['stop', ...a]) };
  return { log, g: new Proxy({}, {
    get: (_, k) => (k === 'createRadialGradient' || k === 'createLinearGradient' ? (...a) => (log.push([k, ...a]), grad) : (...a) => log.push([k, ...a])),
    set: (_, k, v) => { if (k === 'filter' || /^shadow/.test(k)) throw new Error('no blur, no shadow: ' + k); log.push(['=' + k, typeof v === 'object' ? 'gradient' : v]); return true; } }) };
}
const draw = (mod, f) => { const r = Math.random; Math.random = () => { throw new Error('Math.random in a scene'); };
  try { const x = fake(); mod.draw(x.g, f); return x.log; } finally { Math.random = r; } };

test('limits: 30 frames a second, 24 notes', () => { assert.equal(FPS, 30); assert.equal(NOTES, 24); });
test('no canvas to draw on: Visual throws at once, so the page goes on without it', () => assert.throws(() => new Visual({ getContext: () => null }, () => ({})), /no canvas/));
test('each mood names its scene of SPEC §7', () =>
  assert.deepEqual(Object.values(MOODS).map(m => m.scene), ['tide', 'rings', 'light', 'wind', 'ink', 'drift']));
test('scene setting: follow mood or one of the six scenes; an unknown id falls back to Tide', () => {
  assert.deepEqual(CHOICES.scene, ['mood', ...Object.keys(SCENES)]);
  assert.equal(sceneFor('mood', 'rings'), 'rings'); assert.equal(sceneFor('mood', 'light'), 'light'); assert.equal(sceneFor('mood', 'wind'), 'wind'); assert.equal(sceneFor('mood', 'ink'), 'ink'); assert.equal(sceneFor('mood', 'drift'), 'drift');
  assert.deepEqual(Object.values(MOODS).map(m => sceneFor('mood', m.scene)), ['tide', 'rings', 'light', 'wind', 'ink', 'drift']);
  assert.equal(sceneFor('rings', 'tide'), 'rings'); assert.equal(sceneFor('nope', 'rings'), FALLBACK); assert.equal(sceneFor('ripples', 'rings'), FALLBACK); assert.equal(sceneFor('dunes', 'rings'), FALLBACK); assert.equal(FALLBACK, 'tide'); });
test('every layer draws with no blur, no shadow, no Math.random, and the same frame draws the same', () => {
  const notes = [{ n: 3, t: 18, v: 0.8 }, { n: -1, t: 19.5, v: 1 }, { n: -2, t: 19.9, v: 0.5 }];
  for (const mod of [bokeh, tide, rings, light, wind, ink, drift]) {
    const a = draw(mod, F({ notes })), b = draw(mod, F({ notes }));
    assert.ok(a.length > 0); assert.deepEqual(a, b);
  } });
test('hash: from 0 to 1, the same for the same note', () => {
  for (let i = 0; i < 200; i++) { const h = hash(i % 10 - 2, i * 0.37, i % 3); assert.ok(h >= 0 && h < 1); }
  assert.equal(hash(4, 12.5, 1), hash(4, 12.5, 1)); assert.notEqual(hash(4, 12.5, 1), hash(4, 12.5, 2)); });

test('bokeh: seven discs; low motion holds them still; a note brightens one disc for 0.32 s', () => {
  assert.equal(bokeh.discs(F()).length, 7);
  assert.deepEqual(bokeh.discs(F({ drift: false, t: 3 })), bokeh.discs(F({ drift: false, t: 90 })));
  assert.notDeepEqual(bokeh.discs(F({ t: 3 })), bokeh.discs(F({ t: 30 })));
  const at = (age, n = 2) => bokeh.discs(F({ notes: [{ n, t: 20 - age, v: 1 }] })).map(d => d.a);
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  assert.ok(near(at(0.08)[3], 0.95)); assert.ok(at(0.08).every((a, i) => i === 3 || a === 0.55));
  assert.ok(at(0.33).every(a => a === 0.55)); assert.ok(at(-0.1).every(a => a === 0.55));
  assert.ok(at(0.08, -2).every(a => a === 0.55)); assert.ok(near(at(0.08, -1)[0], 0.95)); });

// SPEC §11.6: every mark is born, lives and fades
test('life: the share of a life runs 0 to 1, then a new generation is born; the same time gives the same life', () => {
  let g = life(0, 3, 10, 5, 1).g, births = 0, prev = life(0, 3, 10, 5, 1).u;
  for (let t = 0; t < 200; t += 0.1) { const x = life(t, 3, 10, 5, 1); assert.ok(x.u >= 0 && x.u < 1);
    if (x.g !== g) { births++; assert.ok(x.u < prev); g = x.g; } prev = x.u; }
  assert.ok(births >= 13 && births <= 20); assert.deepEqual(life(77, 3, 10, 5, 1), life(77, 3, 10, 5, 1)); });
// SPEC §11.6 budget: at most 4,000 line segments and 80 gradients a frame, the bokeh included
const SEG = new Set(['lineTo', 'arc', 'ellipse', 'bezierCurveTo', 'quadraticCurveTo', 'rect', 'fillRect']);
test('budget: every scene, with the bokeh, draws at most 4,000 segments and 80 gradients a frame', () => {
  const notes = Array.from({ length: 24 }, (_, i) => ({ n: i % 9 - 1, t: 100 - i * 0.4, v: 0.8 }));
  for (const mod of [tide, rings, light, wind, ink, drift]) for (const t of [3, 50, 100.1, 401]) {
    const log = [...draw(bokeh, F({ t, notes })), ...draw(mod, F({ t, notes }))];
    assert.ok(log.filter(e => SEG.has(e[0])).length <= 4000, 'segments');
    assert.ok(log.filter(e => /^create.*Gradient$/.test(e[0])).length <= 80, 'gradients'); } });

test('tide: about 30 lines over the whole height and about 70 glints; they rise with "size"; half speed is half time', () => {
  const ls = tide.lines(F()); assert.equal(ls.length, 30); assert.equal(tide.glints(F()).length, 70);
  const mean = f => { let s = 0, n = 0; for (const L of tide.lines(f)) for (const [, y] of L.p) { s += y; n++; } return s / n; };
  assert.ok(mean(F({ size: 0 })) - mean(F({ size: 1 })) > 0.08 * 844);
  assert.deepEqual(tide.lines(F({ t: 40, speed: 0.5 })), tide.lines(F({ t: 20, speed: 1 })));
  assert.deepEqual(tide.glints(F({ t: 40, speed: 0.5 })), tide.glints(F({ t: 20, speed: 1 })));
  for (const t of [0, 13, 90, 777]) for (const size of [0, 1]) {
    const L = tide.lines(F({ t, size })); for (const l of L) for (const [, y] of l.p) assert.ok(y > 0 && y < 844);
    for (const q of tide.glints(F({ t, size }))) assert.ok(q.y > 0 && q.y < 844 && q.a >= 0 && q.a <= 0.8);
    // the lines fill the height: some in the top fifth, some in the bottom fifth
    assert.ok(L.some(l => l.p[0][1] < 0.25 * 844) && L.some(l => l.p[0][1] > 0.8 * 844)); }
  // varied weight and brightness; a line fades out before its next birth
  assert.ok(new Set(ls.map(l => l.w.toFixed(2))).size > 15);
  let low = 0; for (let t = 0; t < 40; t += 0.25) if (tide.line(F({ t }), 7).e < 0.02) low++; assert.ok(low > 0);
  // a frame later nothing jumps: a line's points move under 0.5 % of the height, a glint's brightness under 0.1
  const a = tide.lines(F({ t: 30 })), b = tide.lines(F({ t: 30 + 1 / 30 }));
  let moved = 0; a.forEach((l, i) => { if (l.p.every((p, j) => Math.abs(p[1] - b[i].p[j][1]) < 0.005 * 844)) moved++; }); assert.ok(moved >= 29);
  const ga = tide.glints(F({ t: 30 })), gb = tide.glints(F({ t: 30 + 1 / 30 }));
  assert.ok(ga.filter((q, i) => Math.abs(q.a - gb[i].a) < 0.1).length >= 69); });

test('rings: a note is a set of 4 to 7 rings that spread and fade, a bright core at birth; none before it starts', () => {
  const n = { n: 5, t: 10, v: 1 }, own = t => rings.sets(F({ t, notes: [n] })).filter(q => !q.drop);
  assert.equal(own(9.9).length, 0); assert.equal(own(10.2).length, 1); assert.equal(own(10 + rings.LIFE + 0.01).length, 0);
  const at = t => rings.rings(F({ t, notes: [n] })).filter(r => r.x === own(t)[0].x && r.y === own(t)[0].y);
  const k = own(12)[0].k; assert.ok(k >= 4 && k <= 7); assert.equal(at(14).length, k); assert.ok(at(10.05).length < k);
  assert.ok(at(14)[0].r > at(12)[0].r && at(14)[0].a < at(12)[0].a);
  for (let s = 0; s < 40; s++) { const q = rings.sets(F({ t: 12, notes: [{ n: s % 9, t: 11 + s * 0.01, v: 1 }] })).find(x => !x.drop); assert.ok(q.k >= 4 && q.k <= 7); }
  const c = t => rings.cores(F({ t, notes: [n] })).filter(q => q.x === own(10.5)[0].x);
  assert.ok(c(10.1)[0].a > 0.8 && c(11)[0].a < c(10.1)[0].a); assert.equal(c(10 + rings.CORE + 0.01).length, 0);
  const half = rings.rings(F({ t: 12, speed: 0.5, notes: [n] })).filter(r => r.x === own(12)[0].x)[0].r, full = at(12)[0].r, m = 390;
  assert.ok(Math.abs((half - 0.012 * m) * 2 - (full - 0.012 * m)) < 1e-9);
  for (const x of rings.rings(F({ t: 12, notes: [n, { n: -1, t: 11, v: 1 }, { n: -2, t: 11.5, v: 1 }] }))) {
    assert.ok(x.x > 0 && x.x < 390 && x.y > 0 && x.y < 844); assert.ok(x.a > 0 && x.a <= 0.6); } });
test('rings: with few notes, seeded drops keep at least 6 sets alive; with many notes no drop is born', () => {
  for (let t = 8; t < 300; t += 0.37) assert.ok(rings.sets(F({ t, notes: [] })).length >= 6);
  for (let t = 20; t < 60; t += 0.29) { const notes = []; for (let s = Math.floor(t / 2) * 2; s > t - 30 && notes.length < 24; s -= 2) notes.unshift({ n: s % 7, t: s, v: 0.7 });
    assert.ok(rings.sets(F({ t, notes })).length >= 6); }
  const dense = Array.from({ length: 24 }, (_, i) => ({ n: i % 7, t: 30 + i * 0.4, v: 0.7 }));
  assert.equal(rings.sets(F({ t: 39.3, notes: dense })).filter(q => q.drop && q.age < 3).length, 0);
  // a drop is the same from one frame to the next, and it lives its whole life
  const a = rings.sets(F({ t: 50 })).filter(q => q.drop), b = rings.sets(F({ t: 50 + 1 / 30 })).filter(q => q.drop);
  assert.ok(a.filter(q => b.some(r => r.x === q.x && r.y === q.y)).length >= a.length - 1); });
test('rings: "size" brightens the rings a little', () => {
  const n = [{ n: 2, t: 10, v: 1 }];
  assert.ok(rings.rings(F({ t: 12, size: 1, notes: n }))[0].a > rings.rings(F({ t: 12, size: 0, notes: n }))[0].a); });

test('light: the sun swells with "size"; 56 rays, 8 halo rings, 230 glints below the horizon; half speed is half time', () => {
  const a = light.sun(F({ size: 0 })), b = light.sun(F({ size: 1 }));
  assert.ok(b.r > a.r * 1.4 && b.a > a.a); assert.ok(a.y < 844 * light.HORIZON);
  assert.equal(light.rays(F()).length, 56); assert.equal(light.halos(F()).length, 8); assert.equal(light.glints(F()).length, 230);
  for (const k of ['rays', 'halos', 'glints']) assert.deepEqual(light[k](F({ t: 40, speed: 0.5 })), light[k](F({ t: 20, speed: 1 })));
  for (const t of [0, 9, 60, 555]) {
    for (const r of light.rays(F({ t }))) { assert.ok(r.th < 0 && r.th > -Math.PI); assert.ok(r.a >= 0 && r.a < 0.25); }
    for (const q of light.glints(F({ t }))) { assert.ok(q.y > 844 * light.HORIZON && q.y < 844); assert.ok(q.x - q.l / 2 > -20 && q.x + q.l / 2 < 410); assert.ok(q.a >= 0 && q.a <= 0.8); }
    for (const q of light.halos(F({ t }))) assert.ok(q.a >= 0 && q.a <= 0.2 && q.r > light.sun(F()).r); }
  // a halo ring widens as it fades; the rays move slowly; the glints come and go
  const h0 = light.halos(F({ t: 30 })), h1 = light.halos(F({ t: 31 })); h0.forEach((q, i) => { if (h1[i].r > q.r) assert.ok(h1[i].r - q.r < 0.2 * q.r); });
  const r0 = light.rays(F({ t: 30 })), r1 = light.rays(F({ t: 30 + 1 / 30 }));
  assert.ok(r0.filter((r, i) => Math.abs(r.th - r1[i].th) < 0.002 && Math.abs(r.a - r1[i].a) < 0.02).length >= 55);
  const g0 = light.glints(F({ t: 30 })), g5 = light.glints(F({ t: 35 })); assert.ok(g0.filter((q, i) => q.x !== g5[i].x).length > 200); });

test('wind: 240 streaks of 16 segments along one field; each fades along its length and over its life; half speed is half time', () => {
  const ss = wind.streaks(F()); assert.equal(ss.length, 240); assert.ok(ss.every(s => s.p.length === 17 && s.a.length === 16));
  assert.ok(wind.STREAKS * wind.STEPS + 7 <= 4000);
  assert.deepEqual(wind.streaks(F({ t: 40, speed: 0.5 })), wind.streaks(F({ t: 20, speed: 1 })));
  for (const t of [3, 50, 333]) for (const s of wind.streaks(F({ t, size: 1 }))) {
    assert.ok(s.a.every(a => a >= 0 && a <= 0.75));
    // brightest in the middle, faint at both ends
    assert.ok(s.a[0] <= s.a[8] && s.a[15] <= s.a[8] && s.a[0] < 0.2 * s.a[8] + 1e-9);
    // each step follows the field: a segment's direction is the field's at its start (the same step length throughout)
    for (let j = 0; j < 15; j++) { const d0 = Math.hypot(s.p[j + 1][0] - s.p[j][0], s.p[j + 1][1] - s.p[j][1]); assert.ok(d0 > 0 && d0 < 0.02 * 844); } }
  // a streak fades out before its next birth; the streaks spread over the whole screen
  let low = 0; for (let t = 0; t < 30; t += 0.2) if (wind.streak(F({ t }), 9).a[8] < 0.01) low++; assert.ok(low > 0);
  const mid = ss.map(s => s.p[8]); for (const [lo, hi] of [[0, 0.25], [0.75, 1]]) {
    assert.ok(mid.some(([, y]) => y > lo * 844 && y < hi * 844)); assert.ok(mid.some(([x]) => x > lo * 390 && x < hi * 390)); }
  // a frame later nothing jumps: each streak's middle moves under 1 % of the height, or it is reborn while unseen
  for (const t0 of [12, 47.3, 205]) { const a = wind.streaks(F({ t: t0 })), b = wind.streaks(F({ t: t0 + 1 / 30 }));
    a.forEach((s, i) => assert.ok(Math.hypot(s.p[8][0] - b[i].p[8][0], s.p[8][1] - b[i].p[8][1]) < 0.01 * 844 || (s.a[8] < 0.002 && b[i].a[8] < 0.002))); }
  // "size" brightens
  const br = f => wind.streaks(f).reduce((x, s) => x + s.a[8], 0); assert.ok(br(F({ size: 1 })) > br(F({ size: 0 }))); });

test('ink: five lines; each draws itself for 60 % of its life, rests, fades; a new one is born as an old one ends', () => {
  assert.equal(ink.strokes(F()).length, 5);
  const born = new Set(); for (let t = 0; t < 300; t += 0.5) for (const s of ink.strokes(F({ t }))) born.add(s.i + ':' + s.g);
  assert.ok(born.size > 5 + 20);
  for (let i = 0; i < 5; i++) for (let t = 0; t < 200; t += 0.7) {
    const s = ink.stroke(F({ t }), i), n = ink.segments(F({ t }), i).length;
    if (s.u < ink.DRAW) { assert.equal(s.a, 1); assert.ok(n <= ink.POINTS); if (s.u > 0.05) assert.ok(s.drawn < 1 && s.drawn > 0); }
    else if (s.u < ink.REST) { assert.equal(s.a, 1); assert.equal(n, ink.POINTS); }
    else { assert.ok(s.a < 1 && s.a >= 0); assert.equal(n, s.a > 0 ? ink.POINTS : 0); } }
  // a line near the end of its life is almost gone, and its slot's next line starts from nothing
  for (let t = 0; t < 400; t += 0.1) { const s = ink.stroke(F({ t }), 2); if (s.u > 0.995) { assert.ok(s.a < 1e-3); break; } }
  for (let t = 0.05; t < 400; t += 0.05) { const a = ink.stroke(F({ t: t - 0.05 }), 2), b = ink.stroke(F({ t }), 2);
    if (b.g !== a.g) { assert.ok(b.drawn < 0.01); assert.ok(ink.segments(F({ t }), 2).length <= 2); break; } }
  assert.deepEqual(ink.segments(F({ t: 40, speed: 0.5 }), 1), ink.segments(F({ t: 20, speed: 1 }), 1));
  // width follows speed: wider where the path's step is longer
  const t0 = (() => { for (let t = 0; ; t += 0.5) { const s = ink.stroke(F({ t }), 0); if (s.u > ink.DRAW && s.u < ink.REST) return t; } })();
  const sg = ink.segments(F({ t: t0 }), 0), len = x => Math.hypot(x.q[0] - x.p[0], x.q[1] - x.p[1]);
  const byLen = [...sg].sort((x, y) => len(x) - len(y)); assert.ok(byLen[byLen.length - 1].w > byLen[0].w * 1.5);
  for (let j = 1; j < sg.length; j++) if (len(sg[j]) > len(sg[j - 1]) * 1.05) assert.ok(sg[j].w >= sg[j - 1].w);
  // a frame later the drawn part has not moved
  for (let i = 0; i < 5; i++) { const a = ink.segments(F({ t: 77 }), i), b = ink.segments(F({ t: 77 + 1 / 30 }), i);
    for (let j = 0; j < Math.min(a.length, b.length) - 1; j++) { assert.deepEqual(a[j].p, b[j].p); assert.deepEqual(a[j].q, b[j].q); } }
  // the heads glow at the lines' ends while they draw; all paths on screen; "size" widens and brightens
  for (const tp of ink.tips(F({ t: 77 }))) { const sg2 = ink.segments(F({ t: 77 }), tp.c), e = sg2[sg2.length - 1].q; assert.ok(Math.hypot(tp.x - e[0], tp.y - e[1]) < 1e-6); }
  assert.ok([0, 30, 60, 90, 120].some(t => ink.tips(F({ t })).length > 0));
  assert.notDeepEqual(ink.point(F(), 3, 0, 0.5), ink.point(F(), 3, 1, 0.5));
  for (let i = 0; i < 5; i++) for (let g = 0; g < 10; g++) for (let s = 0; s <= 1; s += 0.01) { const [x, y] = ink.point(F(), i, g, s); assert.ok(x > 0.05 * 390 && x < 0.95 * 390 && y > 0.05 * 844 && y < 0.95 * 844); }
  const lo = ink.segments(F({ t: t0, size: 0 }), 0), hi = ink.segments(F({ t: t0, size: 1 }), 0);
  assert.ok(hi[50].w > lo[50].w && hi[50].a > lo[50].a); });

test('drift: about 150 stars and five curtains, each born, living and fading; they sway very slowly and dim; half speed is half time', () => {
  assert.equal(drift.stars(F()).length, 150); assert.equal(drift.curtains(F()).length, 5);
  assert.deepEqual(drift.stars(F({ t: 40, speed: 0.5 })).map(s => [s.x, s.y]), drift.stars(F({ t: 20, speed: 1 })).map(s => [s.x, s.y]));
  assert.deepEqual(drift.curtains(F({ t: 40, speed: 0.5 })).map(c => c.low), drift.curtains(F({ t: 20, speed: 1 })).map(c => c.low));
  // very slow: a frame later no edge point moves more than 0.1 % of the height
  const a = drift.curtains(F({ t: 50 })), b = drift.curtains(F({ t: 50 + 1 / 30 }));
  a.forEach((c, k) => c.low.forEach((p, j) => { assert.ok(Math.abs(b[k].low[j][1] - p[1]) < 0.001 * 844); assert.ok(Math.abs(b[k].top[j][1] - c.top[j][1]) < 0.001 * 844); }));
  // each star and curtain fades out before it is born again
  let sl = 0, cl = 0; for (let t = 0; t < 300; t += 0.5) { if (drift.stars(F({ t }))[4].a < 0.01) sl++; if (drift.curtain(F({ t }), 1).a < 0.005) cl++; } assert.ok(sl > 0 && cl > 0);
  for (let t = 0; t < 600; t += 13) { for (const s of drift.stars(F({ t }))) assert.ok(s.x > 0 && s.x < 390 && s.y > 0 && s.y < 844 && s.a >= 0 && s.a <= 0.75);
    for (const c of drift.curtains(F({ t }))) { assert.ok(c.a >= 0 && c.a <= 0.34); c.low.forEach((p, j) => { assert.ok(p[1] > 0.3 * 844 && p[1] < 0.8 * 844); assert.ok(c.top[j][1] <= p[1] && c.top[j][1] > 0); }); } }
  // dims with the breath and over ten minutes
  const sum = f => drift.curtains(f).reduce((x, c) => x + c.a, 0) + drift.stars(f).reduce((x, s) => x + s.a, 0);
  assert.ok(sum(F({ size: 1 })) > sum(F({ size: 0 })));
  assert.equal(drift.dim(0), 1); assert.ok(Math.abs(drift.dim(drift.SETTLE) - drift.DIM) < 1e-9); assert.ok(Math.abs(drift.dim(drift.SETTLE * 3) - drift.DIM) < 1e-9);
  assert.ok(drift.dim(300) < drift.dim(200)); });

test('SPEC §11.5: with a four-colour palette every scene draws whole colours, and the fourth colour is used', () => {
  const four = ['#6a2c91', '#e8457a', '#ff9a4a', '#ffd27a'].map(rgb), notes = [0, 1, 2, 3, 4, 5, 6, 7].map(n => ({ n, t: 18 + n * 0.2, v: 0.8 }));
  for (const mod of [bokeh, tide, rings, light, wind, ink, drift])
    assert.ok(!/NaN|undefined|null/.test(JSON.stringify(draw(mod, F({ c: four, notes })))), 'whole colours');
  assert.ok(wind.streaks(F({ c: four })).some(p => p.c % 4 === 3));
  assert.ok(rings.rings(F({ c: four, notes })).some(r => r.c === 3));
  assert.ok(drift.curtains(F({ c: four })).some(d => d.c % 4 === 3)); });
