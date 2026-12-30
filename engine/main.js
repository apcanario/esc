import { SCALES, NAMES, makeBus, strike, tap } from './pan.js';
import { Stream, speedFor } from './gen.js';
import { Ambient, LAYERS } from './ambient.js';
import { MOODS } from './moods.js';
import { buzz, setLevel } from './haptic.js';
import { load, save, CHOICES } from './store.js';
import * as B from './breath.js';
import { PALETTES, colours, slots } from './theme.js';
import { Visual, sceneFor, NOTES } from './visual.js';
import { LOOK } from './look.js';
import { rows } from './rows.js';
import '../lib/button.js';
import '../lib/choice.js';
import '../lib/sheet.js';
import '../lib/slider.js';
import { stay } from '../lib/hidden-controls.js';
import { follow, phase } from '../lib/instruments/breath-ring.js';
import { play as light, wear } from '../lib/instruments/bands.js';
import { play as strike1, wear as dress } from '../lib/instruments/handpan.js';
import { mount, set, sync } from '../lib/core.js';
import { clock } from '../engines/clock.js';
import { openSound } from '../engines/sound-start.js';
import { awake } from '../engines/wake-lock-native.js';

const $ = s => document.querySelector(s), $$ = s => /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(s));
const over = e => /** @type {Element} */ (e.target);
// C: the saved settings (SPEC §5, engine/store.js). S: the state now. breath: the pattern the clock runs (Settle, or the
// running card's). need: the Breathe card chosen (SPEC §11.3), null = the four cards show; done: its time is over and
// "again" shows; held: seconds of the session already run when play was paused.
const C = load(undefined, LOOK.key, LOOK.from), keep = () => save(C, undefined, LOOK.key); setLevel(C.haptics);
const S = { breath: B.DEFAULT, mood: 'calm', mode: 'listen', layout: 'circle', rate: 0.3, playing: false, amb: new Set(['waves', 'rain']),
  need: null, done: false, held: 0, see: false, hush: false }; // see: See is on; hush: in See, the controls are hidden
let sound, ctx, bus, panGain, amb, stream, beat, step = 0, cycleT = 0, events = [], ready = false, shownMood, cur; // cur: the mood of the running cycle
let origin = 0, sess0 = 0, sleepFade = false; // where the current pattern's cycles start; where the Breathe session started; Sleep's fade begun
let notes = [], vis, lastT = 0; // the scenes' recent notes (at most 24), the canvas loop, the frame time
let rest = 0, nap = 0; // after a pause: 1 the music fades out, 2 the audio sleeps; 0 when something played since. nap: the timer of that sleep
let play0 = 0, stopAt = 0, fading = false; // End setting: where play started, where the sound stops (0 = never), fade begun
const FADE = 20; // seconds of the End fade (SPEC §5)
const AHEAD = 0.6, EVERY = 0.06; // seconds of notes scheduled ahead of the clock, so a late timer does not reach the sound (SPEC §14); the clock looks each 60 ms
const running = () => S.mode === 'breathe' && S.need && !S.done; // a Breathe card is running
const sessEnd = () => sess0 + B.NEEDS[S.need].min * 60;
// The mood as the melody engine reads it: its formula's fields beside its own, the steps of this breath pattern, the scale's notes.
// The one slider also sets the speed (SPEC §15): the mood's steps × its speed for the slider's place, in whole groups.
const mood = () => { const m = MOODS[S.mood]; return { ...m, ...m.formula, id: S.mood, steps: B.steps(m.steps * speedFor(S.rate, m.formula.speedRange), S.breath, m.formula.group),
  midiNotes: SCALES[m.scale].notes, breath: S.breath }; }, scale = () => SCALES[mood().scale];
const midiOf = n => (n === -1 ? scale().ding : scale().notes[n]);

