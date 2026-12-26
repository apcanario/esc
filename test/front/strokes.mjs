// A tap after a quick stroke. Chromium takes a finger that leaves the glass while it still moves for a throw, also with touch-action: none, and the next tap, on any
// button, then only ends the throw: the finger was on the button and there is no click. noThrow() of lib/strokes.js stops it. still.js cannot show it: it is the browser's
// own time. So here time is real, the page is busy as on a slow phone, and each place of esc where a finger draws is stroked, with a tap on a mood right after it.
// The two sliders are not here: the toolkit found the same fault on a native range, and a page can do nothing there (docs/CHANGELOG.md, ESC-5).
import { pool, SCREENS } from './app.mjs';

const ROUNDS = 8, WAIT = 2500; // of a tap: how long it may take until the mood is the new one. A tap that is only late is not lost
const play = ['#mode [data-mode=play]'], slide = ['#menu', '#more', '#sPad button:nth-child(2)', '#done', ...play];
export const STROKES = [ // from: a selector and the place in it; way: where the finger goes from there, in px
  { name: 'stroke: from a tone field', go: play, from: ['#pan [data-n="3"]', 0.5, 0.5], way: [[40, -10], [80, -30]] },
  { name: 'stroke: from the ding', go: play, from: ['#ding', 0.5, 0.5], way: [[-50, -20], [-100, -40]] },
  { name: 'stroke: from the shell of the pan', go: play, from: ['#pan', 0.5, 0.3], way: [[60, 10], [110, 30]] },
  { name: 'stroke: over the bands', go: slide, from: ['#slide [data-value="3"]', 0.5, 0.5], way: [[0, -60], [10, -140]] },
  // a rub: the finger comes back, ends 2 or 3 px past the place where it came down, and still moves
  { name: 'stroke: back, on the pan', go: play, from: ['#ding', 0.5, 0.5], way: [[40, 0], [20, 0], [4, 0], [-3, 0]] },
  { name: 'stroke: back, on the bands', go: slide, from: ['#slide [data-value="3"]', 0.5, 0.5], way: [[0, -60], [0, 2]] },
  { name: 'stroke: from the edge of the slide view', go: slide, from: ['#slide', 0.5, 0.004], way: [[0, 60], [10, 140]] },
];

async function one(b, url, { name, go, from, way }) {
  const context = await b.newContext({ ...SCREENS.p390, serviceWorkers: 'block' });
  try {
    const page = await context.newPage(), cdp = await context.newCDPSession(page);
    await page.goto(url); await page.waitForFunction(() => !document.body.classList.contains('boot'));
    for (const s of go) await page.evaluate(q => document.querySelector(q).click(), s);
    await page.waitForTimeout(500); // the view has faded in
    await page.evaluate(() => { window.ups = 0; addEventListener('pointerup', e => { if (e.target.closest('#moods button')) window.ups++; }, true);
      setInterval(() => { const t = performance.now(); while (performance.now() - t < 12); }, 25); });
    const at = ([s, x, y]) => page.evaluate(([q, px, py]) => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.x + r.width * px, y: r.y + r.height * py }; }, [s, x, y]);
    const touch = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [p] : [] }), begin = await at(from), moods = [await at(['#moods button:nth-child(2)', 0.5, 0.5]), await at(['#moods button:nth-child(1)', 0.5, 0.5])];
    let lost = 0;
    for (let i = 0; i < ROUNDS; i++) {
      const was = await page.evaluate(() => document.body.dataset.mood), next = moods[was === 'calm' ? 0 : 1];
      // the events say their own time, 12 ms apart, so that the stroke is as quick on a slow machine
      const t0 = Date.now() / 1000, touched = (type, p, n) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [p] : [], timestamp: t0 + n * 0.012 });
      await touched('touchStart', begin, 0); for (const [n, [x, y]] of way.entries()) await touched('touchMove', { x: begin.x + x, y: begin.y + y }, n + 1); await touched('touchEnd', null, way.length + 1);
      await touch('touchStart', next); await touch('touchEnd');
      if (!await page.waitForFunction(m => document.body.dataset.mood !== m, was, { timeout: WAIT }).then(() => true, () => false)) lost++;
    }
    const ups = await page.evaluate(() => window.ups); if (ups !== ROUNDS) throw new Error(`${name}: the finger was on a mood ${ups} times and not ${ROUNDS}`);
    return { name, lost };
  } finally { await context.close(); }
}
/** Each stroke with its number of lost taps, of ROUNDS. only: those whose name begins with one of these. Two at a time: more, and the machine is late and not the app. */
export const strokes = (b, url, only) => pool(STROKES.filter(s => !only || only.some(n => s.name.startsWith(n))), 2, s => one(b, url, s));
export const told = list => list.filter(s => s.lost).map(s => `  ${s.name}: ${s.lost} of ${ROUNDS} taps after it did nothing`);
