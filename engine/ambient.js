// Ambient layers. Each layer plays a recording from audio/ if audio/files.json names one.
// If not, a synthesised stand-in plays, so the app works with no files.
import { noise } from './pan.js';
export const LAYERS = ['rain', 'forest', 'waves', 'brown'];

export class Ambient {
  constructor(ctx, out, breathSec = 10) {
    this.ctx = ctx; this.breathSec = breathSec; this.buffers = {}; this.live = {}; this.timers = [];
    this.gain = {}; for (const n of LAYERS) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); this.gain[n] = g; }
  }
  // audio/files.json lists the recordings that exist, for example {"rain":"rain.ogg"}.
  async load(base = 'audio/') {
    let list = {}; try { const r = await fetch(base + 'files.json'); if (r.ok) list = await r.json(); } catch { /* no files */ }
    await Promise.all(Object.entries(list).filter(([n]) => LAYERS.includes(n)).map(async ([n, file]) => {
      try { const r = await fetch(base + file); if (r.ok) this.buffers[n] = await this.ctx.decodeAudioData(await r.arrayBuffer()); } catch { /* stand-in plays */ }
    }));
    return Object.keys(this.buffers);
  }
  set(levels, sec = 3) {
    const t = this.ctx.currentTime;
    for (const n of LAYERS) {
      const v = levels[n] || 0; if (v > 0 && !this.live[n]) this.#start(n);
      this.gain[n].gain.setTargetAtTime(v, t, sec / 3);
    }
  }
  stop() { this.timers.forEach(clearTimeout); this.timers = []; }
  #start(n) { this.live[n] = true; (this.buffers[n] ? this.#file(n) : this[`_${n}`]()); }
  #src(kind, off = 0) { const s = this.ctx.createBufferSource(); s.buffer = noise(this.ctx, kind); s.loop = true; s.start(0, off); return s; }
  #filt(type, f, q = 0.7) { const b = this.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
  #lfo(hzv, depth, target) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.value = hzv; g.gain.value = depth; o.connect(g); g.connect(target); o.start(); }
  // Recording, looped with a 2 s crossfade so the seam is not audible.
  #file(n) {
    const ctx = this.ctx, buf = this.buffers[n], xf = Math.min(2, buf.duration / 4), hop = buf.duration - xf;
    const play = at => {
      const s = ctx.createBufferSource(), e = ctx.createGain(); s.buffer = buf;
      e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(1, at + xf);
      e.gain.setValueAtTime(1, at + hop); e.gain.linearRampToValueAtTime(0, at + buf.duration);
      s.connect(e); e.connect(this.gain[n]); s.start(at); s.stop(at + buf.duration + 0.1);
      this.timers.push(setTimeout(() => play(at + hop), (at + hop - ctx.currentTime - 1) * 1000));
    };
    play(ctx.currentTime + 0.05);
  }
  _brown() { const g = this.ctx.createGain(); g.gain.value = 0.9; this.#src('brown').connect(this.#filt('lowpass', 500)).connect(g).connect(this.gain.brown); }
  _waves() { // swell follows the breath cycle
    const body = this.ctx.createGain(), foam = this.ctx.createGain(); body.gain.value = 0.5; foam.gain.value = 0.035;
    this.#src('brown', 1).connect(this.#filt('lowpass', 900)).connect(body).connect(this.gain.waves);
    this.#src('white', 2).connect(this.#filt('bandpass', 2600, 0.5)).connect(foam).connect(this.gain.waves);
    this.#lfo(1 / this.breathSec, 0.4, body.gain); this.#lfo(1 / this.breathSec, 0.03, foam.gain);
  }
  _rain() {
    const g = this.ctx.createGain(), low = this.ctx.createGain(); g.gain.value = 0.11; low.gain.value = 0.25;
    this.#src('white').connect(this.#filt('highpass', 1700)).connect(this.#filt('lowpass', 8500)).connect(g).connect(this.gain.rain);
    this.#src('brown', 3).connect(this.#filt('lowpass', 300)).connect(low).connect(this.gain.rain);
    this.#lfo(0.13, 0.03, g.gain);
  }
  _forest() { // leaves in wind, plus a few soft bird calls
    const g = this.ctx.createGain(); g.gain.value = 0.3;
    this.#src('brown', 2).connect(this.#filt('bandpass', 700, 0.4)).connect(g).connect(this.gain.forest);
    this.#lfo(0.07, 0.18, g.gain);
    const bird = () => {
      const ctx = this.ctx, t0 = ctx.currentTime + 0.1, base = 2400 + Math.random() * 1800, n = 2 + Math.floor(Math.random() * 3);
      const pan = ctx.createStereoPanner(); pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(this.gain.forest);
      for (let i = 0; i < n; i++) {
        const t = t0 + i * 0.17, o = ctx.createOscillator(), e = ctx.createGain();
        o.frequency.setValueAtTime(base, t); o.frequency.linearRampToValueAtTime(base * 1.3, t + 0.05); o.frequency.linearRampToValueAtTime(base * 1.05, t + 0.11);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.05, t + 0.02); e.gain.linearRampToValueAtTime(0, t + 0.12);
        o.connect(e); e.connect(pan); o.start(t); o.stop(t + 0.14);
      }
      this.timers.push(setTimeout(bird, 3000 + Math.random() * 9000));
    };
    this.timers.push(setTimeout(bird, 2000));
  }
}
