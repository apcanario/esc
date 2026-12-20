import { SCALES, NAMES, makeBus, strike, tap } from './pan.js';
import { Stream } from './gen.js';
import { Ambient, LAYERS } from './ambient.js';
import { MOODS } from './moods.js';
import { buzz } from './haptic.js';
import * as B from './breath.js';

const $ = s => document.querySelector(s);
// len: Breathe session length in minutes, 0 = open. sound: Breathe's sound on or off. vibrate: the guide's vibration at each
// phase change (SPEC §4); the Breath settings of row S1 will set breath, len and vibrate.
const S = { breath: B.DEFAULT, mood: 'calm', mode: 'listen', layout: 'circle', rate: 0.3, playing: false, amb: new Set(['waves', 'rain']),
  len: 3, sound: true, vibrate: true };
let ctx, bus, panGain, amb, stream, timer, step = 0, cycleT = 0, events = [], wake, ready = false, shownMood;
let origin = 0, sess0 = 0; // the clock time where the current pattern's cycles start, and where the Breathe session started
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
}
// Start the clock's cycles again from now (a new pattern, or a new Breathe session): the guide begins with the first phase.
function restart() { step = 0; cycleT = origin = ctx.currentTime + 0.15; tick(); }
async function play() {
  if (!ctx) await boot(); await ctx.resume();
  S.playing = true; step = 0; cycleT = origin = sess0 = ctx.currentTime + 0.15; bus.master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.05);
  applyMood(2); timer = setInterval(tick, 60); tick();
  try { wake = await navigator.wakeLock?.request('screen'); } catch { /* screen may dim */ }
  render();
}
function pause() {
  S.playing = false; clearInterval(timer); amb.set([], 0.6); bus.master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
  setTimeout(() => !S.playing && ctx.suspend(), 1500); wake?.release?.(); render();
}
async function touch(n, v = 0.8) { // a note from the pad
  if (!ctx) await boot(); if (ctx.state !== 'running') { await ctx.resume(); bus.master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.05); }
  hit(n, ctx.currentTime + 0.005, v);
}

// ---------- screen ----------
const fields = [];
function buildPan() {
  const pan = $('#pan');
  for (let i = 0; i < 8; i++) { // low notes at the bottom, left and right in turn, as on the instrument
    const a = (Math.floor(i / 2) + 0.5) * 45 * (i % 2 ? 1 : -1) * Math.PI / 180;
    const b = document.createElement('button'); b.className = 'field sink'; b.dataset.n = i; b.innerHTML = '<i class="ring"></i>';
    b.style.left = 50 + 35 * Math.sin(a) + '%'; b.style.top = 50 + 35 * Math.cos(a) + '%';
    pan.append(b); fields[i] = b;
  }
  const slide = $('#slide');
  for (let i = 7; i >= -1; i--) { const d = document.createElement('div'); d.className = 'band'; d.dataset.n = i; d.innerHTML = '<i class="ring"></i>'; slide.append(d); }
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
  for (const el of els) { if (!el) continue; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); ring(el); }
  if (n !== -2) fx(document.querySelectorAll('#bokeh b')[(n + 1) % 7], [{ opacity: 0.55 }, { opacity: 0.95, offset: 0.25 }, { opacity: 0.55 }], 320);
}
// ---------- motion (SPEC §8): one-shot effects, transform and opacity only; reduced motion keeps the fades ----------
const still = matchMedia('(prefers-reduced-motion: reduce)');
function fx(el, frames, ms, easing = 'ease-out') { try { el?.animate(frames, { duration: ms, easing }); } catch { /* no motion */ } }
function ring(el) { // one ring of light leaves a pad field, a band or the play button
  const r = el.querySelector('.ring'), band = el.classList.contains('band');
  fx(r, still.matches ? [{ opacity: 0.7 }, { opacity: 0 }] : [{ opacity: 0.75, transform: 'none' }, { opacity: 0, transform: band ? 'scale(1.04,1.3)' : 'scale(1.5)' }], 320);
}
function sweep(chip) { if (!still.matches) fx(chip.querySelector('.sweep i'),
  [{ opacity: 0, transform: 'translateX(-100%)' }, { opacity: 1, offset: 0.3 }, { opacity: 0, transform: 'translateX(170%)' }], 400, 'ease-in-out'); }
