// real time, real page: every way in and out, each row, touch and keys. Prints a line for each check; saves pictures.
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright-core');
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs';
const [root, out] = process.argv.slice(2), T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
const srv = createServer((q, s) => { const p = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html'; try { const b = readFileSync(`${root}/${p}`); s.writeHead(200, { 'content-type': T[p.split('.').pop()] ?? 'audio/mpeg' }).end(b); } catch { s.writeHead(404).end(); } });
await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
const say = (n, v) => console.log(n.padEnd(44), JSON.stringify(v));
const start = async o => { const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, ...o }), p = await c.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
  await p.addInitScript(() => { window.V = []; Navigator.prototype.vibrate = v => { V.push(v); return true; }; }); await p.goto(url); await p.waitForTimeout(400); return { c, p, errs }; };
const st = p => p.evaluate(() => { const s = document.querySelector('#sheet'), a = document.activeElement; return { open: document.body.classList.contains('sheet'), modal: s.matches(':modal'), top: Math.round(s.scrollTop), box: Math.round(s.getBoundingClientRect().top), focus: a.id || a.parentElement.id + '/' + a.textContent, V: V.splice(0) }; });
{ const { p, errs } = await start({ hasTouch: true, isMobile: true });
  const w = ms => p.waitForTimeout(ms);
  await p.tap('#menu'); await w(500); say('touch: open', await st(p)); await p.screenshot({ path: `${out}/1-open.png` });
  await p.tap('#more'); await w(900); await p.screenshot({ path: `${out}/2-more.png` }); say('More', await st(p));
  for (const r of ['sPad', 'sHaptics', 'sEnd', 'sStart', 'sMotion', 'sHide', 'sScene', 'sColour', 'amb']) { await p.locator(`#${r}`).scrollIntoViewIfNeeded(); await p.tap(`#${r} button:nth-child(2)`); await w(120); say(`row ${r}`, { on: await p.$$eval(`#${r} button`, b => b.filter(x => x.classList.contains('on')).map(x => x.textContent + ':' + (x.ariaChecked ?? x.ariaPressed) + ':' + x.tabIndex)), v: await p.evaluate(() => V.splice(0)) }); }
  await p.tap('#sHaptics button:nth-child(3)'); await p.evaluate(() => { document.querySelector('#sheet').scrollTop = 200; }); await w(400); say('at 200', await st(p)); await p.screenshot({ path: `${out}/3-rows.png` });
  await p.touchscreen.tap(195, 40); await w(60); say('scrim, 60 ms', await st(p)); await w(400); say('scrim, after', await st(p)); await p.screenshot({ path: `${out}/4-closed.png` });
  await p.tap('#menu'); await w(400); say('open again: the place', await st(p)); await p.screenshot({ path: `${out}/5-again.png` });
  await p.evaluate(() => { document.querySelector('#sheet').scrollTop = 0; }); await p.tap('#done'); await w(400); say('done', await st(p));
  await p.tap('#mode [data-mode=breathe]'); await w(400); say('mode bar', await st(p)); say('errors', errs); }
{ const { p, errs } = await start({}); const w = ms => p.waitForTimeout(ms), k = async (x, n = 1) => { for (let i = 0; i < n; i++) await p.keyboard.press(x); await w(60); };
  await k('Tab'); await k('Enter'); await w(400); say('keys: Tab, Enter', await st(p)); await k('Tab', 2); say('Tab 2', await st(p)); await k('Space'); say('Space on a sound', await st(p));
  await k('Tab', 8); say('to the colours', await st(p)); await k('ArrowRight', 2); say('arrow 2', await st(p)); await p.screenshot({ path: `${out}/6-keys.png` });
  await k('Escape'); await w(400); say('Escape', await st(p)); await k('Enter'); await w(400); await k('Shift+Tab'); say('open, Shift+Tab', await st(p)); await k('Tab'); say('Tab', await st(p)); await k('Enter'); await w(400); say('Enter on done', await st(p)); say('errors', errs); }
// is the browser's own way to close (the one that the back button of Android takes) off? Escape without the app's listener
{ const { p } = await start({}); await p.evaluate(() => addEventListener('keydown', e => e.stopImmediatePropagation(), true)); await p.click('#menu'); await w1(p, 500);
  await p.keyboard.press('Escape'); await w1(p, 300); say('closedby none, Escape not heard by esc', await st(p)); await p.evaluate(() => { document.querySelector('#sheet').closedBy = 'any'; }); await p.keyboard.press('Escape'); await w1(p, 300); say('control: closedby any', await st(p)); }
async function w1(p, ms) { await p.waitForTimeout(ms); }
await br.close(); srv.close();
