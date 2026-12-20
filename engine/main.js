import { SCALES, NAMES, makeBus, strike, tap } from './pan.js';
import { Stream } from './gen.js';
import { Ambient, LAYERS } from './ambient.js';
import { MOODS } from './moods.js';
import { buzz, setLevel } from './haptic.js';
import { load, save, CHOICES } from './store.js';
import * as B from './breath.js';
import { PALETTES, colours } from './theme.js';
import { Visual, sceneFor, NOTES } from './visual.js';

const $ = s => document.querySelector(s);
// C: the saved settings (SPEC §5, engine/store.js). S: the state now. len: Breathe session length in minutes, 0 = open;
// breath and len start from the settings' defaults. sound: Breathe's sound on or off.
const C = load(); setLevel(C.haptics);
const S = { breath: C.breath, mood: 'calm', mode: 'listen', layout: 'circle', rate: 0.3, playing: false, amb: new Set(['waves', 'rain']),
  len: C.len, sound: true, see: false, hush: false }; // see: See is on; hush: in See, the controls are hidden
let ctx, bus, panGain, amb, stream, timer, step = 0, cycleT = 0, events = [], wake, ready = false, shownMood;
let origin = 0, sess0 = 0; // the clock time where the current pattern's cycles start, and where the Breathe session started
let notes = [], vis, lastT = 0, hideT = 0; // the scenes' recent notes (at most 24), the canvas loop, the frame time, the See auto-hide
let play0 = 0, stopAt = 0, fading = false; // End setting: where play started, where the sound stops (0 = never), fade begun
const FADE = 20; // seconds of the End fade (SPEC §5)
const LENS = [1, 3, 5, 10, 0];
const quiet = () => S.mode === 'breathe' && !S.sound; // Breathe with sound off: melody and ambient fade out, the guide stays
const mood = () => ({ ...MOODS[S.mood], steps: B.steps(MOODS[S.mood].steps, S.breath), breath: S.breath }), scale = () => SCALES[mood().scale];
const midiOf = n => (n === -1 ? scale().ding : scale().notes[n]);

