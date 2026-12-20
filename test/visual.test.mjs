import test from 'node:test'; import assert from 'node:assert/strict';
import { SCENES, FALLBACK, sceneFor, NOTES, FPS } from '../engine/visual.js';
import * as bokeh from '../engine/scenes/bokeh.js';
import * as tide from '../engine/scenes/tide.js';
import * as ripples from '../engine/scenes/ripples.js';
import * as light from '../engine/scenes/light.js';
import * as dunes from '../engine/scenes/dunes.js';
import * as ink from '../engine/scenes/ink.js';
import * as drift from '../engine/scenes/drift.js';
import { hash, rgb } from '../engine/scenes/common.js';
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
  assert.deepEqual(Object.values(MOODS).map(m => m.scene), ['tide', 'ripples', 'light', 'dunes', 'ink', 'drift']));
test('scene setting: follow mood or one of the six scenes; an unknown id falls back to Tide', () => {
  assert.deepEqual(CHOICES.scene, ['mood', ...Object.keys(SCENES)]);
  assert.equal(sceneFor('mood', 'ripples'), 'ripples'); assert.equal(sceneFor('mood', 'light'), 'light'); assert.equal(sceneFor('mood', 'dunes'), 'dunes'); assert.equal(sceneFor('mood', 'ink'), 'ink'); assert.equal(sceneFor('mood', 'drift'), 'drift');
  assert.deepEqual(Object.values(MOODS).map(m => sceneFor('mood', m.scene)), ['tide', 'ripples', 'light', 'dunes', 'ink', 'drift']);
  assert.equal(sceneFor('ripples', 'tide'), 'ripples'); assert.equal(sceneFor('nope', 'ripples'), FALLBACK); assert.equal(FALLBACK, 'tide'); });
test('every layer draws with no blur, no shadow, no Math.random, and the same frame draws the same', () => {
  const notes = [{ n: 3, t: 18, v: 0.8 }, { n: -1, t: 19.5, v: 1 }, { n: -2, t: 19.9, v: 0.5 }];
  for (const mod of [bokeh, tide, ripples, light, dunes, ink, drift]) {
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

test('tide: the lines rise with "size"; the low setting halves the speed', () => {
  const mean = f => { let s = 0, n = 0; for (const p of tide.lines(f)) for (const [, y] of p) { s += y; n++; } return s / n; };
  assert.equal(tide.lines(F()).length, tide.LINES);
  assert.ok(mean(F({ size: 0 })) - mean(F({ size: 1 })) > 0.08 * 844);
  assert.deepEqual(tide.lines(F({ t: 40, speed: 0.5 })), tide.lines(F({ t: 20, speed: 1 })));
  for (const p of tide.lines(F({ size: 1 }))) for (const [, y] of p) assert.ok(y > 0 && y < 844); });

test('ripples: a note is two rings that spread and fade over 6 s; none before it starts', () => {
  const n = { n: 5, t: 10, v: 1 }, r = t => ripples.rings(F({ t, notes: [n] }));
  assert.equal(r(9.9).length, 0); assert.equal(r(10.2).length, 1); assert.equal(r(11).length, 2);
  assert.ok(r(13)[0].r > r(11)[0].r); assert.ok(r(13)[0].a < r(11)[0].a);
  assert.equal(r(10.01 + ripples.LIFE + ripples.ECHO).length, 0);
  assert.deepEqual([r(11)[0].x, r(11)[0].y], [r(13)[0].x, r(13)[0].y]);
  const half = ripples.rings(F({ t: 12, speed: 0.5, notes: [n] }))[0].r, full = r(12)[0].r, m = 390;
  assert.ok(Math.abs((half - 0.01 * m) * 2 - (full - 0.01 * m)) < 1e-9);
  for (const x of ripples.rings(F({ t: 12, notes: [n, { n: -1, t: 11, v: 1 }, { n: -2, t: 11.5, v: 1 }] }))) {
    assert.ok(x.x > 0 && x.x < 390 && x.y > 0 && x.y < 844); assert.ok(x.a > 0 && x.a <= 0.5); } });
test('ripples: the water brightens with "size"', () => {
  assert.ok(ripples.surface(F({ size: 1 }))[0].a > ripples.surface(F({ size: 0 }))[0].a); });

test('light: the sun swells with "size"; the bands turn colour slowly; the low setting halves the speed', () => {
  const a = light.sun(F({ size: 0 })), b = light.sun(F({ size: 1 }));
  assert.ok(b.r > a.r * 1.4 && b.a > a.a); assert.equal(light.bands(F()).length, light.BANDS);
  assert.deepEqual(light.bands(F({ t: 40, speed: 0.5 })), light.bands(F({ t: 20, speed: 1 })));
  const c0 = light.bands(F({ t: 30 })), c1 = light.bands(F({ t: 30 + 1 / 30 }));
  for (let i = 0; i < c0.length; i++) { assert.ok(c0[i].c.every((v, k) => Math.abs(v - c1[i].c[k]) < 0.5));
    assert.ok(c0[i].pts.every((p, j) => Math.abs(p[1] - c1[i].pts[j][1]) < 0.5)); }
  assert.notDeepEqual(light.bands(F({ t: 0 }))[0].c, light.bands(F({ t: 25 }))[0].c);
  for (const b of light.bands(F({ size: 1, t: 77 }))) for (const [, y] of b.pts) assert.ok(y > 0 && y + b.th < 844); });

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
  for (const mod of [bokeh, tide, ripples, light, dunes, ink, drift])
    assert.ok(!/NaN|undefined|null/.test(JSON.stringify(draw(mod, F({ c: four, notes })))), 'whole colours');
  assert.ok(dunes.particles(F({ c: four })).some(p => p.c === 3));
  assert.ok(ripples.rings(F({ c: four, notes })).some(r => r.c === 3));
  assert.ok(drift.fields(F({ c: four })).some(d => d.c === four[3])); });
