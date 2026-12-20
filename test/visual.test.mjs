import test from 'node:test'; import assert from 'node:assert/strict';
import { SCENES, FALLBACK, sceneFor, NOTES, FPS } from '../engine/visual.js';
import * as bokeh from '../engine/scenes/bokeh.js';
import * as tide from '../engine/scenes/tide.js';
import * as rings from '../engine/scenes/rings.js';
import * as light from '../engine/scenes/light.js';
import * as dunes from '../engine/scenes/dunes.js';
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
test('each mood names its scene of SPEC §7', () =>
  assert.deepEqual(Object.values(MOODS).map(m => m.scene), ['tide', 'rings', 'light', 'dunes', 'ink', 'drift']));
test('scene setting: follow mood or one of the six scenes; an unknown id falls back to Tide', () => {
  assert.deepEqual(CHOICES.scene, ['mood', ...Object.keys(SCENES)]);
  assert.equal(sceneFor('mood', 'rings'), 'rings'); assert.equal(sceneFor('mood', 'light'), 'light'); assert.equal(sceneFor('mood', 'dunes'), 'dunes'); assert.equal(sceneFor('mood', 'ink'), 'ink'); assert.equal(sceneFor('mood', 'drift'), 'drift');
  assert.deepEqual(Object.values(MOODS).map(m => sceneFor('mood', m.scene)), ['tide', 'rings', 'light', 'dunes', 'ink', 'drift']);
  assert.equal(sceneFor('rings', 'tide'), 'rings'); assert.equal(sceneFor('nope', 'rings'), FALLBACK); assert.equal(sceneFor('ripples', 'rings'), FALLBACK); assert.equal(FALLBACK, 'tide'); });
