// What the engines of the app give in a long run: each note with its time, its pitch and its sound, the calls to vibrate, the screen lock, and
// the frames of the canvas. Time and chance are held by still.js, so a run is the same each time. record/run.txt is the answer of the app of main.
import { createHash } from 'node:crypto';
import { open, pool } from './app.mjs';

const sha = x => createHash('sha256').update(x).digest('hex').slice(0, 10), MOODS = 6;
const mood = n => `#moods button:nth-child(${n})`, chip = (row, n) => `${row} button:nth-child(${n})`, AWAY = [5, 300];
// In the page, after still.js: each frame of the scene is one line, with the size of the canvas, the page's state and a sum of all that is drawn.
const FRAMES = `(() => { window.__stamp = true;
  const P = CanvasRenderingContext2D.prototype, G = CanvasGradient.prototype; let sum = 0, calls = 0, open = null;
  const add = v => { const s = typeof v === 'number' ? v.toFixed(3) : typeof v === 'object' ? 'o' : String(v); for (let i = 0; i < s.length; i++) sum = Math.imul(sum ^ s.charCodeAt(i), 16777619); };
  const end = () => { if (open) window.__still.say('frame', open + ' ' + calls + ' ' + (sum >>> 0).toString(16)); open = null; };
  const wrap = (proto, k) => { const real = proto[k]; proto[k] = function (...a) {
    if (k === 'clearRect') { end(); sum = 2166136261; calls = 0; const c = document.body.classList; open = this.canvas.width + 'x' + this.canvas.height + (c.contains('playing') ? ' live' : ' still') + (c.contains('hush') ? '' : ' (not in See)'); queueMicrotask(end); }
    calls++; add(k); a.forEach(add); return real.apply(this, a); }; };
  for (const [proto, d] of [P, G].map(x => [x, Object.getOwnPropertyDescriptors(x)])) for (const [k, x] of Object.entries(d)) {
    if (typeof x.value === 'function' && k !== 'constructor') wrap(proto, k);
    else if (x.set) Object.defineProperty(proto, k, { ...x, set(v) { calls++; add(k); add(v); x.set.call(this, v); } }); } })();`;

