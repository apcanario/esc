// Settings (SPEC §5 and the Haptics setting of SPEC §8). Saved in localStorage under one key, read and written inside
// try/catch. No account; nothing leaves the phone. Pure apart from the storage it is given: no audio, no DOM, no clock.
export const KEY = 'esc';
export const CHOICES = {
  start: ['sound', 'breathe', 'see'],    // what the play button starts: sound · sound + Breathe · sound + Breathe + See
  breath: ['settle', 'sigh', 'small', 'box', '478'], // default pattern
  len: [1, 3, 5, 10, 0],                 // default length in minutes, 0 = open
  vibrate: [true, false],                // the guide's vibration at each phase change
  words: [true, false],                  // the word of the phase in the ring
  haptics: ['off', 'light', 'full'],
  end: [0, 10, 20, 30, 60],              // stop after N minutes, 0 = off, with a 20 s fade
  colour: ['mood', 'lagoon', 'deep', 'forest', 'dusk', 'sand', 'night'], // follow mood, or one palette (SPEC §6, engine/theme.js)
  scene: ['mood', 'tide', 'ripples', 'light', 'dunes'], // Visuals: the scene follows the mood, or one fixed scene (the scenes built so far)
  motion: ['normal', 'low'],             // Visuals: low halves the speeds and stops the bokeh drift
  autohide: [true, false],               // See: the controls hide again 5 s after a tap brings them back
};
export const DEFAULTS = { start: 'sound', breath: 'settle', len: 3, vibrate: true, words: true, haptics: 'full', end: 0, colour: 'mood',
  scene: 'mood', motion: 'normal', autohide: true };

// Keep only known keys with allowed values; anything else falls back to its default.
export function clean(raw) {
  const out = { ...DEFAULTS };
  if (raw && typeof raw === 'object') for (const k of Object.keys(DEFAULTS)) if (CHOICES[k].includes(raw[k])) out[k] = raw[k];
  return out;
}
const store = s => s ?? globalThis.localStorage;
export function load(storage) {
  try { const s = store(storage)?.getItem(KEY); return clean(s ? JSON.parse(s) : null); } catch { return clean(null); }
}
export function save(settings, storage) {
  try { store(storage)?.setItem(KEY, JSON.stringify(clean(settings))); return true; } catch { return false; }
}