function breathe(t0) { // one cycle of the breath clock from t0: the ambient swell, the halo and the pill
  amb.breathe(t0, S.breath);
  const halo = $('#halo'), pill = $('#breath');
  for (const [t] of B.curve(S.breath).slice(0, -1)) {
    const { kind } = B.at(S.breath, t); if (kind === 'hold') continue;
    setTimeout(() => { if (!S.playing) return; halo.className = kind; if (S.mode !== 'breathe') pill.textContent = 'breathe ' + kind; }, Math.max(0, (t0 + t - ctx.currentTime) * 1000));
  }
}
// ---------- Breathe (SPEC §4): the guide reads the one breath clock; it keeps no timer of its own ----------
// The frame loop only draws: ring, word, count, the time left in the pill, and the vibration at each phase change.
// The session end is checked in tick(), so it does not wait for a frame; a guide that fails stops nothing else.
let raf = 0, lastKey = null, shownLeft = '';
const clockText = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pace = () => `${+(60 / B.cycle(S.breath)).toFixed(1)} breaths · min`;
function guide() {
  raf = 0;
  try {
    const ring = $('#guide .gring'), word = $('#gword'), count = $('#gcount');
    if (S.mode !== 'breathe' || !S.playing || !ctx) { // at rest: the pattern's name and phases
      lastKey = null; shownLeft = ''; ring.style.transform = 'scale(.5)';
      const p = B.pattern(S.breath); word.textContent = p.name; count.textContent = p.phases.map(x => x.kind + ' ' + x.sec).join(' · ');
      return;
    }
    const t = Math.max(0, ctx.currentTime - origin), a = B.at(S.breath, t), key = Math.floor(t / B.cycle(S.breath)) + ':' + a.index;
    ring.style.transform = `scale(${(0.5 + 0.5 * a.size).toFixed(4)})`;
    if (key !== lastKey) { if (lastKey !== null && S.vibrate) buzz('phase'); lastKey = key; word.textContent = a.word; }
    if (count.textContent !== String(a.count)) count.textContent = a.count;
    const run = Math.max(0, ctx.currentTime - sess0), left = S.len ? clockText(Math.max(0, S.len * 60 - run) + 0.999) + ' left' : clockText(run);
    if (left !== shownLeft) { shownLeft = left; $('#breath').textContent = left; }
  } catch { return; }
  raf = requestAnimationFrame(guide);
}
function endSession() { // the guide stops, the state returns to Listen, the sound continues (and comes back if it was off)
  S.mode = 'listen'; applyMood(3); render();
}
const rateWord = r => (r < 0.2 ? 'still' : r < 0.45 ? 'unhurried' : r < 0.7 ? 'moving' : 'restless');
function render() {
  const m = mood(), b = document.body;
  b.dataset.mood = S.mood; b.dataset.mode = S.mode; b.dataset.layout = S.layout; b.classList.toggle('playing', S.playing);
  m.bg.forEach((c, i) => b.style.setProperty('--c' + (i + 1), c));
  $('#title').innerHTML = `${m.title[0]} <i>${m.title[1]}</i>`;
  if (ready && shownMood !== S.mood) fx($('#title'), still.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 300);
  shownMood = S.mood; $('#sub').textContent = `${m.scale} · ${scale().kind}`;
  $('#ding span').textContent = NAMES[scale().ding % 12]; $('#rateWord').textContent = rateWord(S.rate);
  if (!S.playing || S.mode !== 'breathe') shownLeft = '';
  if (!S.playing) { $('#breath').textContent = pace(); $('#halo').className = ''; }
  else if (S.mode !== 'breathe' && /:/.test($('#breath').textContent)) { // back from Breathe: the pill shows the phase again
    const a = B.at(S.breath, Math.max(0, ctx.currentTime - origin)); $('#breath').textContent = 'breathe ' + (a.kind === 'out' || (a.kind === 'hold' && a.size < 0.5) ? 'out' : 'in'); }
  const select = (x, on) => { const was = x.classList.contains('on'); x.classList.toggle('on', on); if (on && !was && ready) sweep(x); };
  document.querySelectorAll('#moods button').forEach(x => select(x, x.dataset.mood === S.mood));
  document.querySelectorAll('#amb button').forEach(x => select(x, S.amb.has(x.dataset.amb)));
  document.querySelectorAll('#pats button').forEach(x => select(x, x.dataset.pat === S.breath));
  document.querySelectorAll('#lens button[data-len]').forEach(x => select(x, +x.dataset.len === S.len));
  select($('#sound'), S.sound);
  if (!raf) guide();
  const modes = [...document.querySelectorAll('#mode button')];
  modes.forEach(x => x.classList.toggle('on', x.dataset.mode === S.mode));
  $('#mode').style.setProperty('--n', modes.length); $('#mode').style.setProperty('--i', modes.findIndex(x => x.dataset.mode === S.mode));
  $('#layout').textContent = S.layout === 'circle' ? 'Slide' : 'Circle';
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
  pats.addEventListener('click', e => { const id = key(e, 'pat'); if (!id) return; const moved = id !== S.breath; S.breath = id;
    if (moved && ctx) { applyMood(1); if (S.playing) { restart(); lastKey = null; } } render(); buzz('tap'); });
  lens.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'sound') { S.sound = !S.sound; if (ctx) applyMood(2); render(); buzz(S.sound ? 'on' : 'off'); return; }
    S.len = +b.dataset.len; render(); buzz('tap'); });
  moods.addEventListener('click', e => { const k = key(e, 'mood'); if (!k) return; S.mood = k; if (ctx) applyMood(); render(); buzz('tap'); });
  $('#mode').addEventListener('click', e => { const k = key(e, 'mode'); if (!k) return; const moved = k !== S.mode; S.mode = k;
    if (moved && k === 'breathe') { if (!S.playing) play(); else { restart(); sess0 = origin; lastKey = null; } } // a new session starts with an in
    if (moved && ctx) applyMood(2); // sound off in Breathe fades out; leaving Breathe brings it back
    render(); buzz(moved ? 'state' : 'tap'); });
  $('#layout').addEventListener('click', () => { S.layout = S.layout === 'circle' ? 'slide' : 'circle'; render(); buzz('tap'); });
  // slider: the thumb grows and the fill glows while held; one short vibration for each 10 % crossed
  const slider = $('#slider'); let tenth = Math.floor($('#rate').value / 10);
  $('#rate').addEventListener('input', e => { const v = +e.target.value; S.rate = v / 100; slider.style.setProperty('--p', v + '%'); render();
    if (Math.floor(v / 10) !== tenth) { tenth = Math.floor(v / 10); buzz('step'); } });
  $('#rate').addEventListener('pointerdown', () => slider.classList.add('held'));
  $('#next').addEventListener('click', () => { stream?.skip(); buzz('tap'); });
  $('#go').addEventListener('click', () => { const was = S.playing; was ? pause() : play(); buzz(was ? 'pause' : 'play'); ring($('#go')); });
  // press and release: the pressed control sinks; it springs back on release (style.css)
  const held = new Map();
  addEventListener('pointerdown', e => { const b = e.target.closest?.('button'); if (b) { b.classList.add('down'); held.set(e.pointerId, b); } }, true);
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { held.get(e.pointerId)?.classList.remove('down'); held.delete(e.pointerId); slider.classList.remove('held'); }, true);
  document.addEventListener('visibilitychange', async () => { if (S.playing && document.visibilityState === 'visible') try { wake = await navigator.wakeLock?.request('screen'); } catch {} });
  render(); ready = true;
}
init();