// ---------- audio ----------
function boot() {
  sound = openSound('playback'); ctx = sound.ctx; bus = makeBus(ctx);
  panGain = ctx.createGain(); panGain.connect(bus.input);
  amb = new Ambient(ctx, bus.master); amb.level(C.bg, 0); stream = new Stream(Date.now(), mood()); beat = clock(ctx, { ahead: AHEAD, every: EVERY }, tick);
  amb.load(opened ? LAYERS : [...S.amb]).then(found => { there(found); applyAmb(0.5); });
}
// The recordings of the sounds that play from the start. The others take 94 MB of memory and 5 MB of line: they come when the settings, where
// they are chosen, open the first time (also when that is before the audio is there).
let opened = false;
const allSounds = () => { opened = true; amb?.load().then(there); };
const there = found => { document.body.dataset.files = found.join(' '); };
function applyMood(sec = 3) {
  const m = mood(), t = ctx.currentTime;
  bus.tone.frequency.setTargetAtTime(m.tone, t, 0.5); panGain.gain.setTargetAtTime(m.pan, t, 0.5);
  bus.wet.gain.setTargetAtTime(m.formula.wet ?? 0.42, t, 0.5); // each mood has its own room (SPEC §15)
  stream.set(m); applyAmb(sec);
}
function applyAmb(sec = 2) { if (amb) amb.set(S.playing ? S.amb : [], sec); }
function hit(n, t, v, decay = 1, hand = false) {
  const m = mood(); // a tone field sounds on its own side of the shell: even fields left, odd fields right
  if (n === -2) tap(ctx, panGain, t, v);
  else strike(ctx, panGain, midiOf(n), t, v, { ding: n === -1, bright: m.bright, pan: n < 0 ? 0 : (n % 2 ? 1 : -1) * 0.32, attack: m.formula.attack, tapGain: m.formula.tapGain, decay });
  setTimeout(() => flash(n, hand), Math.max(0, (t - ctx.currentTime) * 1000));
  notes.push({ n, t, v }); if (notes.length > NOTES) notes.shift();
}
// The next window of the clock (engines/clock.js): the steps of the breath's cycle that fall before `to`.
function tick(from, to) {
  const cyc = B.cycle(S.breath);
  for (;;) {
    // The mood is read once for each cycle: a new speed from the slider starts at the next cycle line, never inside a bar.
    if (step === 0 || !cur) { cur = mood(); stream.set(cur); }
    const dur = cyc / cur.steps, t = cycleT + step * dur; if (t >= to) break;
    if (step === 0) { events = S.mode !== 'play' ? stream.nextCycle(S.rate) : []; breathe(cycleT); }
    // Fast steps ring shorter, so 16th notes stay clear and the 16 voices are not used up (SPEC §15).
    const tight = Math.max(0.6, Math.min(1.15, Math.sqrt(dur / 0.21))) * (cur.formula.decayScale ?? 1);
    for (const e of events) if (e.s === step) hit(e.n, Math.max(t + (e.off ?? 0), ctx.currentTime + 0.02), e.v, (e.decay ?? 1) * tight); // never in the past: a cut attack clicks
    if (++step >= cur.steps) { step = 0; cycleT += cyc; }
  }
  if (running()) { // the session end is checked here, so it never waits for a frame
    // Sleep: in the last 60 s the sound fades out, then stops (SPEC §11.3)
    if (S.need === 'sleep' && !sleepFade && ctx.currentTime >= sessEnd() - 60) { sleepFade = true;
      const g = bus.master.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, Math.max(sessEnd(), t + 0.05)); }
    if (ctx.currentTime >= sessEnd()) endSession();
  }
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
const SCREEN = { name: 'EscScreen', method: 'keepOn' };
// Start the clock's cycles again from now (a new pattern, or a new Breathe session): the guide begins with the first phase.
function restart() { step = 0; cycleT = origin = ctx.currentTime + 0.15; beat.start(cycleT); beat.fill(); }
// routine: the play button applies the Start setting (SPEC §5): sound, or sound + Breathe. See arrives with row V1.
async function play(routine = false) {
  if (!ctx) boot(); if (!await sound.wake()) return;
  rest = 0; amb.to(bus.master);
  S.playing = true; step = 0; cycleT = origin = sess0 = ctx.currentTime + 0.15; master(0.9, 0.05);
  if (running()) { sess0 -= S.held; sleepFade = false; } // a paused card goes on where it stopped; Sleep's fade starts again from now
  play0 = ctx.currentTime; fading = false; plan();
  if (routine && C.start !== 'sound') S.mode = 'breathe';
  if (routine && C.start === 'see') { S.see = true; S.hush = true; }
  applyMood(2); beat.start(cycleT); beat.fill();
  awake(true, SCREEN); render();
}
function pause() {
  if (running()) S.held = Math.max(0, ctx.currentTime - sess0);
  S.playing = false; beat.stop(); amb.set([], 0.6); stopAt = 0; fading = false; master(0, 0.25);
  rest = 1; clearTimeout(nap); nap = setTimeout(() => { if (!S.playing && rest) { rest = 2; sound.sleep(); } }, 1500); // each pause has its whole fade
  awake(false, SCREEN); render();
}
// A note of the hand while the music fades out after a pause: it gets a bus of its own, so it sounds in full and rings to its end, and the music
// goes on fading on the old one. The layers come to the new bus with the next play.
function ownBus() {
  const old = bus, m = mood(); bus = makeBus(ctx, ctx.destination, old.room); bus.tone.frequency.value = m.tone; bus.wet.gain.value = m.formula.wet ?? 0.42;
  panGain = ctx.createGain(); panGain.gain.value = m.pan; panGain.connect(bus.input);
  rest = 0; setTimeout(() => old.master.disconnect(), 2000);
}
let asked = 0, waiting = 0; // the time of the last note that asked for the audio to wake, and how many notes wait for it
async function touch(n, v = 0.8) { // a note from the pad
  if (!ctx) boot(); if (rest === 1) ownBus();
  if (ctx.state !== 'running' || rest) { // rest: the audio is on its way to sleep
    const t = asked = performance.now(); waiting++; const woke = await sound.wake(); waiting--;
    if (!woke || asked - t > 250) return; // of a long wait only the last notes sound (a chord, a roll), and not all in one heap
    rest = 0; master(0.9, 0.05);
  }
  hit(n, ctx.currentTime + 0.005, v, 1, true);
}

