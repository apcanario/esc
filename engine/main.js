import { SCALES, NAMES, makeBus, strike, tap } from './pan.js';
import { Stream } from './gen.js';
import { Ambient, LAYERS } from './ambient.js';
import { MOODS } from './moods.js';

const BREATH = 10;            // seconds per breath cycle = 6 breaths a minute
const $ = s => document.querySelector(s);
const S = { mood: 'calm', mode: 'listen', layout: 'circle', rate: 0.3, playing: false, amb: new Set(['waves', 'rain']) };
let ctx, bus, panGain, amb, stream, timer, step = 0, cycleT = 0, events = [], wake;
const mood = () => MOODS[S.mood], scale = () => SCALES[mood().scale];
const midiOf = n => (n === -1 ? scale().ding : scale().notes[n]);

// ---------- audio ----------
async function boot() {
  ctx = new AudioContext({ latencyHint: 'playback' }); bus = makeBus(ctx);
  panGain = ctx.createGain(); panGain.connect(bus.input);
  amb = new Ambient(ctx, bus.pre, BREATH); stream = new Stream(Date.now(), mood());
  amb.load().then(found => { document.body.dataset.files = found.join(' '); applyAmb(0.5); });
}
function applyMood(sec = 3) {
  const m = mood(), t = ctx.currentTime;
  bus.tone.frequency.setTargetAtTime(m.tone, t, 0.5); panGain.gain.setTargetAtTime(m.pan, t, 0.5);
  stream.set(m); applyAmb(sec);
}
function applyAmb(sec = 2) { if (amb) amb.set(S.playing ? S.amb : [], sec); }
function hit(n, t, v) {
  if (n === -2) tap(ctx, panGain, t, v); else strike(ctx, panGain, midiOf(n), t, v, { ding: n === -1, bright: mood().bright });
  setTimeout(() => flash(n), Math.max(0, (t - ctx.currentTime) * 1000));
}
function tick() {
  const m = mood(), dur = BREATH / m.steps;
  while (cycleT + step * dur < ctx.currentTime + 0.3) {
    if (step === 0) { events = S.mode === 'listen' ? stream.nextCycle(S.rate) : []; breathe(cycleT); }
    const t = cycleT + step * dur;
    for (const e of events) if (e.s === step) hit(e.n, t + (e.s ? Math.random() * 0.024 : 0), e.v);
    if (++step >= m.steps) { step = 0; cycleT += BREATH; }
  }
}
async function play() {
  if (!ctx) await boot(); await ctx.resume();
  S.playing = true; step = 0; cycleT = ctx.currentTime + 0.15; bus.master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.05);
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
    const b = document.createElement('button'); b.className = 'field sink'; b.dataset.n = i;
    b.style.left = 50 + 35 * Math.sin(a) + '%'; b.style.top = 50 + 35 * Math.cos(a) + '%';
    pan.append(b); fields[i] = b;
  }
  const slide = $('#slide');
  for (let i = 7; i >= -1; i--) { const d = document.createElement('div'); d.className = 'band'; d.dataset.n = i; slide.append(d); }
  pan.addEventListener('pointerdown', e => { const n = e.target.dataset.n; if (n !== undefined) { e.preventDefault(); touch(+n); } });
  const last = new Map();
  const at = e => { const el = document.elementFromPoint(e.clientX, e.clientY), n = el?.dataset?.n;
    if (el?.classList.contains('band') && last.get(e.pointerId) !== n) { last.set(e.pointerId, n); touch(+n, 0.75); } };
  slide.addEventListener('pointerdown', e => { e.preventDefault(); at(e); });
  slide.addEventListener('pointermove', e => { if (last.has(e.pointerId)) at(e); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) slide.addEventListener(ev, e => last.delete(e.pointerId));
}
function flash(n) {
  const els = n === -2 ? [] : [n === -1 ? $('#ding') : fields[n], document.querySelector(`.band[data-n="${n}"]`)];
  for (const el of els) { if (!el) continue; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
}
function breathe(t0) {
  const wait = Math.max(0, (t0 - ctx.currentTime) * 1000), halo = $('#halo'), pill = $('#breath');
  setTimeout(() => { if (!S.playing) return; halo.className = 'in'; pill.textContent = 'breathe in'; }, wait);
  setTimeout(() => { if (!S.playing) return; halo.className = 'out'; pill.textContent = 'breathe out'; }, wait + BREATH * 400);
}
const rateWord = r => (r < 0.2 ? 'still' : r < 0.45 ? 'unhurried' : r < 0.7 ? 'moving' : 'restless');
function render() {
  const m = mood(), b = document.body;
  b.dataset.mood = S.mood; b.dataset.mode = S.mode; b.dataset.layout = S.layout; b.classList.toggle('playing', S.playing);
  m.bg.forEach((c, i) => b.style.setProperty('--c' + (i + 1), c));
  $('#title').innerHTML = `${m.title[0]} <i>${m.title[1]}</i>`; $('#sub').textContent = `${m.scale} · ${scale().kind}`;
  $('#ding').textContent = NAMES[scale().ding % 12]; $('#rateWord').textContent = rateWord(S.rate);
  if (!S.playing) { $('#breath').textContent = '6 breaths · min'; $('#halo').className = ''; }
  document.querySelectorAll('#moods button').forEach(x => x.classList.toggle('on', x.dataset.mood === S.mood));
  document.querySelectorAll('#amb button').forEach(x => x.classList.toggle('on', S.amb.has(x.dataset.amb)));
  document.querySelectorAll('#mode button').forEach(x => x.classList.toggle('on', x.dataset.mode === S.mode));
  $('#layout').textContent = S.layout === 'circle' ? 'Slide' : 'Circle';
}
function init() {
  const moods = $('#moods');
  for (const [k, m] of Object.entries(MOODS)) { const b = document.createElement('button'); b.className = 'raise'; b.dataset.mood = k; b.textContent = m.name; moods.append(b); }
  const ambRow = $('#amb');
  for (const n of LAYERS) { const b = document.createElement('button'); b.className = 'raise'; b.dataset.amb = n; b.textContent = n[0].toUpperCase() + n.slice(1); ambRow.append(b); }
  ambRow.addEventListener('click', e => { const n = e.target.dataset.amb; if (!n) return; S.amb.has(n) ? S.amb.delete(n) : S.amb.add(n); applyAmb(1.5); render(); });
  buildPan();
  moods.addEventListener('click', e => { const k = e.target.dataset.mood; if (!k) return; S.mood = k; if (ctx) applyMood(); render(); });
  $('#mode').addEventListener('click', e => { const k = e.target.dataset.mode; if (!k) return; S.mode = k; render(); });
  $('#layout').addEventListener('click', () => { S.layout = S.layout === 'circle' ? 'slide' : 'circle'; render(); });
  $('#rate').addEventListener('input', e => { S.rate = e.target.value / 100; e.target.style.setProperty('--p', e.target.value + '%'); render(); });
  $('#next').addEventListener('click', () => stream?.skip());
  $('#go').addEventListener('click', () => (S.playing ? pause() : play()));
  document.addEventListener('visibilitychange', async () => { if (S.playing && document.visibilityState === 'visible') try { wake = await navigator.wakeLock?.request('screen'); } catch {} });
  render();
}
init();
