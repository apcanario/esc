// Row ESC-5: how many taps give no click after a quick stroke, on real time, also on places that the proof does not hold (sliders, free places).
//   node docs/archive/2026-12-24-esc-5/measure.mjs <folder of esc> [names, with commas] [rounds]     SMALL=1: a phone of 320 x 568 with More open
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { serve, browser } = await import(pathToFileURL(resolve(process.argv[2], 'test/front/app.mjs')).href);
const only = process.argv[3]?.split(','), N = +(process.argv[4] ?? 12);
const s = await serve(), b = await browser();
const ctx = await b.newContext({ viewport: process.env.SMALL ? { width: 320, height: 568 } : { width: 390, height: 844 }, isMobile: true, hasTouch: true }), PLACES = {
  'pan field': { go: 'play', from: '#pan [data-n="3"]', way: [[40, -10], [80, -30]] },
  'pan ding': { go: 'play', from: '#ding', way: [[60, -10], [100, -30]] },
  'pan shell': { go: 'play', from: [0.5, 0.3, '#pan'], way: [[60, 10], [110, 30]] },
  'pan field, listen': { from: '#pan [data-n="3"]', way: [[40, -10], [80, -30]] },
  'band': { go: 'slide', from: '#slide [data-value="3"]', way: [[0, -60], [0, -140]] },
  'band gap': { go: 'slide', from: 'gap', way: [[0, -60], [0, -140]] },
  'slider far': { go: 'sheet', from: [0.2, 0.5, '#bg'], way: [[90, -10], [180, -30]], tap: '#sheet #amb button:nth-child(2)' },
  'slider back': { go: 'sheet', from: [0.9, 0.5, '#rate'], way: [[-90, 0], [-200, 0]], tap: '#sheet #next' },
  'slider steep': { go: 'sheet', from: [0.3, 0.5, '#bg'], way: [[60, -30], [120, -90]], tap: '#sheet #amb button:nth-child(2)' },
  'slider bg': { go: 'sheet', from: '#bg', way: [[40, 0], [90, 0]], tap: '#sheet #amb button:nth-child(2)' },
  'slider rate': { go: 'sheet', from: '#rate', way: [[40, 0], [90, 0]], tap: '#sheet #amb button:nth-child(2)' },
  'free place up': { from: [0.5, 0.02, 'main'], way: [[10, 40], [20, 120]] },
  'title across': { from: '#title', way: [[40, 0], [120, 0]] },
  'mood row across': { from: '#moods button:nth-child(5)', way: [[-40, 0], [-120, 0]] },
  'see': { go: 'see', from: [0.5, 0.4, 'main'], way: [[40, 10], [120, 30]] },
  'sheet heading': { go: 'sheet', from: '#sheetTitle', way: [[40, 0], [120, 0]], tap: '#sheet #amb button:nth-child(2)' },
};
for (const [name, p] of Object.entries(PLACES).filter(([n]) => !only || only.some(o => n.startsWith(o)))) {
  const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page); await page.goto(s.url); await page.waitForFunction(() => !document.body.classList.contains('boot')); await page.waitForTimeout(300);
  await page.evaluate(() => { setInterval(() => { const t = performance.now(); while (performance.now() - t < 12); }, 25); });
  const click = q => page.evaluate(x => document.querySelector(x).click(), q);
  if (p.go === 'play') await click('#mode [data-mode=play]');
  if (p.go === 'slide') { await click('#menu'); await click('#more'); await click('#sPad button:nth-child(2)'); await click('#done'); await click('#mode [data-mode=play]'); }
  if (p.go === 'sheet') { await click('#menu'); if (process.env.SMALL) { await click('#more'); await page.waitForTimeout(900); await page.evaluate(() => document.querySelector('#bg').scrollIntoView({ block: 'center', behavior: 'instant' })); } }
  await page.waitForTimeout(700);
  if (p.go === 'see') { await click('#eye'); await page.waitForTimeout(500); }
  const mid = q => page.evaluate(x => { let px = 0.5, py = 0.5, s = x; if (x === 'gap') { const a = document.querySelector('#slide').children, r = a[2].getBoundingClientRect(), q = a[3].getBoundingClientRect(); return { x: r.x + r.width / 2, y: (Math.min(r.bottom, q.bottom) + Math.max(r.top, q.top)) / 2 }; } if (Array.isArray(x)) [px, py, s] = x; const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width * px, y: r.y + r.height * py }; }, q);
  const touch = (type, at) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: at ? [at] : [] });
  const tap = p.tap ?? '#moods button:nth-child(2)', at = await mid(p.from), to = await mid(tap);
  await page.evaluate(q => { window.ups = window.clicks = 0; const el = document.querySelector(q); addEventListener('pointerup', e => { if (e.target.closest(q)) ups++; }, true); addEventListener('click', e => { if (e.target.closest(q)) clicks++; }, true); }, tap);
  let lost = 0, ups = 0; 
  for (let i = 0; i < N; i++) {
    const a = await page.evaluate(() => [ups, clicks]);
    const t0 = Date.now() / 1000, T = (type, q, n) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [q] : [], timestamp: t0 + n * 0.012 });
    await T('touchStart', at, 0); for (const [n, [x, y]] of p.way.entries()) await T('touchMove', { x: at.x + x, y: at.y + y }, n + 1); await T('touchEnd', null, 3);
    await touch('touchStart', to); await touch('touchEnd');
    await page.waitForTimeout(700); const z = await page.evaluate(() => [ups, clicks]); ups += z[0] - a[0]; if (z[1] === a[1]) lost++;
    await page.waitForTimeout(200);
  }
  console.log(`${name}: ${lost} of ${N} taps gave no click (${ups} came up)`); await page.close();
}
await b.close(); s.close();