// ---------- screen ----------
function buildPan() {
  const pan = $('#pan');
  // The pan is the handpan of the library (lib/instruments/handpan.js, and its layout handpan.css): low notes at the bottom, left and right in
  // turn, as on the instrument. It hears fingers that come down and that slide, keys, and the click of a screen reader, and says each hit.
  for (let i = 0; i < 8; i++) { const b = document.createElement('button'); b.className = 'field sink'; b.dataset.el = 'field'; b.value = b.dataset.n = String(i); pan.append(b); }
  // The slide view is a part of the library (lib/instruments/bands.js): nine fields, the high notes at the top. It hears the fingers and the
  // keys, and says each hit; esc makes the sound, and shows the hit at the time of the sound (light() in flash()).
  const slide = $('#slide');
  for (let i = 7; i >= -1; i--) { const b = document.createElement('button'); b.className = 'band'; b.dataset.el = 'field'; b.value = b.dataset.value = String(i); slide.append(b); }
  // the user's own touch: sound first, then the vibration (engine notes never vibrate)
  const feel = (n, v) => { touch(n, v); buzz(n === -1 ? 'ding' : 'note', v); };
  // esc shows a hit at the time of its sound (flash()), so the part does not show it itself: preventDefault
  pan.addEventListener('partchange', (/** @type {CustomEvent} */ e) => { e.preventDefault(); feel(+e.detail.value, e.detail.strength); });
  dress(pan, { hit: lit });
  slide.addEventListener('partchange', (/** @type {CustomEvent} */ e) => { e.preventDefault(); feel(+e.detail.value, e.detail.strength); });
  wear(slide, { hit: lit });
  // the other buttons of a mouse play nothing, as on the pan; the part itself would play them
  slide.addEventListener('pointerdown', e => { if (e.button) e.stopPropagation(); });
}
// A note lights its tone field and its band: the light (style.css, .hit) starts again, and one line ring leaves it.
let byHand = false;
function lit(el) { if (LOOK.hit) return LOOK.hit(el, byHand); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); pulse(el); }
// what a screen reader calls a tone field: "A 3", "B flat 3"
const spoken = midi => `${NAMES[midi % 12].replace('♯', ' sharp').replace('♭', ' flat')} ${Math.floor(midi / 12) - 1}`;
function flash(n, hand = false) { if (n === -2) return; byHand = hand; strike1($('#pan'), n); light($('#slide'), n); }
// ---------- motion (SPEC §8): one-shot effects, transform and opacity only; reduced motion keeps the fades ----------
const still = matchMedia('(prefers-reduced-motion: reduce)');
function fx(el, frames, ms, easing = 'ease-out') { if (LOOK.effects) try { el?.animate(frames, { duration: ms, easing }); } catch { /* no motion */ } }
function ring(el) { // one ring of light leaves the play button
  fx(el.querySelector('.ring'), still.matches ? [{ opacity: 0.7 }, { opacity: 0 }] : [{ opacity: 0.75, transform: 'none' }, { opacity: 0, transform: 'scale(1.5)' }], 320);
}
// The note pulse (SPEC §11.4): every note, from the engine or from a touch, sends one line ring out of its tone field:
// 1.5 px white, from the field's size to 2.4 times it, opacity 0.9 to 0, 700 ms, ease-out; low motion: opacity only.
// Each note gets its own ring, so close notes on one field overlap and do not cut each other off. No vibration here.
function pulse(el) {
  if (document.hidden) return;
  const r = document.createElement('i'); r.className = 'pulse'; el.append(r);
  const { offsetWidth: w, offsetHeight: h } = el; // a band of the desktop layout is wide: its ring goes as far to the sides as up and down
  const frames = slow() ? [{ opacity: 0.9 }, { opacity: 0 }] : [{ opacity: 0.9, transform: 'none' }, { opacity: 0, transform: `scale(${w > 440 ? `${+(1 + 1.4 * h / w).toFixed(3)}, ` : ''}2.4)` }];
  try { r.animate(frames, { duration: 700, easing: 'ease-out' }).finished.then(() => r.remove(), () => r.remove()); } catch { r.remove(); }
}
function sweep(chip) { if (!still.matches) fx(chip.querySelector('.sweep i'),
  [{ opacity: 0, transform: 'translateX(-100%)' }, { opacity: 1, offset: 0.3 }, { opacity: 0, transform: 'translateX(170%)' }], 400, 'ease-in-out'); }