// ---------- audio ----------
async function boot() {
  ctx = new AudioContext({ latencyHint: 'playback' }); bus = makeBus(ctx);
  panGain = ctx.createGain(); panGain.connect(bus.input);
  amb = new Ambient(ctx, bus.pre); stream = new Stream(Date.now(), mood());
  amb.load().then(found => { document.body.dataset.files = found.join(' '); applyAmb(0.5); });
}
function applyMood(sec = 3) {
  const m = mood(), t = ctx.currentTime;
  bus.tone.frequency.setTargetAtTime(m.tone, t, 0.5); panGain.gain.setTargetAtTime(quiet() ? 0 : m.pan, t, 0.5);
  stream.set(m); applyAmb(sec);
}
function applyAmb(sec = 2) { if (amb) amb.set(S.playing && !quiet() ? S.amb : [], sec); }
function hit(n, t, v) {
  if (n === -2) tap(ctx, panGain, t, v); else strike(ctx, panGain, midiOf(n), t, v, { ding: n === -1, bright: mood().bright });
  setTimeout(() => flash(n), Math.max(0, (t - ctx.currentTime) * 1000));
  notes.push({ n, t, v }); if (notes.length > NOTES) notes.shift();
}
function tick() {
  const m = mood(), cyc = B.cycle(S.breath), dur = cyc / m.steps;
  while (cycleT + step * dur < ctx.currentTime + 0.3) {
    if (step === 0) { events = S.mode !== 'play' ? stream.nextCycle(S.rate) : []; breathe(cycleT); }
    const t = cycleT + step * dur;
    for (const e of events) if (e.s === step) hit(e.n, t + (e.s ? Math.random() * 0.024 : 0), e.v);
    if (++step >= m.steps) { step = 0; cycleT += cyc; }
  }
  if (S.mode === 'breathe' && S.len && ctx.currentTime >= sess0 + S.len * 60) endSession();
  if (stopAt && !fading && ctx.currentTime >= stopAt - FADE) { fading = true; // End: one 20 s fade to silence, then pause
    const g = bus.master.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, Math.max(stopAt, t + 0.05)); }
  if (stopAt && ctx.currentTime >= stopAt) pause();
}
// The master gain moves to v from where it is now; any fade scheduled before is dropped.
function master(v, tc) { const g = bus.master.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.setTargetAtTime(v, t, tc); }
// End: stop N minutes after play was pressed. Chosen later than that, the fade starts now: the sound never cuts.
function plan() {
  if (!S.playing) return;
  const was = fading; stopAt = C.end ? Math.max(play0 + C.end * 60, ctx.currentTime + FADE) : 0;
  if (was && (!stopAt || ctx.currentTime < stopAt - FADE)) { fading = false; master(0.9, 0.5); } // the fade was cancelled: sound back
}
// Screen on while playing. The browser's wake lock; in the APK, whose WebView has none, the app's own EscScreen
// plugin (android/.../ScreenPlugin.java). Where neither exists, the screen may dim; nothing breaks.
function keepOn(on) {
  try { globalThis.Capacitor?.nativePromise?.('EscScreen', 'keepOn', { on })?.catch?.(() => {}); } catch { /* not the APK */ }
}
// Start the clock's cycles again from now (a new pattern, or a new Breathe session): the guide begins with the first phase.
function restart() { step = 0; cycleT = origin = ctx.currentTime + 0.15; tick(); }
// routine: the play button applies the Start setting (SPEC §5): sound, or sound + Breathe. See arrives with row V1.
async function play(routine = false) {
  if (!ctx) await boot(); await ctx.resume();
  S.playing = true; step = 0; cycleT = origin = sess0 = ctx.currentTime + 0.15; master(0.9, 0.05);
  play0 = ctx.currentTime; fading = false; plan();
  if (routine && C.start !== 'sound') S.mode = 'breathe';
  if (routine && C.start === 'see') { S.see = true; S.hush = true; }
  applyMood(2); timer = setInterval(tick, 60); tick();
  keepOn(true); try { wake = await navigator.wakeLock?.request('screen'); } catch { /* screen may dim */ }
  render();
}
function pause() {
  S.playing = false; clearInterval(timer); amb.set([], 0.6); stopAt = 0; fading = false; master(0, 0.25);
  setTimeout(() => !S.playing && ctx.suspend(), 1500); wake?.release?.(); keepOn(false); render();
}
async function touch(n, v = 0.8) { // a note from the pad
  if (!ctx) await boot(); if (ctx.state !== 'running') { await ctx.resume(); master(0.9, 0.05); }
  hit(n, ctx.currentTime + 0.005, v);
}

// ---------- screen ----------
const fields = [];
function buildPan() {
  const pan = $('#pan');
  for (let i = 0; i < 8; i++) { // low notes at the bottom, left and right in turn, as on the instrument
    const a = (Math.floor(i / 2) + 0.5) * 45 * (i % 2 ? 1 : -1) * Math.PI / 180;
    const b = document.createElement('button'); b.className = 'field sink'; b.dataset.n = i;
    b.style.left = 50 + 35 * Math.sin(a) + '%'; b.style.top = 50 + 35 * Math.cos(a) + '%';
    pan.append(b); fields[i] = b;
  }
  const slide = $('#slide');
  for (let i = 7; i >= -1; i--) { const d = document.createElement('div'); d.className = 'band'; d.dataset.n = i; slide.append(d); }
  // the user's own touch: sound first, then the vibration (engine notes never vibrate)
  const feel = (n, v) => { touch(n, v); buzz(n === -1 ? 'ding' : 'note', v); };
  pan.addEventListener('pointerdown', e => { const n = e.target.closest('[data-n]')?.dataset.n; if (n !== undefined) { e.preventDefault(); feel(+n, 0.8); } });
  const last = new Map();
  const at = e => { const el = document.elementFromPoint(e.clientX, e.clientY), n = el?.dataset?.n;
    if (el?.classList.contains('band') && last.get(e.pointerId) !== n) { last.set(e.pointerId, n); feel(+n, 0.75); } };
  slide.addEventListener('pointerdown', e => { e.preventDefault(); at(e); });
  slide.addEventListener('pointermove', e => { if (last.has(e.pointerId)) at(e); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) slide.addEventListener(ev, e => last.delete(e.pointerId));
}
function flash(n) {
  const els = n === -2 ? [] : [n === -1 ? $('#ding') : fields[n], document.querySelector(`.band[data-n="${n}"]`)];
  for (const el of els) { if (!el) continue; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); pulse(el); }
}
// ---------- motion (SPEC §8): one-shot effects, transform and opacity only; reduced motion keeps the fades ----------
const still = matchMedia('(prefers-reduced-motion: reduce)');
function fx(el, frames, ms, easing = 'ease-out') { try { el?.animate(frames, { duration: ms, easing }); } catch { /* no motion */ } }
function ring(el) { // one ring of light leaves the play button
  fx(el.querySelector('.ring'), still.matches ? [{ opacity: 0.7 }, { opacity: 0 }] : [{ opacity: 0.75, transform: 'none' }, { opacity: 0, transform: 'scale(1.5)' }], 320);
}
// The note pulse (SPEC §11.4): every note, from the engine or from a touch, sends one line ring out of its tone field:
// 1.5 px white, from the field's size to 2.4 times it, opacity 0.9 to 0, 700 ms, ease-out; low motion: opacity only.
// Each note gets its own ring, so close notes on one field overlap and do not cut each other off. No vibration here.
function pulse(el) {
  if (document.hidden) return;
  const r = document.createElement('i'); r.className = 'pulse'; el.append(r);
  const frames = slow() ? [{ opacity: 0.9 }, { opacity: 0 }] : [{ opacity: 0.9, transform: 'none' }, { opacity: 0, transform: 'scale(2.4)' }];
  try { r.animate(frames, { duration: 700, easing: 'ease-out' }).finished.then(() => r.remove(), () => r.remove()); } catch { r.remove(); }
}
function sweep(chip) { if (!still.matches) fx(chip.querySelector('.sweep i'),
  [{ opacity: 0, transform: 'translateX(-100%)' }, { opacity: 1, offset: 0.3 }, { opacity: 0, transform: 'translateX(170%)' }], 400, 'ease-in-out'); }
