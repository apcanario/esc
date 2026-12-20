import test from 'node:test'; import assert from 'node:assert/strict';
import { KEY, DEFAULTS, CHOICES, clean, load, save } from '../engine/store.js';

const mem = () => { const m = new Map(); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };
test('defaults: sound, Settle, 3 min, vibration and words on, haptics full, end off, colour follows mood, scene follows mood, motion normal, auto-hide on', () =>
  assert.deepEqual(DEFAULTS, { start: 'sound', breath: 'settle', len: 3, vibrate: true, words: true, haptics: 'full', end: 0, colour: 'mood',
    scene: 'mood', motion: 'normal', autohide: true }));
test('choices are SPEC §5 and §8', () => { assert.deepEqual(CHOICES.end, [0, 10, 20, 30, 60]); assert.deepEqual(CHOICES.haptics, ['off', 'light', 'full']);
  assert.deepEqual(CHOICES.start, ['sound', 'breathe', 'see']); assert.deepEqual(CHOICES.len, [1, 3, 5, 10, 0]); });
test('every default is one of its choices', () => { for (const k of Object.keys(DEFAULTS)) assert.ok(CHOICES[k].includes(DEFAULTS[k]), k); });
test('clean keeps allowed values, drops unknown keys and bad values', () => {
  assert.deepEqual(clean({ end: 20, haptics: 'light', words: false, junk: 1 }), { ...DEFAULTS, end: 20, haptics: 'light', words: false });
  assert.deepEqual(clean({ end: 15, haptics: 'loud', len: '3', vibrate: 'yes', breath: 'deep' }), DEFAULTS);
  assert.deepEqual(clean(null), DEFAULTS); assert.deepEqual(clean('x'), DEFAULTS); });
test('save then load round-trips under one key', () => { const s = mem(), v = { ...DEFAULTS, start: 'breathe', breath: '478', len: 0, end: 60 };
  assert.equal(save(v, s), true); assert.deepEqual([...s.m.keys()], [KEY]); assert.deepEqual(load(s), v); });
test('broken or missing storage gives the defaults and never throws', () => {
  const bad = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('full'); } };
  assert.deepEqual(load(bad), DEFAULTS); assert.equal(save(DEFAULTS, bad), false);
  const s = mem(); s.setItem(KEY, '{not json'); assert.deepEqual(load(s), DEFAULTS);
  assert.deepEqual(load(mem()), DEFAULTS); });
