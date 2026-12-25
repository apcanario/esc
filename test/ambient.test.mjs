// engine/ambient.js with an audio context that writes down what it is asked. How the fade sounds is measured by docs/archive/2026-12-25-esc-7-answers/fade.mjs.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Ambient, LAYERS } from '../engine/ambient.js';

function context() {
  const nodes = [], param = v => ({ value: v, calls: [], ...Object.fromEntries(['setValueAtTime', 'linearRampToValueAtTime', 'setTargetAtTime', 'setValueCurveAtTime', 'cancelScheduledValues'].map(k => [k, function (...a) { this.calls.push([k, ...a]); }])) });
  const node = kind => () => { const n = { kind, to: [], gain: param(1), frequency: param(0), Q: param(0), pan: param(0), connect(x) { n.to.push(x); return x; }, disconnect() { n.to = []; }, start() { n.started = true; }, stop(t) { n.stopped = t; } }; nodes.push(n); return n; };
  const buffer = (ch, length, sampleRate) => { const d = Array.from({ length: ch }, () => new Float32Array(length).fill(0.5)); return { length, sampleRate, numberOfChannels: ch, duration: length / sampleRate, getChannelData: i => d[i] }; };
  return { nodes, currentTime: 5, sampleRate: 100, createBuffer: buffer, decodeAudioData: async () => ({ ...buffer(2, 1000, 100), recording: true }), ...Object.fromEntries(['Gain', 'BiquadFilter', 'Oscillator', 'BufferSource', 'StereoPanner'].map(k => [`create${k}`, node(k)])) };
}
const FILES = Object.fromEntries(LAYERS.slice(0, 5).map(n => [n, `${n}.mp3`]));
async function app(work, net = async () => {}) { const real = globalThis.fetch, asked = [], ctx = context(), a = new Ambient(ctx, {});
  globalThis.fetch = /** @type {any} */ (async url => { asked.push(url.replace('audio/', '')); await net(url); return { ok: true, json: async () => FILES, arrayBuffer: async () => new ArrayBuffer(8) }; });
  try { await work(a, ctx, asked); } finally { a.stop(); globalThis.fetch = real; } }
const playing = ctx => ctx.nodes.filter(n => n.started && n.stopped === undefined), recordings = ctx => playing(ctx).filter(n => n.buffer?.recording), curves = ctx => ctx.nodes.flatMap(n => n.gain.calls.filter(c => c[0] === 'setValueCurveAtTime'));

test('the drawn rain and waves play at once; the recordings fade in with one power, and the drawn ones stop after it', () => app(async (a, ctx) => {
  a.set(['waves', 'rain']); const drawn = playing(ctx); assert.equal(drawn.length, 5); assert.equal(recordings(ctx).length, 0);
  await a.load(['waves', 'rain']); assert.equal(recordings(ctx).length, 2); assert.equal(curves(ctx).length, 4);
  const [comes, less] = curves(ctx), [, up, t, sec] = comes; assert.deepEqual([less[2], less[3]], [t, sec]); assert.ok(sec >= 5);
  up.forEach((v, i) => assert.ok(Math.abs(v ** 2 + (1 + less[1][i]) ** 2 - 1) < 1e-5)); assert.equal(up[0], 0); assert.equal(less[1][0], 0); assert.ok(Math.abs(less[1].at(-1) + 1) < 1e-6);
  for (const n of drawn) assert.ok(n.stopped >= t + sec);
  assert.equal(a.swell.length, 2); drawn.forEach(n => n.onended?.()); assert.equal(a.swell.length, 0); }));
test('a change of the layers in the middle does not touch the fade', () => app(async (a, ctx) => {
  a.set(['waves', 'rain']); await a.load(['waves', 'rain']); const was = JSON.stringify(curves(ctx)), n = ctx.nodes.length;
  a.set(['waves']); a.set([]); a.set(['waves', 'rain']); assert.equal(JSON.stringify(curves(ctx)), was); assert.equal(ctx.nodes.length, n); assert.equal(a.gain.rain.gain.calls.length, 4); }));
test('a recording that is there first plays at once, with no fade over', () => app(async (a, ctx) => { await a.load(['rain']); a.set(['rain']); assert.equal(playing(ctx).length, 1); assert.equal(recordings(ctx).length, 1); assert.equal(curves(ctx).length, 0); }));
test('with no net the drawn sounds stay, and the next call asks again', async () => { let off = true;
  await app(async (a, ctx, asked) => { a.set(['waves', 'rain']); await a.load(['waves', 'rain']); assert.equal(playing(ctx).length, 5); assert.equal(curves(ctx).length, 0);
    off = false; await a.load(['waves', 'rain']); assert.equal(recordings(ctx).length, 2); const n = asked.length; await a.load(['waves', 'rain']); assert.equal(asked.filter(x => x !== 'files.json').length, 2); assert.ok(asked.length <= n + 1); }, async () => { if (off) throw new TypeError('no net'); }); });
test('a file that is broken is not asked for again, and the others come', () => app(async (a, ctx, asked) => { const good = ctx.decodeAudioData; let n = 0; ctx.decodeAudioData = async () => { if (!n++) throw new Error('not a sound'); return good(); };
  a.set(['waves', 'rain']); await a.load(['waves', 'rain']); await a.load(['waves', 'rain']); assert.equal(recordings(ctx).length, 1); assert.equal(asked.filter(x => x !== 'files.json').length, 2); }));
test('only the layers that are named are loaded, each one time', () => app(async (a, ctx, asked) => {
  assert.deepEqual(await a.load(['waves', 'rain']), ['waves', 'rain']); assert.deepEqual(asked, ['files.json', 'waves.mp3', 'rain.mp3']);
  await Promise.all([a.load(), a.load()]); assert.deepEqual(asked.filter(x => x !== 'files.json').sort(), Object.values(FILES).sort()); }));