function breathe(t0) { // one cycle of the breath clock from t0: the ambient swell and the halo
  amb.breathe(t0, S.breath);
  const halo = $('#halo');
  for (const [t] of B.curve(S.breath).slice(0, -1)) {
    const { kind } = B.at(S.breath, t); if (kind === 'hold') continue;
    setTimeout(() => { if (S.playing) halo.className = kind; }, Math.max(0, (t0 + t - ctx.currentTime) * 1000));
  }
}
// ---------- Breathe (SPEC §4): the guide reads the one breath clock; it keeps no timer of its own ----------
// The frame loop only draws: ring, word, count, and the vibration at each phase change. (The breath pill with the time
// left is gone from the top row, SPEC §11.1; the running view of row B3 shows the time left.)
// The session end is checked in tick(), so it does not wait for a frame; a guide that fails stops nothing else.
let raf = 0, lastKey = null;
function guide() {
  raf = 0;
  try {
    const ring = $('#guide .gring'), word = $('#gword'), count = $('#gcount');
    if (S.mode !== 'breathe' || !S.playing || !ctx) { // at rest: the pattern's name and phases
      lastKey = null; ring.style.transform = 'scale(.5)';
      const p = B.pattern(S.breath); word.textContent = p.name; count.textContent = p.phases.map(x => x.kind + ' ' + x.sec).join(' · ');
      return;
    }
    const t = Math.max(0, ctx.currentTime - origin), a = B.at(S.breath, t), key = Math.floor(t / B.cycle(S.breath)) + ':' + a.index;
    ring.style.transform = `scale(${(0.5 + 0.5 * a.size).toFixed(4)})`;
    if (key !== lastKey) { if (lastKey !== null && C.vibrate) buzz('phase'); lastKey = key; word.textContent = C.words ? a.word : ''; }
    if (count.textContent !== String(a.count)) count.textContent = a.count;
  } catch { return; }
  raf = requestAnimationFrame(guide);
}
function setPattern(id) { // the breath pattern now: the melody and the guide restart their cycles from it
  const moved = id !== S.breath; S.breath = id;
  if (moved && ctx) { applyMood(1); if (S.playing) { restart(); lastKey = null; } }
}
// ---------- Visuals (SPEC §7): the canvas reads the one audio clock and the one breath clock; it keeps no timer ----------
const slow = () => still.matches || C.motion === 'low'; // halves the speeds, stops the bokeh drift
const DEPTH = 0.4; // outside Breathe the scene follows "size" at 40 % of its depth; in Breathe, in full
function now() { // the audio clock at the speaker: the output timestamp, moved on by the time since it was taken
  if (!ctx) return 0;
  if (ctx.state !== 'running') return lastT;
  const ts = ctx.getOutputTimestamp?.(), t = ts && ts.performanceTime > 0 ? ts.contextTime + (performance.now() - ts.performanceTime) / 1000 : ctx.currentTime;
  return (lastT = Math.max(lastT, t));
}
function look() {
  const t = now(); let size = 0.5;
  if (S.playing) { const s = B.at(S.breath, Math.max(0, t - origin)).size; size = S.mode === 'breathe' ? s : 0.5 + (s - 0.5) * DEPTH; }
  return { t, size, c: colours(C.colour, S.mood).c, notes, speed: slow() ? 0.5 : 1, drift: !slow(), scene: sceneFor(C.scene, MOODS[S.mood].scene) };
}
// See: the eye hides the controls and starts the scene; a tap brings them back and stops it (the last frame fades out,
// style.css); with auto-hide the controls fade again 5 s after the last touch and the scene runs again.
function arm() {
  clearTimeout(hideT);
  if (S.see && !S.hush && C.autohide) hideT = setTimeout(() => { if (S.see && !document.body.classList.contains('sheet')) { S.hush = true; render(); } else arm(); }, 5000);
}
function see(on) { S.see = on; S.hush = on; clearTimeout(hideT); render(); buzz(on ? 'on' : 'off'); }
// ---------- Settings sheet (SPEC §11.2), opened from the settings button. Every saved setting is saved at once. ----------
// Order: sounds · pace of change · colour · scene, then "More" unfolds: pad, haptics, stop after, play starts, motion,
// auto-hide in See. The sounds, the pace and the pad stay in S (not saved), as on the home screen before.
const LABEL = { start: { sound: 'Sound', breathe: '+ Breathe', see: '+ See' }, haptics: { off: 'Off', light: 'Light', full: 'Full' },
  scene: { mood: 'Mood', tide: 'Tide', ripples: 'Ripples', light: 'Light', dunes: 'Dunes', ink: 'Ink', drift: 'Drift' }, motion: { normal: 'Normal', low: 'Low' },
  autohide: { true: 'On, 5 s', false: 'Off' } };