const see = async r => { await r.tap('#eye'); await r.wait(4000); await r.tap(AWAY); await r.tap('#eye'); };
const setPace = (r, x) => r.pace(x);
export const RUNS = [
  // the first press of play makes the seed (the time of day), so another wait before it is another seed
  { name: 'seed 1: each mood, each scene', go: async r => { await r.tap('#go'); for (let n = 1; n <= MOODS; n++) { await r.tap(mood(n)); await see(r); await r.wait(30000); } } },
  { name: 'seed 2: each mood at the fastest change', go: async r => { await r.wait(1234); await setPace(r, 100); await r.tap('#go'); for (let n = MOODS; n; n--) { await r.tap(mood(n)); await r.wait(90000); } } },
  { name: 'seed 3: each mood at the slowest, low motion, one scene', saved: { motion: 'low', scene: 'ink', haptics: 'light' }, go: async r => { await r.wait(77777); await setPace(r, 0); await r.tap('#go'); for (let n = 1; n <= MOODS; n++) { await r.tap(mood(n)); await see(r); await r.wait(15000); } } },
  { name: 'each scene by its setting', go: async r => { await r.tap('#go'); for (let n = 2; n <= 7; n++) { await r.tap('#menu'); await r.tap(chip('#sScene', n)); await r.tap('#done'); await see(r); } } },
  { name: 'the pace moves in a bar, next, a mood in a bar', go: async r => { await r.tap('#go'); await r.wait(3333); await setPace(r, 70); await r.wait(12000); await setPace(r, 10); await r.wait(14000); await r.click('#next'); await r.wait(12000); await r.tap(mood(4)); await r.wait(7000); await r.tap(mood(2)); await r.wait(12000); } },
  { name: 'the four cards of Breathe', go: async r => { await r.tap('#mode [data-mode=breathe]'); for (const n of ['panic', 'calm', 'unwind', 'sleep']) { await r.tap(`#needs [data-need=${n}]`); await r.wait(26000); if (n === 'calm') { await r.tap('#eye'); await r.wait(3000); await r.tap(AWAY); await r.tap('#eye'); } await r.tap('#gring'); } } },
  { name: 'Sleep to its end', saved: { haptics: 'light' }, go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=sleep]'); await r.wait(535000, true); await r.wait(70000); } },
  { name: 'the pan: each field in each scale, three levels of vibration', go: async r => { await r.tap('#mode [data-mode=play]'); for (let n = 1; n <= MOODS; n++) { await r.tap(mood(n)); await r.level(['full', 'light', 'off'][n % 3]); for (let i = -1; i < 8; i++) await r.tap(`#pan [data-n="${i}"]`, 90); } } },
  { name: 'the pan: seventeen fast notes, over the sixteen voices', go: async r => { await r.tap('#mode [data-mode=play]'); for (let i = 0; i < 20; i++) await r.tap(`#pan [data-n="${i % 8}"]`, 40); } },
  { name: 'a tab in the background and back', go: async r => { await r.tap('#go'); await r.wait(4000); await r.late(800); await r.wait(3000); await r.late(5000); await r.wait(3000); await r.late(61000); await r.seen(); await r.wait(12000); } },
  { name: 'a phone call: the audio clock stands', saved: { end: 10 }, go: async r => { await r.tap('#go'); await r.wait(4000); await r.call(true); await r.wait(9000); await r.call(false); await r.wait(12000); await r.call(true); await r.tap(mood(3)); await setPace(r, 60); await r.tap('#go'); await r.wait(3000); await r.call(false); await r.tap('#go'); await r.wait(12000); } },
  { name: 'on and off fast', go: async r => { for (let i = 0; i < 9; i++) await r.tap('#go', 30 + 45 * i); await r.wait(6000); await r.tap('#go', 300); await r.tap('#go'); await r.wait(4000); await r.tap('#go'); await r.wait(3000); await r.seen(); } },
  { name: 'See with no sound, a phone that turns, sound in See', go: async r => { await r.tap('#eye'); await r.wait(2000); await r.turn(844, 390); await r.wait(1000); await r.turn(390, 844); await r.tap(AWAY); await r.turn(800, 380); await r.tap('#eye'); await r.tap('#go'); await r.tap('#eye'); await r.wait(2000); await r.turn(390, 844); await r.wait(2000); await r.tap(AWAY); await r.tap('#go'); await r.tap(AWAY); await r.wait(2000); await r.turn(844, 390); } },
  { name: 'play starts See, stop after ten minutes', saved: { start: 'see', end: 10, colour: 'sunset' }, go: async r => { await r.tap('#go'); await r.wait(3000); await r.tap(AWAY); await r.tap('#eye'); await r.wait(570000, true); await r.wait(40000); } },
];

