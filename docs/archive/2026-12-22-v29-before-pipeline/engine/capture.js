// The capture hook. main.js loads this file only when the page's address has ?capture=1; for everybody else nothing here runs.
// A recording tool (apcanario/toolkit, media/motion.py) calls window.__capture.seek(t): See with the controls hidden, as it
// is t seconds after play was pressed, with the mood and the settings the page has. The frame depends on t alone: the time
// is the caller's, not the audio clock's, and the melody comes from a fixed seed. No sound.
import { Stream } from './gen.js';
import { cycle } from './breath.js';
import { NOTES } from './visual.js';
export const SEED = 1, DURATION = 600; // esc never ends; 600 s is what the tool may ask for
// The recent notes at any time, as tick() and hit() of main.js have them: every step up to `ahead` seconds from now, the last 24.
export function score(mood, rate, ahead) {
  const stream = new Stream(SEED, mood), cyc = cycle(mood.breath), all = []; let c = 0;
  return t => {
    for (; c * cyc < t + ahead; c++) for (const e of [...stream.nextCycle(rate)].sort((a, b) => a.s - b.s)) { // a copy: the stream reads its last phrase again
      const step = c * cyc + e.s * cyc / mood.steps; all.push({ step, n: e.n, t: step + (e.off ?? 0), v: e.v });
    }
    return all.filter(e => e.step < t + ahead).slice(-NOTES);
  };
}
export function start({ S, vis, look, mood, render, ahead }) {
  let key, notes;
  globalThis.__capture = { duration: DURATION, seek(t) {
    const m = mood(), k = [m.id, m.breath, S.rate].join(); if (k !== key) { key = k; notes = score(m, S.rate, ahead); }
    if (!S.hush) { S.playing = S.see = S.hush = true; render(); vis.run(true, false); } // See; the loop draws nothing more by itself
    vis.look = () => look(t, notes(t)); vis.to = ''; vis.col = null; // the colours at once, no cross-fade
    vis.draw();
  } };
}