test('every layer draws with no blur, no shadow, no Math.random, and the same frame draws the same', () => {
  const notes = [{ n: 3, t: 18, v: 0.8 }, { n: -1, t: 19.5, v: 1 }, { n: -2, t: 19.9, v: 0.5 }];
  for (const mod of [bokeh, tide, rings, light, dunes, ink, drift]) {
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
  for (const mod of [tide, rings, light, dunes, ink, drift]) for (const t of [3, 50, 100.1, 401]) {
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

test('dunes: particles drift slowly left to right, fade at the edges, lift with "size"; half speed is half time', () => {
  const p = dunes.particles(F()); assert.ok(p.length > dunes.COUNT * 0.9 && p.length <= dunes.COUNT);
  assert.deepEqual(dunes.particles(F({ t: 40, speed: 0.5 })), dunes.particles(F({ t: 20, speed: 1 })));
  for (const t of [3, 50, 333]) for (const q of dunes.particles(F({ t, size: 1 }))) {
    assert.ok(q.a >= 0 && q.a <= 0.42); assert.ok(q.pts[0][0] >= q.pts[1][0] && q.pts[1][0] >= q.pts[2][0]);
    for (const [x, y] of q.pts) { assert.ok(x > -390 * dunes.EDGE - 1 && x < 390 * (1 + dunes.EDGE) + 1); assert.ok(y > 0 && y < 844); }
    if (q.pts[0][0] < 0 || q.pts[0][0] > 390) assert.ok(q.a < 0.42 * 0.6); }
  // a frame later each particle has moved under 1 % of the width (slow), and none jumps
  const a = dunes.particles(F({ t: 12 })), b = dunes.particles(F({ t: 12 + 1 / 30 }));
  const near = a.filter(q => b.some(r => Math.hypot(r.pts[0][0] - q.pts[0][0], r.pts[0][1] - q.pts[0][1]) < 0.01 * 390));
  assert.ok(near.length >= a.length - 2);
  const mean = f => { const ps = dunes.particles(f); return ps.reduce((s, q) => s + q.pts[0][1], 0) / ps.length; };
  assert.ok(mean(F({ size: 0 })) - mean(F({ size: 1 })) > 0.02 * 844);
  assert.equal(dunes.ridges(F()).length, 3); });

test('ink: one line draws itself over a stroke, holds, fades; the next starts from nothing; half speed is half time', () => {
  const P = ink.PERIOD, seg = t => ink.segments(F({ t }));
  assert.equal(seg(0).length, 0); assert.equal(seg(P * 5).length, 0);
  assert.ok(seg(P * 5 + 5).length > 0 && seg(P * 5 + 5).length < seg(P * 5 + 20).length);
  assert.equal(seg(P * 5 + P * ink.DRAW).length, ink.POINTS); assert.equal(ink.stroke(F({ t: P * 5 + 10 })).a, 1);
  assert.ok(ink.stroke(F({ t: P * 6 - 3 })).a < 0.2); assert.ok(ink.stroke(F({ t: P * 6 - 0.01 })).a < 1e-4);
  assert.deepEqual(ink.segments(F({ t: 40, speed: 0.5 })), ink.segments(F({ t: 20, speed: 1 })));
  // a frame later the line has grown by under 1.5 % of the width, and the drawn part has not moved
  const a = seg(P * 5 + 12), b = seg(P * 5 + 12 + 1 / 30), end = s => s[s.length - 1].q;
  assert.ok(Math.hypot(end(b)[0] - end(a)[0], end(b)[1] - end(a)[1]) < 0.015 * 390);
  for (let i = 0; i < a.length - 1; i++) assert.deepEqual(a[i], b[i]);
  // the tip sits at the line's end; strokes differ; all on screen; "size" widens and brightens
  const tp = ink.tip(F({ t: P * 5 + 12 })); assert.ok(Math.hypot(tp.x - end(a)[0], tp.y - end(a)[1]) < 1e-6);
  assert.notDeepEqual(ink.point(F(), 3, 0.5), ink.point(F(), 4, 0.5));
  for (let k = 0; k < 40; k++) for (let s = 0; s <= 1; s += 0.01) { const [x, y] = ink.point(F(), k, s); assert.ok(x > 0.05 * 390 && x < 0.95 * 390 && y > 0.1 * 844 && y < 0.85 * 844); }
  const lo = ink.segments(F({ t: P * 5 + 30, size: 0 })), hi = ink.segments(F({ t: P * 5 + 30, size: 1 }));
  assert.ok(hi[50].w > lo[50].w && hi[50].a > lo[50].a); });

test('drift: four dark fields move very slowly; they dim with the breath and over ten minutes; half speed is half time', () => {
  assert.equal(drift.fields(F()).length, 4);
  assert.deepEqual(drift.fields(F({ t: 40, speed: 0.5 })).map(d => [d.x, d.y]), drift.fields(F({ t: 20, speed: 1 })).map(d => [d.x, d.y]));
  const a = drift.fields(F({ t: 50 })), b = drift.fields(F({ t: 50 + 1 / 30 }));
  a.forEach((d, i) => assert.ok(Math.hypot(b[i].x - d.x, b[i].y - d.y) < 0.001 * 390));
  assert.ok(drift.fields(F({ size: 1 }))[0].a > drift.fields(F({ size: 0 }))[0].a);
  assert.equal(drift.dim(0), 1); assert.ok(Math.abs(drift.dim(drift.SETTLE) - drift.DIM) < 1e-9); assert.ok(Math.abs(drift.dim(drift.SETTLE * 3) - drift.DIM) < 1e-9);
  assert.ok(drift.dim(300) < drift.dim(200)); assert.ok(drift.fields(F({ t: 900 }))[0].a < drift.fields(F({ t: 10 }))[0].a * 0.5);
  for (let t = 0; t < 400; t += 7) for (const d of drift.fields(F({ t }))) assert.ok(d.x > 0 && d.x < 390 && d.y > 0 && d.y < 844); });

test('SPEC §11.5: with a four-colour palette every scene draws whole colours, and the fourth colour is used', () => {
  const four = ['#6a2c91', '#e8457a', '#ff9a4a', '#ffd27a'].map(rgb), notes = [0, 1, 2, 3, 4, 5, 6, 7].map(n => ({ n, t: 18 + n * 0.2, v: 0.8 }));
  for (const mod of [bokeh, tide, rings, light, dunes, ink, drift])
    assert.ok(!/NaN|undefined|null/.test(JSON.stringify(draw(mod, F({ c: four, notes })))), 'whole colours');
  assert.ok(dunes.particles(F({ c: four })).some(p => p.c === 3));
  assert.ok(rings.rings(F({ c: four, notes })).some(r => r.c === 3));
  assert.ok(drift.fields(F({ c: four })).some(d => d.c === four[3])); });
