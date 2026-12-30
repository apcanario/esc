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
import { rgb } from './scenes/common.js';
import { stage } from '../engines/stage.js';
import { scenes } from '../lib/instruments/scenes.js';

export const SCENES = { tide, rings, light, wind, ink, drift }; // the six scenes of SPEC §7 and §11.6 (Rings was Ripples, Wind was Dunes)
export const FALLBACK = 'tide';                 // an unknown scene id (an old saved setting) shows Tide
export const FPS = 30, FADE = 2.5;              // frame cap; seconds of a colour cross-fade (as the page's, style.css)
export const NOTES = 24;                        // the scenes see at most the last 24 notes
// The scene to draw for the Visuals setting ('mood' or a scene id) and the mood's own scene.
export function sceneFor(setting, moodScene) {
  const id = setting === 'mood' ? moodScene : setting;
  return SCENES[id] ? id : FALLBACK;
}

const DRAW = Object.fromEntries(Object.entries(SCENES).map(([id, scene]) => [id, scene.draw]));
// The canvas itself is a part of the library (lib/instruments/scenes.js): it asks look() in each frame, fades the colours, draws the bokeh and then
// the scene, and drops a scene that fails. Here: which scenes esc has, and what its look() gives.
export class Visual {
  // look(): the frame's inputs from the app, { t, size, c: the palette's three or four hex colours, notes, speed, drift, scene }
  constructor(canvas, look, theme = {}) { // theme: other drawings, and what the canvas takes (engine/look.js)
    this.look = look; let hex = '', list = null;
    const read = () => { const L = this.look(), key = L.c.join(); if (key !== hex) { hex = key; list = L.c.map(rgb); } L.name = L.scene; L.colours = list; return L; };
    const part = scenes(canvas, { stage, read, drawings: DRAW, under: [bokeh.draw], fade: FADE, scale: 0.5, fps: FPS, box: () => [innerWidth, innerHeight], // the window, not the canvas: the two differ while the bar of a browser moves
      failed: (name, e) => console.warn('esc: scene stopped', name, e), ...theme });
    if (!part) throw new Error('no canvas');
    // run(shown, live): shown is See with the controls hidden, live is the sound that plays. draw(now): one frame at once. cut(): the next colours with no fade.
    // stats: the script time of each drawn frame, for the changelog's measure. failed: the scenes that were dropped.
    Object.assign(this, part);
  }
}