function breathe(t0) { // one cycle of the breath clock from t0: the ambient swell and the halo
  amb.breathe(t0, S.breath);
  const halo = $('#halo');
  for (const [t] of B.curve(S.breath).slice(0, -1)) {
    const { kind } = B.at(S.breath, t); if (kind === 'hold') continue;
    setTimeout(() => { if (S.playing) phase(halo, kind); }, Math.max(0, (t0 + t - ctx.currentTime) * 1000)); // the small form of the breath ring (lib/instruments/breath-ring.js)
  }
}
// ---------- Breathe by need (SPEC §11.3): the guide reads the one breath clock; it keeps no timer of its own ----------
// The ring is a part of the library (lib/instruments/breath-ring.js). Its frames only draw: the ring, the word, the card's name
// and the time left; at each new phase it says so, and the app vibrates (the vibration follows the Haptics setting; the
// words always show). The session end is checked in tick(), so it does not wait for a frame; a guide that fails stops nothing else.
let runs = 0; // each new run of the ring has its own number: the first phase of a run does not vibrate
const left = sec => { const s = Math.max(0, Math.ceil(sec)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const who = n => LOOK.cards ? '' : `${n.name} · `; // else the name stands in the title
function breath() { // where the breath is now, for the ring
  const n = S.need && B.NEEDS[S.need];
  // at rest: the ring rests; paused, the time left holds; at the end, the card's name
  if (!running() || !S.playing || !ctx) return { text: !n ? '' : S.done ? n.name : `${who(n)}${left(n.min * 60 - S.held)} left` };
  const t = Math.max(0, ctx.currentTime - origin), a = B.at(S.breath, t);
  return { at: a.size, key: Math.floor(t / B.cycle(S.breath)) + ':' + a.index, word: a.word, text: `${who(n)}${left(sessEnd() - ctx.currentTime)} left`, run: runs };
}
// One tap on a card starts it (and the sound, if it is off); "again" restarts the same card. Sleep turns to Night (render).
async function startNeed(id) {
  S.need = id; S.done = false; S.held = 0; sleepFade = false; runs++;
  if (!S.playing) { S.breath = B.NEEDS[id].pattern; await play(); return; }
  S.breath = B.NEEDS[id].pattern; applyMood(1); master(0.9, 0.5);
  sess0 = ctx.currentTime + 0.15; restart(); render(); // sess0 first: restart() runs tick(), which checks the session end
}
// A tap on the ring, or leaving Breathe: back to the cards; the music goes back to Settle and any Sleep fade is undone.
function stopNeed() {
  const was = S.need; S.need = null; S.done = false; S.held = 0; runs++;
  if (sleepFade && S.playing) master(0.9, 0.5); sleepFade = false;
  if (was) setPattern(B.DEFAULT);
}
function setPattern(id) { // the breath pattern now: the melody and the guide restart their cycles from it
  const moved = id !== S.breath; S.breath = id;
  if (moved && ctx) { applyMood(1); if (S.playing) { restart(); runs++; } }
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
function look(t = now(), played = notes) {
  let size = 0.5;
  if (S.playing) { const s = B.at(S.breath, Math.max(0, t - origin)).size; size = running() ? s : 0.5 + (s - 0.5) * DEPTH; }
  return { t, size, c: colours(C.colour, S.mood).c, notes: played, speed: slow() ? 0.5 : 1, drift: !slow(), scene: LOOK.scenes[C.scene] ? C.scene : sceneFor(C.scene, MOODS[S.mood].scene) };
}
// See: the eye hides the controls and starts the scene; a tap brings them back and stops it (the last frame fades out,
// style.css); with auto-hide the controls fade again 5 s after the last touch and the scene runs again. The body is a part of
// the library (lib/hidden-controls.js): it hears the touches and counts the seconds, render() writes what it reads.
function see(on) { S.see = on; S.hush = on && !LOOK.stay(); render(); if (on && !S.hush) stay(document.body); buzz(on ? 'on' : 'off'); }
// ---------- Settings sheet (SPEC §11.2), opened from the settings button. Every saved setting is saved at once. ----------
// Order: sounds · pace of change · colour · scene, then "More" unfolds: pad, haptics, stop after, play starts, motion,
// auto-hide in See. The sounds, the pace and the pad stay in S (not saved), as on the home screen before.
const LABEL = { start: { sound: 'Sound', breathe: '+ Breathe', see: '+ See' }, haptics: { off: 'Off', light: 'Light', full: 'Full' },
  scene: { mood: 'Mood', tide: 'Tide', rings: 'Rings', light: 'Light', wind: 'Wind', ink: 'Ink', drift: 'Drift', ...LOOK.scenes }, motion: { normal: 'Normal', low: 'Low' },
  autohide: { true: 'On, 5 s', false: 'Off' } };
// The Colour setting is a grid of swatches (SPEC §11.5): each palette's gradient, its name under it. Follow mood shows the
// ring of colours of the approved mock-up (docs/archive/2026-12-20-mock-simplify/mock.html).
const swatch = c => `linear-gradient(135deg,${c.join(',')})`;
const MOOD_SW = 'conic-gradient(#2a7fd0,#35c48e,#ff9a4a,#e8457a,#6a2c91,#2a7fd0)';
let written = () => {}; // the rows of the settings say what is chosen
function buildSheet(chip, key) {
  const sheet = $('#sheet'), lists = { colour: '#sColour', scene: '#sScene', haptics: '#sHaptics', end: '#sEnd', start: '#sStart', motion: '#sMotion', autohide: '#sHide' };
  for (const [k, sel] of Object.entries(lists)) for (const v of CHOICES[k]) {
    const text = k === 'end' ? (v ? v + ' min' : 'Off')
      : k === 'colour' ? (v === 'mood' ? 'Mood' : PALETTES[v].name) : LABEL[k][v];
    chip($(sel), 'k', k, text); const b = $(sel).lastChild; b.dataset.v = String(v);
    if (k === 'colour') b.insertAdjacentHTML('afterbegin', LOOK.swatch(v, PALETTES, MOODS) ?? `<i class="sw" style="background:${v === 'mood' ? MOOD_SW : swatch(PALETTES[v].c)}"></i>`);
  }
  for (const [v, text] of [['circle', 'Tap'], ['slide', 'Slide']]) chip($('#sPad'), 'pad', v, text);
  $('#sPad').addEventListener('partchange', e => { S.layout = key(e, 'pad'); render(); buzz('tap'); });
  // "More" unfolds below its row: the rows slide down and fade in, 320 ms; folding fades them out. No size is animated.
  const more = $('#more'), box = $('#moreBox');
  let fold = null; // the box folds: this motion ends it
  let moving = false, cut = false; // the scroll to More runs; the close of the sheet stopped it
  const toMore = () => { const top = Math.min(more.offsetTop - 12, sheet.scrollHeight - sheet.clientHeight); moving = 'onscrollend' in sheet && Math.abs(top - sheet.scrollTop) > 1;
    sheet.scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' }); };
  sheet.addEventListener('scrollend', () => { moving = false; });
  more.addEventListener('click', () => { moved();
    const open = more.getAttribute('aria-expanded') !== 'true'; more.setAttribute('aria-expanded', String(open)); more.classList.toggle('on', open); buzz(open ? 'on' : 'off');
    const frames = still.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }];
    if (open) { // opened again while it folds: it unfolds from where it is
      if (fold) { const { opacity, transform } = getComputedStyle(box); frames[0] = still.matches ? { opacity: +opacity } : { opacity: +opacity, transform }; const was = fold; fold = null; was.cancel(); }
      box.hidden = false; fx(box, frames, 320); toMore(); return; }
    try { const own = fold = box.animate([...frames].reverse(), { duration: 200, easing: 'ease-in' }), end = () => { if (fold === own) { fold = null; box.hidden = true; } }; own.finished.then(end, end); }
    catch { box.hidden = true; }
  });
  if (LOOK.rows) { more.hidden = true; box.hidden = false; written = rows(sheet); sheet.addEventListener('click', e => { if (over(e).closest('.set > button')) { moved(); buzz('tap'); } }); }
  for (const where of [sheet, $('[data-slot=sounds]')]) where.addEventListener('partchange', (/** @type {CustomEvent} */ e) => { if ('tick' in e.detail) buzz('step'); }); // a slider came into another tenth (lib/slider.js)
  sheet.addEventListener('partchange', e => {
    if ('tick' in e.detail) return;
    const k = key(e, 'k'); if (!k) return;
    const v = CHOICES[k].find(x => String(x) === key(e, 'v')); C[k] = v; keep();
    if (k === 'haptics') setLevel(v); // the tap below already feels the new level
    if (k === 'end') plan();
    render(); buzz('tap');
  });
  // A native dialog of the library (lib/sheet.js): a tap on the settings button opens it, done and a tap beside it close it, and
  // the focus stays in it and goes back. Each way out calls shut() in the same tap, so the motion does not wait for the `close`
  // event. The listener is on the sheet itself: iOS gives no click to a place that only the document listens for. The browser
  // goes to the top of a dialog that it opens: the last listener of the same tap puts the place back. closedby="none" in
  // index.html leaves the back button of Android alone (it leaves the app, as before); with it Escape is the app's to hear.
  const told = open => { moved(); document.body.classList.toggle('sheet', open); sheet.setAttribute('aria-hidden', !open); $('#menu').setAttribute('aria-expanded', open); $('#menu').classList.toggle('on', open); buzz(open ? 'open' : 'close'); };
  $('#menu').addEventListener('click', () => { told(true); if (LOOK.sounds === 'sheet') allSounds(); const y = sheet.scrollTop; addEventListener('click', () => { sheet.scrollTop = y; }, { once: true }); });
  const shut = () => { if (!document.body.classList.contains('sheet')) return; cut = moving; told(false); void sheet.offsetWidth; stay(document.body); }; // offsetWidth: the motion begins before the dialog leaves the top layer, or the sheet waits 2 frames
  sheet.addEventListener('click', e => { if (e.target.closest('#done')) shut(); });
  $('#privacy').addEventListener('click', () => buzz('tap')); // the browser opens it: a new tab on the web, the phone's browser from the app
  sheet.addEventListener('cancel', shut); // a tap on the scrim
  sheet.addEventListener('close', () => { shut(); if (cut) toMore(); }); // the browser stops a scroll in a dialog that closes: it goes on
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.open) { shut(); sheet.close(); } });
}
function endSession() { // the ring rests and shows "again"; the sound continues on Settle, except Sleep, which stops
  S.done = true; S.held = 0; runs++;
  if (S.need === 'sleep') { sleepFade = false; pause(); } else setPattern(B.DEFAULT);
  render();
}
const rateWord = r => (r < 0.2 ? 'still' : r < 0.45 ? 'unhurried' : r < 0.7 ? 'moving' : 'restless');
const bgWord = v => (v === 0 ? 'off' : v < 35 ? 'faint' : v < 60 ? 'soft' : v < 85 ? 'present' : 'full');
// Write only new words: a slider calls render() for each step, and the library looks again at each part that is written in.
const say = (sel, w) => { const el = $(sel); if (LOOK.say) LOOK.say(el, w, !ready); else if (el.textContent !== w) el.textContent = w; };
const word = (id, w) => { say(`#${id}Word`, w); set($('#' + id), 'aria-valuetext', w); }; // of a slider: for the eye and for a screen reader
function render() {
  const m = mood(), b = document.body;
  b.dataset.mood = S.mood; b.dataset.mode = S.mode; b.dataset.layout = S.layout; b.classList.toggle('playing', S.playing);
  b.classList.toggle('see', S.see); b.classList.toggle('hush', S.see && S.hush); $('#eye').classList.toggle('on', S.see);
  b.toggleAttribute('data-armed', S.see); b.toggleAttribute('data-hidden', S.see && S.hush); C.autohide ? set(b, 'data-after', 5) : b.removeAttribute('data-after'); // for lib/hidden-controls.js
  $('#eye').setAttribute('aria-pressed', String(S.see)); set($('#go'), 'aria-label', LOOK.play[+S.playing]);
  const on = LOOK.shown(S); vis?.run(!!on, S.playing && on !== 'still'); // SPEC §11.4: the scene runs only in See with the controls hidden; paused, one still frame
  // Colour (SPEC §11.5): the mood's palette, or one palette; Sleep's card: Night. Four slots --c1 to --c4 take c[i % c.length];
  // --b1, --b2 are the palette's own base. The colours cross-fade (style.css).
  const col = colours(S.mode === 'breathe' && S.need === 'sleep' ? 'night' : C.colour, S.mood);
  slots(col.c).forEach((c, i) => b.style.setProperty('--c' + (i + 1), c)); col.b.forEach((c, i) => b.style.setProperty('--b' + (i + 1), c));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', col.b[0]);
  const ask = S.mode === 'breathe', head = ask ? 'need' : S.mood; // Breathe asks one question
  if (LOOK.say) say('#title', ask ? (LOOK.cards && S.need ? B.NEEDS[S.need].name : 'What do you need?') : m.title.join(' ')); else if (shownMood !== head) $('#title').innerHTML = ask ? 'What do you <i>need?</i>' : `${m.title[0]} <i>${m.title[1]}</i>`;
  b.dataset.need = S.need ? (S.done ? 'done' : 'run') : '';
  if (ready && shownMood !== head) fx($('#title'), still.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 300);
  shownMood = head; say('#sub', `${m.scale} · ${scale().kind}`);
  say('#ding span', NAMES[scale().ding % 12]); $$('#pan .field').forEach((x, i) => set(x, 'aria-label', spoken(scale().notes[i])));
  $$('#slide .band').forEach(x => set(x, 'aria-label', spoken(midiOf(+x.dataset.value))));
  word('rate', rateWord(S.rate)); word('bg', bgWord(C.bg));
  if (!S.playing) phase($('#halo'), null);
  const mark = (x, on, state = 'aria-checked') => { x.classList.toggle('on', on); set(x, state, on); }; // set: only when it is another value
  const select = (x, on, state) => { const was = x.classList.contains('on'); mark(x, on, state); if (on && !was && ready) sweep(x); };
  $$('#moods button').forEach(x => select(x, x.dataset.mood === S.mood));
  $$('#amb button').forEach(x => select(x, S.amb.has(x.dataset.amb), 'aria-pressed'));
  $$('#sheet button[data-k]').forEach(x => select(x, String(C[x.dataset.k]) === x.dataset.v));
  $$('#sPad button').forEach(x => select(x, x.dataset.pad === S.layout));
  follow($('#guide'), breath); // a ring at rest looks now; one that runs goes on
  const modes = [...$$('#mode button')];
  modes.forEach(x => mark(x, x.dataset.mode === S.mode));
  $('#mode').style.setProperty('--n', modes.length); $('#mode').style.setProperty('--i', modes.findIndex(x => x.dataset.mode === S.mode));
  written(); LOOK.drawn(S, C);
}
// A double tap. When a tap moved something (the sheet, More, a card), another control can stand under the finger: a second tap at that place within
// 0.35 s is not for it. The same control hears each tap.
let tapped = null, before = null; // the last click of a finger; the one that moved something
const moved = () => { before = tapped; };
function guard() {
  const on = e => over(e).closest?.('button'), listen = (el, ev, hear) => el.addEventListener(ev, hear, true);
  let second = null; // what `before` was on, while the finger that is down makes a second tap
  // not for the control that is there now. Asked again when the finger lifts: the place can change under it
  const stop = e => { if (!second || on(e) === second.on) return false; e.preventDefault(); e.stopImmediatePropagation(); return true; };
  listen(window, 'pointerdown', e => { const b = before; second = b && performance.now() - b.t < 350 && Math.hypot(e.clientX - b.x, e.clientY - b.y) < 20 ? b : null; stop(e); });
  listen(window, 'mousedown', stop);
  $$('input').forEach(x => listen(x, 'touchstart', stop)); // a slider moves by the touch itself
  listen(window, 'click', e => { if (e.detail && stop(e)) return; tapped = e.detail ? { t: performance.now(), x: e.clientX, y: e.clientY, on: on(e) } : null; }); // detail 0: a key or a screen reader
}
function init() {
  guard();
  const moods = $('#moods');
  const chip = (row, key, val, text) => { const b = document.createElement('button'); b.className = 'raise'; b.dataset.el = 'item'; b.dataset[key] = val; b.textContent = text;
    b.insertAdjacentHTML('beforeend', '<i class="sweep"><i></i></i><i class="reach"></i>'); row.append(b); };
  for (const [k, m] of Object.entries(MOODS)) chip(moods, 'mood', k, m.name);
  const ambRow = $('#amb');
  for (const n of LAYERS) chip(ambRow, 'amb', n, n[0].toUpperCase() + n.slice(1));
  // The rows of chips and the mode bar are choices of the library (lib/choice.js): partchange comes before the change, and
  // render() draws the new one. A tap on the one that is chosen changes nothing, so it sends none; it still vibrates.
  const key = (e, k) => e.detail.item.dataset[k];
  document.documentElement.addEventListener('click', e => { if (over(e).closest?.('[role=radio][aria-checked=true]')) buzz('tap'); }, true); // below the document: lib/hidden-controls.js stops a click there
  ambRow.addEventListener('partchange', e => { const n = key(e, 'amb'); S.amb.has(n) ? S.amb.delete(n) : S.amb.add(n); applyAmb(1.5); render(); buzz(S.amb.has(n) ? 'on' : 'off'); });
  buildPan();
  // Breathe by need (SPEC §11.3): four cards; one tap starts one. No pattern names, no length choice.
  const needs = $('#needs');
  for (const id of B.NEED_ORDER) { const n = B.NEEDS[id], b = document.createElement('button'); b.className = 'need raise'; b.dataset.need = id;
    b.innerHTML = `<b>${n.name}</b><span>${n.line}</span><em>${n.min} min</em>`; needs.append(b); }
  needs.addEventListener('click', e => { const id = e.target.closest('button')?.dataset.need; if (!id) return; moved(); buzz('tap'); startNeed(id); });
  $('#gring').addEventListener('click', () => { if (!S.need) return; moved(); buzz('tap'); stopNeed(); render(); });
  $('#guide').addEventListener('partchange', () => buzz('phase')); // a new phase of the breath
  $('#again').addEventListener('click', () => { if (!S.need) return; moved(); buzz('tap'); startNeed(S.need); });
  moods.addEventListener('partchange', e => { S.mood = key(e, 'mood'); if (ctx) applyMood(); render(); buzz('tap'); });
  $('#mode').addEventListener('partchange', e => { S.mode = key(e, 'mode');
    if (LOOK.stay()) S.see = S.hush = false;
    stopNeed(); // Breathe always opens on the four cards; leaving it ends a card
    render(); buzz('state'); });
  // slider: the library writes its place, --at (lib/slider.js), says each tenth that is crossed, and that a finger holds it (
  // data-ticks, data-held). The thumb grows and the fill glows while held (front/parts.css); the vibration of a tenth is in the listener of the sheet
  const bind = (input, on) => input.addEventListener('input', () => { on(+input.value); render(); });
  bind($('#rate'), v => { S.rate = v / 100; });
  // Background (SPEC §14): one level for all ambient layers; saved
  bind($('#bg'), v => { C.bg = v; keep(); amb?.level(v); });
  $('#next').addEventListener('click', () => { stream?.skip(); buzz('tap'); });
  // while the music plays the system can take the audio (a phone call): then the tap brings it back, and the one after it pauses
  $('#go').addEventListener('click', () => { const was = S.playing && ctx.state === 'running'; was ? pause() : S.playing ? sound.wake() : play(true); buzz(was ? 'pause' : 'play'); ring($('#go')); });
  // See (SPEC §7): the eye turns it on and off. While the controls are hidden, a tap anywhere brings them back; in See,
  // a tap on a spot with no control hides them again. Every touch in See restarts the auto-hide.
  $('#eye').addEventListener('partchange', (/** @type {CustomEvent} */ e) => see(e.detail.on)); // a button of the library with two states (lib/button.js): aria-pressed
  // (lib/hidden-controls.js; data-keep in index.html marks the pan, the slide view, the sheet and its scrim.) With the sheet open the controls stay.
  document.body.addEventListener('partchange', (/** @type {CustomEvent} */ e) => { if (e.target !== document.body) return;
    if (e.detail.by === 'time' && document.body.classList.contains('sheet')) return e.preventDefault();
    S.hush = e.detail.hidden; render(); });
  if (LOOK.sounds === 'side') { const side = $('[data-slot=sounds]'); side.append(...$$('[data-in=sounds]')); side.hidden = false; }
  buildSheet(chip, key);
  // press and release: the pressed control sinks; it springs back on release (front/parts.css)
  const held = new Map();
  addEventListener('pointerdown', e => { const b = over(e).closest?.('button, a'); if (b) { b.classList.add('down'); held.set(e.pointerId, b); } }, true);
  for (const ev of /** @type {const} */ (['pointerup', 'pointercancel'])) addEventListener(ev, e => { held.get(e.pointerId)?.classList.remove('down'); held.delete(e.pointerId); }, true);
  // a browser lets the audio begin when a finger lifts, not when it comes down: the note of the first touch waits for that
  for (const ev of ['pointerup', 'touchend']) addEventListener(ev, () => { if (waiting) sound.wake(); }, true);
  try { vis = new Visual($('#scene'), look, LOOK.visual); } catch { /* no canvas: the sound goes on */ }
  // The browser can put the values of before a reload into the sliders, before this script or after it (Back): the app's own values are the right ones
  const own = () => { $('#bg').value = C.bg; $('#rate').value = Math.round(S.rate * 100); };
  own(); addEventListener('pageshow', () => { own(); sync(document.body); });
  LOOK.start({ S, C, MOODS, PALETTES, slow, buzz, see, render, sounds: allSounds, draw: () => vis?.draw() });
  render(); mount(); ready = true;
  console.log('release: page ready'); // the first screen is drawn (scripts/release/smoke.sh reads it)
  void document.body.offsetWidth; document.body.classList.remove('boot'); // from here on the colours cross-fade
}
// A page from a cache that is older than this file has not the parts that this file listens to (data-ticks is of lib/slider.js): ask for
// it again, one time. When the server's own cache still gives the old one, ask with an address that no cache knows, one time too.
const old = !$('[data-ticks]') && location.search !== '?new';
if (old) /** @type {PerformanceNavigationTiming} */ (performance.getEntriesByType('navigation')[0])?.type === 'reload' ? location.replace('?new') : location.reload();
else { init(); if (location.search === '?new') history.replaceState(null, '', location.pathname); }
if (new URLSearchParams(location.search).get('capture') === '1') import('./capture.js').then(m => m.start({ S, vis, look, mood, render, ahead: AHEAD })); // a recording tool
