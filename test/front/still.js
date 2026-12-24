// Runs in the page before the app. It holds time and chance still, and writes down what the app does with the phone.
// The app is not changed: what it calls (clock, audio, vibration, storage) is replaced under it.
// Time moves only in __still.run(ms): Date, performance.now, timers, animation frames, the audio clock, and each CSS transition
// and animation. The browser's own animation clock is stopped by app.mjs (playback rate 0). The counter comes from
// apcanario/toolkit tokens/capture.mjs; the audio here is a stand-in that writes each call down and makes no sound.
(() => {
  const frame = window.requestAnimationFrame.bind(window); // the real one: an input arrives with a frame
  let t = 0, ids = 0, seed = 1;
  const epoch = Date.UTC(2026, 0, 1), queue = new Map(), log = [], Real = Date;
  let lost = 0, held = null; // the audio clock: how long it stood in all, and since when it stands now (a phone call)
  const say = (kind, what) => log.push(window.__stamp ? [kind, what, t] : [kind, what]);
  const add = (fn, at, every, args) => { queue.set(++ids, { fn, at, every, args }); return ids; };
  const wait = ms => Math.max(1, Number(ms) || 0);
  window.setTimeout = (fn, ms, ...args) => add(fn, t + wait(ms), 0, args);
  window.setInterval = (fn, ms, ...args) => add(fn, t + wait(ms), wait(ms), args);
  window.requestAnimationFrame = fn => add(fn, (Math.floor(t / 16) + 1) * 16, 0);
  window.clearTimeout = window.clearInterval = window.cancelAnimationFrame = id => { queue.delete(id); };
  window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [epoch + t])); } static now() { return epoch + t; } };
  performance.now = () => t;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- the phone: vibration, storage, wake lock, scroll by code, the audio files ----
  Object.defineProperty(Navigator.prototype, 'vibrate', { value: p => { say('buzz', JSON.stringify(p)); return true; } });
  Object.defineProperty(Navigator.prototype, 'wakeLock', { value: { request: async () => { say('wake', 'on'); return { release: async () => say('wake', 'off') }; } } });
  const put = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { say('stored', `${k} ${v}`); return put.call(this, k, v); };
  Element.prototype.scrollTo = function (o) { say('scroll', `${name(this)} ${o.behavior ?? 'auto'}`); this.scrollTop = o.top; };
  const get = window.fetch; // the recordings load on real time: none, so the app's own stand-ins play
  window.fetch = async (url, ...a) => (String(url).startsWith('audio/') ? { ok: false } : get(url, ...a));

  // ---- the audio: each node and parameter has a number; each call is a line ----
  let nodes = 0;
  const num = v => (typeof v === 'number' ? +v.toFixed(5) : v);
  class Param { constructor(id) { this.id = id; this.v = 0; } get value() { return this.v; } set value(v) { this.v = v; say('audio', `${this.id}=${num(v)}`); } }
  for (const m of ['setValueAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime', 'setTargetAtTime', 'cancelScheduledValues'])
    Param.prototype[m] = function (...a) { if (m !== 'cancelScheduledValues') this.v = a[0]; say('audio', `${this.id}.${m}(${a.map(num)})`); return this; };
  const make = (kind, params) => function () { const id = `${kind}${++nodes}`, n = { connect: x => { say('audio', `${id}>${x.id ?? 'out'}`); return x; }, disconnect() {}, id,
    start: (...a) => say('audio', `${id}.start(${a.map(num)})`), stop: (...a) => say('audio', `${id}.stop(${a.map(num)})`) };
    for (const p of params) n[p] = new Param(`${id}.${p}`); return n; };
  class Fake { constructor() { this.state = 'running'; this.sampleRate = 800; this.destination = { id: 'speaker' }; }
    get currentTime() { return ((held ?? t) - lost) / 1000; }
    async resume() { this.state = 'running'; say('audio', 'resume'); } async suspend() { this.state = 'suspended'; say('audio', 'suspend'); }
    createBuffer(ch, n, rate) { const d = Array.from({ length: ch }, () => new Float32Array(n)); return { duration: n / rate, getChannelData: i => d[i] }; } }
  for (const [k, p] of Object.entries({ Gain: ['gain'], BiquadFilter: ['frequency', 'Q'], Convolver: [], DynamicsCompressor: ['threshold', 'knee', 'ratio', 'attack', 'release'],
    StereoPanner: ['pan'], Oscillator: ['frequency'], BufferSource: [] })) Fake.prototype[`create${k}`] = make(k, p);
  window.AudioContext = Fake;

  // ---- names: the id, or the place under the nearest id. A part that moves gets its old name in names.json ----
  const over = window.__names ?? {}, by = new Map(), hidden = new Set();
  function bind() { by.clear(); hidden.clear(); for (const [old, now] of Object.entries(over)) { const el = now && document.querySelector(now); if (el) by.set(el, old); } }
  function name(el) {
    if (by.has(el)) return by.get(el);
    if (el === document.documentElement || el === document.body) return el.localName;
    const own = el.id ? '#' + el.id : el.parentElement ? `${name(el.parentElement)}/${[...el.parentElement.children].indexOf(el)}` : el.localName;
    return own in over ? `new ${own}` : own; // the old name went to another element
  }

  // ---- motion: each transition and animation stands at the time that run() gives it ----
  const seen = new Map();
  const words = a => { const e = a.effect, x = e.getTiming(), where = name(e.target) + (e.pseudoElement ?? '');
    const what = a.transitionProperty ?? a.animationName ?? e.getKeyframes().map(({ computedOffset, offset, composite, easing, ...k }) =>
      `${computedOffset}:${Object.entries(k).sort().map(([p, v]) => `${p} ${v}`).join(',')}${easing === 'linear' ? '' : ` ${easing}`}`).join(' > ');
    return `${where} ${what} ${x.duration}ms${x.delay ? ` after ${x.delay}ms` : ''} ${x.easing}`; };
  function adopt() { for (const a of document.getAnimations()) if (!seen.has(a)) { a.pause(); a.currentTime = 0; seen.set(a, 0); say('motion', words(a)); } }
  function move(ms) { for (const [a, at] of [...seen]) { const end = a.effect ? a.effect.getComputedTiming().endTime : 0;
    if (a.playState === 'idle' || a.playState === 'finished') seen.delete(a);
    else if (at + ms >= end) { seen.delete(a); a.finish(); } else { seen.set(a, at + ms); a.currentTime = at + ms; } } }
  const turn = async () => { for (let i = 0; i < 12; i++) await null; };
  async function timers(ms) {
    const end = t + ms;
    for (;;) { let id, next;
      for (const [k, v] of queue) if (v.at <= end && (!next || v.at < next.at)) { id = k; next = v; }
      if (!next) break;
      t = next.at; if (next.every) next.at += next.every; else queue.delete(id);
      next.fn(...(next.args ?? [t])); await turn(); }
    t = end;
  }
  async function run(ms) { // in small steps, so that an effect that begins on the way has its right age; a long wait in large ones
    await turn(); adopt();
    for (let left = ms; left > 0;) { const step = Math.min(left, ms > 5000 ? 1000 : 20); await timers(step); move(step); await turn(); adopt(); left -= step; }
  }

  // ---- what a page looks like: every computed value of every element, its box, its words ----
  const PSEUDO = ['::before', '::after', '::backdrop', '::marker', '::details-content', '::-webkit-scrollbar'];
  let list; // a custom property shows in what it makes; the others are written in other words by another version of Chromium, and the app sets none
  const SKIP = /^(--.*|frame-sizing|margin-trim|position-visibility|text-decoration-inset|background-blend-mode)$/;
  function look() { // a style is a list of numbers in `values`; equal styles are one row of `styles`
    const values = new Map(), styles = new Map(), at = (map, v) => { if (!map.has(v)) map.set(v, map.size); return map.get(v); };
    const all = s => at(styles, list.map(p => at(values, s.getPropertyValue(p).replace(/^none(, none)+$/, 'none'))).join());
    bind(); list ??= [...getComputedStyle(document.body)].filter(p => !SKIP.test(p)).sort();
    const out = {};
    for (const el of [document.documentElement, document.body, ...document.body.querySelectorAll('*:not(script)')]) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect(), key = name(el);
      out[key] = { tag: el.localName, style: all(s), box: [r.x, r.y, r.width, r.height, el.scrollTop, el.scrollHeight].map(v => +v.toFixed(3)).join(' '),
        text: [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).join('|') };
      for (const p of PSEUDO) {
        if (p === '::backdrop' && !el.matches(':modal, :popover-open')) continue;
        if (p === '::details-content' && el.localName !== 'details') continue;
        if (p === '::-webkit-scrollbar' && s.overflowY !== 'auto') continue;
        if (p === '::marker' && s.display !== 'list-item') continue;
        const q = getComputedStyle(el, p); if (/before|after/.test(p) && q.content === 'none') continue;
        out[key + p] = { tag: p, style: all(q), box: '', text: q.content };
      }
    }
    const head = [`title ${document.title}`, `lang ${document.documentElement.lang}`, ...[...document.querySelectorAll('meta[name=theme-color], meta[name=viewport]')].map(m => `${m.name} ${m.content}`)].join(' | ');
    return { list, values: [...values.keys()], styles: [...styles.keys()], out, head };
  }

  // ---- what the app is in, in the words of a person. Read from the look or from ARIA, so it says the same after a change of parts ----
  const on = el => el.classList.contains('on') || ['aria-checked', 'aria-pressed', 'aria-selected'].some(a => el.getAttribute(a) === 'true');
  const seenBy = el => !!el && el.checkVisibility({ visibilityProperty: true });
  const label = el => (el.querySelector('b')?.textContent ?? el.childNodes[el.querySelector('.sw') ? 1 : 0]?.textContent ?? el.textContent).trim();
  const ROWS = { mood: '#moods', sounds: '#amb', colour: '#sColour', scene: '#sScene', pad: '#sPad', haptics: '#sHaptics', end: '#sEnd', start: '#sStart', motion: '#sMotion', hide: '#sHide', mode: '#mode' };
  function state() {
    bind();
    const $ = s => document.querySelector(s), a = document.activeElement, b = document.body, out = {};
    out.sheet = seenBy($('#sheet')) ? 'open' : 'closed'; out.scrim = seenBy($('#scrim')) || !!$('dialog:modal') ? 'shown' : 'none';
    out.more = $('#moreBox').checkVisibility() ? 'open' : 'closed';
    for (const [k, sel] of Object.entries(ROWS)) out[k] = [...document.querySelectorAll(`${sel} button`)].filter(on).map(label).join('+');
    out.sound = b.classList.contains('playing') ? 'plays' : 'off'; out.need = b.dataset.need || '-'; out.see = `${b.classList.contains('see')}/${b.classList.contains('hush')}`;
    out.title = $('#title').textContent; out.sub = $('#sub').textContent; out.word = $('#gword').textContent; out.left = $('#gleft').textContent;
    out.background = `${$('#bg').value} ${$('#bgWord').textContent}`; out.pace = `${$('#rate').value} ${$('#rateWord').textContent}`;
    out.fill = ['#bg', '#rate'].map(s => /[\d.]+%/.exec(getComputedStyle($(s)).backgroundImage)?.[0]).join(' ');
    out.held = [...document.querySelectorAll('.slider')].filter(x => +getComputedStyle(x.querySelector('.glow')).opacity > 0).map(name).join() || '-';
    out.down = [...document.querySelectorAll('button, summary, .field')].filter(x => { const s = getComputedStyle(x).scale; return s !== '1' && s !== 'none' && s !== ''; }).map(name).join() || '-';
    out.focus = a && a !== b ? `${name(a)}${a.matches(':focus-visible') ? ' (ring)' : ''}` : 'nothing';
    out.behind = $('#sheet').checkVisibility({ visibilityProperty: true }) && a && a !== b && !$('#sheet').contains(a) ? 'focus is behind the open sheet' : 'no';
    out.theme = $('meta[name=theme-color]').content; out.scrolled = String(Math.round($('#sheet').scrollTop));
    const says = (s, n) => $(s)?.getAttribute(n) ?? '-'; // what the tree of names does not print
    for (const [k, s, n] of [['sheet hidden', '#sheet', 'aria-hidden'], ['page hidden', 'main', 'aria-hidden'], ['settings expanded', '#menu', 'aria-expanded'], ['More expanded', '#more', 'aria-expanded'], ['See pressed', '#eye', 'aria-pressed'], ['word live', '#gword', 'aria-live']]) out[`told: ${k}`] = says(s, n);
    return out;
  }
  // late: the timers of a tab in the background stand, the sound goes on. call: the phone rings, the audio clock stands and the timers go on.
  const late = ms => { t += ms; }, call = on => { if (on) held = t; else if (held !== null) { lost += t - held; held = null; } };
  window.__still = { late, call, say, skip: SKIP.source, frames: () => new Promise(done => frame(() => frame(done))), run, look, state, name: el => (bind(), name(el)), log: () => log.splice(0) };
  addEventListener('error', e => say('error', e.message)); addEventListener('unhandledrejection', e => say('error', String(e.reason)));
})();
