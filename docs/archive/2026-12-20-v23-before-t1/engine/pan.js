// Handpan voice: modal synthesis. One note = fundamental + octave + fifth above the octave
// (the three partials that a handpan tone field is tuned to), plus a short hand noise.
// Scales: ding (low centre note) + 8 tone fields, as MIDI numbers. Sources: docs/scales.md.
export const SCALES = {
  'D Kurd':      { ding: 50, notes: [57, 58, 60, 62, 64, 65, 67, 69], kind: 'natural minor' },
  'D Celtic':    { ding: 50, notes: [57, 60, 62, 64, 65, 67, 69, 72], kind: 'minor, six notes' },
  'D SaBye':     { ding: 50, notes: [55, 57, 59, 61, 62, 64, 66, 69], kind: 'major' },
  'D Hijaz':     { ding: 50, notes: [57, 60, 62, 63, 66, 67, 69, 72], kind: 'Middle Eastern' },
  'D Akebono':   { ding: 50, notes: [57, 58, 62, 64, 65, 69, 70, 74], kind: 'Japanese, five notes' },
  'F Low Pygmy': { ding: 53, notes: [55, 56, 60, 63, 65, 67, 68, 72], kind: 'five notes' },
};
export const hz = m => 440 * 2 ** ((m - 69) / 12);
export const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

const noiseCache = new WeakMap();
export function noise(ctx, kind = 'white', sec = 6) {
  let c = noiseCache.get(ctx); if (!c) noiseCache.set(ctx, c = {});
  if (c[kind]) return c[kind];
  const n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let last = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    if (kind === 'brown') { // close the loop without a step
      const f = Math.floor(0.05 * ctx.sampleRate);
      for (let i = 0; i < f; i++) { const k = i / f; d[n - f + i] = d[n - f + i] * (1 - k) + d[i] * k; }
    }
  }
  return c[kind] = b;
}

function impulse(ctx, sec) {
  const n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.45 * t); // darker with time
      d[i] = lp * (1 - t) ** 2.6;
    }
  }
  return b;
}

// Signal path: voices -> tone (lowpass) -> dry + reverb -> limiter -> master.
export function makeBus(ctx, dest = ctx.destination) {
  const input = ctx.createGain(), tone = ctx.createBiquadFilter(), dry = ctx.createGain(), wet = ctx.createGain();
  const conv = ctx.createConvolver(), comp = ctx.createDynamicsCompressor(), master = ctx.createGain();
  tone.type = 'lowpass'; tone.frequency.value = 7000; tone.Q.value = 0.3;
  conv.buffer = impulse(ctx, 3.4); dry.gain.value = 0.8; wet.gain.value = 0.42; master.gain.value = 0.9;
  comp.threshold.value = -16; comp.knee.value = 14; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.3;
  input.connect(tone); tone.connect(dry); tone.connect(conv); conv.connect(wet);
  dry.connect(comp); wet.connect(comp); comp.connect(master); master.connect(dest);
  return { input, tone, wet, master, pre: comp };
}

// One struck note. vel 0..1. ding = the low centre note (longer, rounder). pan: -1 left to 1 right (the hand's side).
// attack: seconds of the rise. tapGain: level of the hand noise. The mood's formula gives the last two (engine/moods.js).
export function strike(ctx, out, midi, t, vel = 0.7, { ding = false, bright = 1, pan = 0, attack = 0.004, tapGain = 0.5 } = {}) {
  const f = hz(midi), v = Math.max(0.05, Math.min(1, vel));
  const g = ctx.createGain(); g.gain.value = 1; let end0 = g;
  if (ctx.createStereoPanner) { end0 = ctx.createStereoPanner(); end0.pan.value = pan; g.connect(end0); }
  end0.connect(out);
  const high = midi < 67 ? 1 : Math.max(0.55, 1 - 0.45 * (midi - 67) / 7); // the high fields stay warm on a phone speaker
  // Partial levels and decays follow a measured real note (audio/pan/c-sharp-3.mp3): strong fifth-above
  // and double octave, which also carry the note on a phone speaker; a short low body tone on the ding.
  const parts = [
    [1, 1, ding ? 5.5 : 3.8],
    [1.0025, 0.28, ding ? 4.5 : 3.0],              // slow beat = shimmer
    [2, (ding ? 0.5 : 0.42) * bright * (0.6 + 0.4 * v), ding ? 3.2 : 2.3],
    [3, 0.42 * bright * (0.5 + 0.5 * v) * high, 2.0],
    [4, 0.2 * bright * v * high, 3.0],
  ];
  if (ding) parts.push([0.55, 0.3, 0.7]);
  let end = 0;
  for (const [ratio, amp, dec] of parts) {
    const o = ctx.createOscillator(), e = ctx.createGain();
    o.frequency.value = f * ratio; e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(0.17 * v * amp, t + attack);
    e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    o.connect(e); e.connect(g); o.start(t); o.stop(t + dec + 0.05); end = Math.max(end, dec);
  }
  tap(ctx, g, t, v * tapGain, Math.min(f * 5, 4500));
  setTimeout(() => { g.disconnect(); end0.disconnect(); }, (t - ctx.currentTime + end + 0.3) * 1000);
}

// Unpitched hand tap (ghost note), also the attack of each strike.
export function tap(ctx, out, t, vel = 0.3, freq = 2400) {
  const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), e = ctx.createGain();
  s.buffer = noise(ctx); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 1.1;
  e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.22 * vel, t + 0.002);
  e.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  s.connect(bp); bp.connect(e); e.connect(out);
  s.start(t, Math.random() * 4); s.stop(t + 0.07);
}