const swatch = c => `linear-gradient(90deg,${c.join(',')})`; // the three colours of a palette, on its chip
function buildSheet(chip, key) {
  const sheet = $('#sheet'), rows = { colour: '#sColour', scene: '#sScene', haptics: '#sHaptics', end: '#sEnd', start: '#sStart', motion: '#sMotion', autohide: '#sHide' };
  for (const [k, sel] of Object.entries(rows)) for (const v of CHOICES[k]) {
    const text = k === 'end' ? (v ? v + ' min' : 'Off')
      : k === 'colour' ? (v === 'mood' ? 'Mood' : PALETTES[v].name) : LABEL[k][v];
    chip($(sel), 'k', k, text); const b = $(sel).lastChild; b.dataset.v = String(v);
    if (k === 'colour') b.insertAdjacentHTML('afterbegin', `<i class="sw" style="background:${v === 'mood' ? '' : swatch(PALETTES[v].c)}"></i>`);
  }
  for (const [v, text] of [['circle', 'Tap'], ['slide', 'Slide']]) chip($('#sPad'), 'pad', v, text);
  $('#sPad').addEventListener('click', e => { const v = key(e, 'pad'); if (!v) return; S.layout = v; render(); buzz('tap'); });
  // "More" unfolds below its row: the rows slide down and fade in, 320 ms; folding fades them out. No size is animated.
  const more = $('#more'), box = $('#moreBox');
  more.addEventListener('click', () => {
    const open = box.hidden; more.setAttribute('aria-expanded', String(open)); more.classList.toggle('on', open); buzz(open ? 'on' : 'off');
    const frames = still.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }];
    if (open) { box.hidden = false; fx(box, frames, 320); sheet.scrollTo({ top: more.offsetTop - 12, behavior: still.matches ? 'auto' : 'smooth' }); return; }
    try { box.animate([...frames].reverse(), { duration: 200, easing: 'ease-in' }).finished.then(() => { if (more.getAttribute('aria-expanded') === 'false') box.hidden = true; }, () => { box.hidden = true; }); }
    catch { box.hidden = true; }
  });
  sheet.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.id === 'done') return close();
    const k = b.dataset.k; if (!k) return;
    const v = CHOICES[k].find(x => String(x) === b.dataset.v); C[k] = v; save(C);
    if (k === 'haptics') setLevel(v); // the tap below already feels the new level
    if (k === 'end') plan();
    render(); buzz('tap');
  });
  const open = () => { document.body.classList.add('sheet'); sheet.setAttribute('aria-hidden', 'false'); $('#menu').setAttribute('aria-expanded', 'true'); $('#menu').classList.add('on');
    buzz('open'); $('#done').focus({ preventScroll: true }); };
  const close = () => { if (!document.body.classList.contains('sheet')) return; document.body.classList.remove('sheet');
    sheet.setAttribute('aria-hidden', 'true'); $('#menu').setAttribute('aria-expanded', 'false'); $('#menu').classList.remove('on'); buzz('close'); $('#menu').focus({ preventScroll: true }); arm(); };
  $('#menu').addEventListener('click', () => (document.body.classList.contains('sheet') ? close() : open()));
  $('#scrim').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
