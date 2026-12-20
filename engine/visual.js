// The canvas loop (SPEC §7, §11.4). One canvas behind the glass, drawn only in See with the controls hidden: the bokeh
// first (SPEC §8), then the scene. With the controls visible it does not draw at all. A scene is one function of the frame: { w, h, t, size, c, notes, speed, drift }. It keeps no memory.
// At most 30 frames a second; the canvas has half the screen's pixels. No blur, no shadow blur, no video.
// A scene that fails is dropped (the bokeh stays); nothing here can stop the sound, and the sound never waits for a frame.
// The module touches the DOM only through the canvas it is given, and only when it draws.
import * as bokeh from './scenes/bokeh.js';
import * as tide from './scenes/tide.js';
import * as rings from './scenes/rings.js';
import * as light from './scenes/light.js';
import * as wind from './scenes/wind.js';
import * as ink from './scenes/ink.js';
import * as drift from './scenes/drift.js';
import { rgb, mix } from './scenes/common.js';

export const SCENES = { tide, rings, light, wind, ink, drift }; // the six scenes of SPEC §7 and §11.6 (Rings was Ripples, Wind was Dunes)
export const FALLBACK = 'tide';                 // an unknown scene id (an old saved setting) shows Tide
export const FPS = 30, FADE = 2.5;              // frame cap; seconds of a colour cross-fade (as the page's, style.css)
export const NOTES = 24;                        // the scenes see at most the last 24 notes
// The scene to draw for the Visuals setting ('mood' or a scene id) and the mood's own scene.
export function sceneFor(setting, moodScene) {
  const id = setting === 'mood' ? moodScene : setting;
  return SCENES[id] ? id : FALLBACK;
}

export class Visual {
  // look(): the frame's inputs from the app, { t, size, c: the palette's three or four hex colours, notes, speed, drift, scene }
  constructor(canvas, look) {
    this.cv = canvas; this.g = canvas.getContext('2d'); this.look = look;
    this.on = false; this.shown = false; this.raf = 0; this.last = -1e9; this.failed = new Set();
    this.col = null; this.from = null; this.to = ''; this.t0 = 0;
    this.stats = { frames: 0, ms: 0, times: [] }; // script time of each drawn frame, for the changelog's measure
    this.tick = this.tick.bind(this);
    addEventListener('resize', () => { if (this.shown) this.poke(); });
  }
  // shown: the scene is on screen (See, controls hidden); live: the sound plays. Shown and live, it draws up to 30 frames
  // a second; shown and paused, one still frame. Not shown, it draws nothing; the last frame stays for its fade-out.
  run(shown, live = true) { this.shown = shown; this.on = shown && live; if (shown) this.poke(); }
  poke() { if (!this.raf) this.raf = requestAnimationFrame(this.tick); }
  tick(now) {
    this.raf = 0;
    if (now - this.last >= 1000 / FPS - 2) { this.last = now; this.draw(now); }
    if (this.on) this.poke();
  }
  fit() {
    const w = innerWidth, h = innerHeight, k = (devicePixelRatio || 1) / 2, W = Math.max(1, Math.round(w * k)), H = Math.max(1, Math.round(h * k));
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.w = w; this.h = h; this.k = W / w;
  }
  colours(hex, now) { // cross-fade to new colours over FADE seconds; the first colours apply at once. A palette of another
    // length fades each of its colours from the old colour of the same slot, c[i % c.length] (SPEC §11.5).
    const key = hex.join();
    if (key !== this.to) { const target = hex.map(rgb); this.from = this.col ?? target; this.to = key; this.target = target; this.t0 = this.col ? now : -1e9; }
    const k = Math.min(1, (now - this.t0) / (FADE * 1000)), e = k * k * (3 - 2 * k);
    this.col = this.target.map((c, i) => mix(this.from[i % this.from.length], c, e));
    return this.col;
  }
  draw(now = performance.now()) {
    const s0 = performance.now();
    try {
      this.fit();
      const L = this.look(), g = this.g;
      const f = { w: this.w, h: this.h, t: L.t, size: L.size, c: this.colours(L.c, now), notes: L.notes, speed: L.speed, drift: L.drift };
      g.setTransform(this.k, 0, 0, this.k, 0, 0); g.clearRect(0, 0, f.w, f.h);
      try { bokeh.draw(g, f); } catch { /* no bokeh */ }
      if (!this.failed.has(L.scene)) {
        try { g.save(); SCENES[L.scene].draw(g, f); } catch (e) { this.failed.add(L.scene); console.warn('esc: scene stopped', L.scene, e); }
        finally { g.restore(); }
      }
    } catch { /* a frame that fails is skipped */ }
    const ms = performance.now() - s0, st = this.stats;
    st.frames++; st.ms += ms; st.times.push(ms); if (st.times.length > 900) st.times.shift();
  }
}
