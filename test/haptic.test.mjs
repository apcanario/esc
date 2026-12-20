import test from 'node:test'; import assert from 'node:assert/strict';
import { PATTERNS, pattern, noteMs, buzz, setLevel } from '../engine/haptic.js';

test('table is SPEC §8', () => assert.deepEqual(PATTERNS, { tap: 10, on: 12, off: 8, play: 20, pause: [10, 40, 10], state: 15,
  step: 5, ding: 22, phase: 15, open: 12, close: 8 }));
test('pad note is 8 to 18 ms by velocity', () => { assert.equal(noteMs(0), 8); assert.equal(noteMs(1), 18); assert.equal(noteMs(0.5), 13);
  assert.equal(noteMs(-1), 8); assert.equal(noteMs(2), 18); assert.equal(pattern('note', 'full', 0.8), 16); });
test('light halves the lengths, keeps the gaps', () => { assert.equal(pattern('play', 'light'), 10); assert.equal(pattern('step', 'light'), 3);
  assert.deepEqual(pattern('pause', 'light'), [5, 40, 5]); assert.equal(pattern('note', 'light', 1), 9); });
test('off and unknown give nothing', () => { assert.equal(pattern('play', 'off'), null); assert.equal(pattern('nothing'), null); });
test('buzz without navigator.vibrate does nothing and does not throw', () => { setLevel('full'); assert.doesNotThrow(() => buzz('play'));
  assert.doesNotThrow(() => buzz('note', 0.5)); setLevel('bogus'); assert.doesNotThrow(() => buzz('tap')); });
test('buzz passes the pattern to navigator.vibrate', () => { const got = [], had = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { vibrate: p => got.push(p) }, configurable: true });
  try { setLevel('full'); buzz('pause'); setLevel('light'); buzz('ding'); setLevel('off'); buzz('tap'); }
  finally { setLevel('full'); if (had) Object.defineProperty(globalThis, 'navigator', had); else delete globalThis.navigator; }
  assert.deepEqual(got, [[10, 40, 10], 11]); });