function endSession() { // the guide stops, the state returns to Listen, the sound continues (and comes back if it was off)
  S.mode = 'listen'; applyMood(3); render();
}
const rateWord = r => (r < 0.2 ? 'still' : r < 0.45 ? 'unhurried' : r < 0.7 ? 'moving' : 'restless');
function render() {
  const m = mood(), b = document.body;
  b.dataset.mood = S.mood; b.dataset.mode = S.mode; b.dataset.layout = S.layout; b.classList.toggle('playing', S.playing);
  b.classList.toggle('see', S.see); b.classList.toggle('hush', S.see && S.hush); $('#eye').classList.toggle('on', S.see);
  $('#eye').setAttribute('aria-pressed', String(S.see));
  vis?.run(S.see && S.hush, S.playing); // SPEC §11.4: the scene runs only in See with the controls hidden; paused, one still frame
  const col = colours(C.colour, S.mood); // Colour (SPEC §6): the mood's own three, or one palette; the colours cross-fade (style.css)
  col.c.forEach((c, i) => b.style.setProperty('--c' + (i + 1), c)); b.style.setProperty('--dim', col.dim);
  const sw = document.querySelector('#sColour [data-v="mood"] .sw'); if (sw) sw.style.background = swatch(colours('mood', S.mood).c);
  $('#title').innerHTML = `${m.title[0]} <i>${m.title[1]}</i>`;
  if (ready && shownMood !== S.mood) fx($('#title'), still.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 300);
  shownMood = S.mood; $('#sub').textContent = `${m.scale} · ${scale().kind}`;
  $('#ding span').textContent = NAMES[scale().ding % 12]; $('#rateWord').textContent = rateWord(S.rate);
  if (!S.playing) $('#halo').className = '';
  const select = (x, on) => { const was = x.classList.contains('on'); x.classList.toggle('on', on); if (on && !was && ready) sweep(x); };
  document.querySelectorAll('#moods button').forEach(x => select(x, x.dataset.mood === S.mood));
  document.querySelectorAll('#amb button').forEach(x => select(x, S.amb.has(x.dataset.amb)));
  document.querySelectorAll('#pats button').forEach(x => select(x, x.dataset.pat === S.breath));
  document.querySelectorAll('#lens button[data-len]').forEach(x => select(x, +x.dataset.len === S.len));
  select($('#sound'), S.sound);
  document.querySelectorAll('#sheet button[data-k]').forEach(x => select(x, String(C[x.dataset.k]) === x.dataset.v));
  document.querySelectorAll('#sPad button').forEach(x => select(x, x.dataset.pad === S.layout));
  if (!raf) guide();
  const modes = [...document.querySelectorAll('#mode button')];
  modes.forEach(x => x.classList.toggle('on', x.dataset.mode === S.mode));
  $('#mode').style.setProperty('--n', modes.length); $('#mode').style.setProperty('--i', modes.findIndex(x => x.dataset.mode === S.mode));
}
function init() {
  const moods = $('#moods');
  const chip = (row, key, val, text) => { const b = document.createElement('button'); b.className = 'raise'; b.dataset[key] = val; b.textContent = text;
    b.insertAdjacentHTML('beforeend', '<i class="sweep"><i></i></i>'); row.append(b); };
  for (const [k, m] of Object.entries(MOODS)) chip(moods, 'mood', k, m.name);
  const ambRow = $('#amb');
  for (const n of LAYERS) chip(ambRow, 'amb', n, n[0].toUpperCase() + n.slice(1));
  const key = (e, k) => e.target.closest('button')?.dataset[k];
  ambRow.addEventListener('click', e => { const n = key(e, 'amb'); if (!n) return; S.amb.has(n) ? S.amb.delete(n) : S.amb.add(n); applyAmb(1.5); render(); buzz(S.amb.has(n) ? 'on' : 'off'); });
  buildPan();
  // Breathe card: five pattern chips (Box and 4-7-8 marked optional), the lengths, sound on or off
  const pats = $('#pats'), lens = $('#lens');
  for (const id of B.ORDER) { const p = B.PATTERNS[id]; chip(pats, 'pat', id, p.name); if (p.optional) pats.lastChild.insertAdjacentHTML('beforeend', '<small>optional</small>'); }
  for (const n of LENS) chip(lens, 'len', n, n ? n + ' min' : 'open');
  chip(lens, 'snd', 1, 'Sound'); lens.lastChild.id = 'sound';
  pats.addEventListener('click', e => { const id = key(e, 'pat'); if (!id) return; setPattern(id); render(); buzz('tap'); });
  lens.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'sound') { S.sound = !S.sound; if (ctx) applyMood(2); render(); buzz(S.sound ? 'on' : 'off'); return; }
    S.len = +b.dataset.len; render(); buzz('tap'); });
  moods.addEventListener('click', e => { const k = key(e, 'mood'); if (!k) return; S.mood = k; if (ctx) applyMood(); render(); buzz('tap'); });
  $('#mode').addEventListener('click', e => { const k = key(e, 'mode'); if (!k) return; const moved = k !== S.mode; S.mode = k;
    if (moved && k === 'breathe') { if (!S.playing) play(); else { restart(); sess0 = origin; lastKey = null; } } // a new session starts with an in
    if (moved && ctx) applyMood(2); // sound off in Breathe fades out; leaving Breathe brings it back
    render(); buzz(moved ? 'state' : 'tap'); });
  // slider: the thumb grows and the fill glows while held; one short vibration for each 10 % crossed
  const slider = $('#slider'); let tenth = Math.floor($('#rate').value / 10);
  $('#rate').addEventListener('input', e => { const v = +e.target.value; S.rate = v / 100; slider.style.setProperty('--p', v + '%'); render();
    if (Math.floor(v / 10) !== tenth) { tenth = Math.floor(v / 10); buzz('step'); } });
  $('#rate').addEventListener('pointerdown', () => slider.classList.add('held'));
  $('#next').addEventListener('click', () => { stream?.skip(); buzz('tap'); });
  $('#go').addEventListener('click', () => { const was = S.playing; was ? pause() : play(true); buzz(was ? 'pause' : 'play'); ring($('#go')); });
  // See (SPEC §7): the eye turns it on and off. While the controls are hidden, a tap anywhere brings them back; in See,
  // a tap on a spot with no control hides them again. Every touch in See restarts the auto-hide.
  $('#eye').addEventListener('click', () => see(!S.see));
  addEventListener('pointerdown', e => {
    if (!S.see) return;
    if (S.hush) { S.hush = false; e.preventDefault(); render(); }
    else if (!e.target.closest?.('button,input,#pan,#slide,#sheet,#scrim')) { S.hush = true; render(); }
    arm();
  }, true);
  buildSheet(chip, key);
  // press and release: the pressed control sinks; it springs back on release (style.css)
  const held = new Map();
  addEventListener('pointerdown', e => { const b = e.target.closest?.('button'); if (b) { b.classList.add('down'); held.set(e.pointerId, b); } }, true);
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { held.get(e.pointerId)?.classList.remove('down'); held.delete(e.pointerId); slider.classList.remove('held'); }, true);
  document.addEventListener('visibilitychange', async () => { if (S.playing && document.visibilityState === 'visible') try { wake = await navigator.wakeLock?.request('screen'); } catch {} });
  try { vis = new Visual($('#scene'), look); } catch { /* no canvas: the sound goes on */ }
  render(); ready = true;
  void document.body.offsetWidth; document.body.classList.remove('boot'); // from here on the colours cross-fade
}
init();