// ---- the log as lines: a strike of the pan is one line, with a sum of each call that makes it ----
function tell(log, short) {
  const out = [], of = k => log.filter(l => l[0] === k), at = t => (t / 1000).toFixed(3), sound = of('audio'), rest = [];
  const head = l => /^Gain\d+\.gain=1$/.test(l) || /^BiquadFilter\d+\.frequency=2400$/.test(l);
  for (let i = 0, notes = []; i <= sound.length; i++) {
    const l = sound[i];
    if (!l || head(l[1])) { for (const n of notes.splice(0)) rest.push(n); if (l) notes.push([l[2], [l[1]]]); }
    else if (notes.length && l[2] === notes[0][0] && !/^(resume|suspend)|\.(cancel|setTarget)/.test(l[1])) notes[0][1].push(l[1]);
    else rest.push(l, ...notes.splice(0));
  }
  const lines = rest.sort((a, b) => (Array.isArray(a[1]) ? a[0] : a[2]) - (Array.isArray(b[1]) ? b[0] : b[2])).map(l => {
    if (!Array.isArray(l[1])) return `${at(l[2])} ${l[1]}`;
    const first = +/\D(\d+)/.exec(l[1][0])[1], own = l[1].map(x => x.replace(/([A-Z][A-Za-z]+)(\d+)/g, (_, k, n) => (+n >= first ? `${k}+${n - first}` : `${k}`))), find = re => own.map(x => re.exec(x)?.[1]).find(Boolean);
    return `${at(l[0])} ${/^Gain/.test(l[1][0]) ? `note ${find(/^Oscillator.*frequency=(.*)/)} Hz` : 'tap'} at ${find(/setValueAtTime\(0,(.*)\)/)} peak ${find(/linearRampToValueAtTime\((.*),/)} side ${find(/pan=(.*)/) ?? '-'} ${own.length} calls ${sha(own.join('\n'))}`; });
  if (short) out.push(`    sound ${lines.length} lines ${sha(lines.join('\n'))}, ${lines.filter(l => / note /.test(l)).length} notes`); else out.push(...lines.map(l => `    ${l}`));
  for (const k of ['buzz', 'wake', 'error']) for (const l of of(k)) out.push(`    ${at(l[2])} ${k} ${l[1]}`);
  const m = of('motion').filter(l => /hit 1400ms|scale\(2\.4\)/.test(l[1])); if (m.length) out.push(`    lit: ${m.length}, ${sha(m.map(l => `${l[2]} ${l[1]}`).join('\n'))}`);
  const f = of('frame'), kinds = [...new Set(f.map(l => l[1].split(' ').slice(0, -2).join(' ')))];
  for (const k of kinds) { const g = f.filter(l => l[1].startsWith(`${k} `) && l[1].split(' ').slice(0, -2).join(' ') === k); out.push(`    frames ${k}: ${g.length}, from ${at(g[0][2])} to ${at(g.at(-1)[2])}, times ${sha(g.map(l => l[2]).join())}, drawn ${sha(g.map(l => l[1]).join())}`); }
  return out;
}
async function one(b, url, { name, go, ...how }) {
  const a = await open(b, url, 'p390', { ...how, script: FRAMES }), out = [`## run: ${name}`];
  const after = async (text, ms, short) => { await a.run(ms); out.push(`- ${text}`, ...tell(await a.log(), short)); }, still = (f, ...x) => a.page.evaluate(([k, v]) => window.__still[k](...v), [f, x]);
  const input = (id, v) => a.page.evaluate(([s, x]) => { const i = document.querySelector(s); i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
  const r = { tap: async (s, ms = 400) => { await a.tap(s); await after(`tap ${s}`, ms); }, wait: (ms, short) => after(`wait ${ms / 1000} s`, ms, short), pace: async v => { await input('#rate', v); await after(`pace ${v}`, 100); },
    click: async s => { await a.page.evaluate(q => document.querySelector(q).click(), s); await after(`click ${s}`, 100); }, level: async v => { await a.page.evaluate(x => document.querySelector(`#sHaptics [data-v=${x}]`).click(), v); await after(`haptics ${v}`, 100); },
    late: async ms => { await still('late', ms); await after(`${ms / 1000} s with no timer`, 0); }, call: async on => { await still('call', on); await after(on ? 'the audio clock stands' : 'the audio clock goes on', 0); },
    seen: async () => { await a.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await after('the page is in view', 100); },
    turn: async (width, height) => { await a.page.setViewportSize({ width, height }); await a.page.evaluate(() => window.__still.frames()); await after(`the screen is ${width} x ${height}`, 300); } };
  try { await go(r); return out.join('\n'); } catch (e) { throw new Error(`run "${name}": ${e.message}`); } finally { await a.close(); }
}
export async function runs(b, url, workers, only) { return (await pool(RUNS.filter(x => !only || only.some(n => `run: ${x.name}`.startsWith(n))), workers, x => one(b, url, x))).join('\n\n') + '\n'; }
