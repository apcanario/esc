import test from 'node:test'; import assert from 'node:assert/strict';
import { KEY, DEFAULTS, CHOICES, clean, load, save } from '../engine/store.js';

const mem = () => { const m = new Map(); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };
test('defaults: sound, haptics full, end off, colour follows mood, scene follows mood, motion normal, auto-hide on, background 70', () =>
  assert.deepEqual(DEFAULTS, { start: 'sound', haptics: 'full', end: 0, colour: 'mood',
    scene: 'mood', motion: 'normal', autohide: true, bg: 70 }));
test('SPEC §14: the background level is a whole number from 0 to 100; anything else reads as 70', () => {
  for (const v of [0, 1, 70, 100]) assert.equal(clean({ bg: v }).bg, v);
  for (const v of [-1, 101, 55.5, '60', null]) assert.equal(clean({ bg: v }).bg, 70); });
test('choices are SPEC §5 and §8', () => { assert.deepEqual(CHOICES.end, [0, 10, 20, 30, 60]); assert.deepEqual(CHOICES.haptics, ['off', 'light', 'full']);
  assert.deepEqual(CHOICES.start, ['sound', 'breathe', 'see']); });
test('SPEC §11.3: the breath keys are gone, and saved values of them are ignored', () => {
  for (const k of ['breath', 'len', 'vibrate', 'words']) { assert.ok(!(k in DEFAULTS), k); assert.ok(!(k in CHOICES), k); }
  const s = mem(); s.setItem(KEY, JSON.stringify({ breath: '478', len: 0, vibrate: false, words: false, end: 20 }));
  assert.deepEqual(load(s), { ...DEFAULTS, end: 20 }); });
test('every default is one of its choices', () => { for (const k of Object.keys(DEFAULTS)) assert.ok(CHOICES[k].includes(DEFAULTS[k]), k); });
test('clean keeps allowed values, drops unknown keys and bad values', () => {
  assert.deepEqual(clean({ end: 20, haptics: 'light', motion: 'low', junk: 1 }), { ...DEFAULTS, end: 20, haptics: 'light', motion: 'low' });
  assert.deepEqual(clean({ end: 15, haptics: 'loud', start: 'deep', autohide: 'yes' }), DEFAULTS);
  assert.deepEqual(clean(null), DEFAULTS); assert.deepEqual(clean('x'), DEFAULTS); });
test('save then load round-trips under one key', () => { const s = mem(), v = { ...DEFAULTS, start: 'breathe', end: 60 };
  assert.equal(save(v, s), true); assert.deepEqual([...s.m.keys()], [KEY]); assert.deepEqual(load(s), v); });
test('broken or missing storage gives the defaults and never throws', () => {
  const bad = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('full'); } };
  assert.deepEqual(load(bad), DEFAULTS); assert.equal(save(DEFAULTS, bad), false);
  const s = mem(); s.setItem(KEY, '{not json'); assert.deepEqual(load(s), DEFAULTS);
  assert.deepEqual(load(mem()), DEFAULTS); });

test('a saved scene "ripples" (before SPEC §11.6) reads as "rings"', async () => {
  const { clean } = await import('../engine/store.js');
  assert.equal(clean({ scene: 'ripples' }).scene, 'rings'); assert.equal(clean({ scene: 'rings' }).scene, 'rings');
  assert.equal(clean({ scene: 'constructor' }).scene, 'mood'); });
test('a saved scene "dunes" (before SPEC §11.6) reads as "wind"', async () => {
  const { clean } = await import('../engine/store.js');
  assert.equal(clean({ scene: 'dunes' }).scene, 'wind'); assert.equal(clean({ scene: 'wind' }).scene, 'wind'); });
