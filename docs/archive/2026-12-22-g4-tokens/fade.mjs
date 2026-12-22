// The middle of a palette cross-fade: body and sheet at 0, 0.6, 1.25, 2.4 s of 2.5 s; then the style work of three fades.
import { createServer } from 'node:http'; import { readFileSync, existsSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); const T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }), out = [];
for (const root of process.argv.slice(2)) { const srv = createServer((q, s) => { const p = q.url.slice(1), f = root + '/' + p; if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[p.split('.').pop()] ?? 'audio/ogg' }).end(readFileSync(f)); });
  await new Promise(r => srv.listen(0, r)); const p = await br.newPage({ viewport: { width: 375, height: 812 } }); await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForTimeout(300);
  await p.click('#moods [data-mood=happy]'); await p.click('#menu'); const res = [];
  for (const t of [0, 600, 1250, 2400]) { const v = await p.evaluate(t => { const a = document.getAnimations(); for (const x of a) { if (/^--/.test(x.transitionProperty ?? '')) { x.pause(); x.currentTime = t; } else x.finish(); }
      return [a.filter(x => /^--/.test(x.transitionProperty ?? '')).length, getComputedStyle(document.body).backgroundImage, getComputedStyle(document.querySelector('#sheet')).backgroundImage]; }, t); res.push(JSON.stringify(v) + createHash('md5').update(await p.screenshot()).digest('hex')); if (root === process.argv[2]) console.log(t, 'ms:', v[0], 'slots in motion', v[1].slice(60, 130)); }
  out.push(res); await p.evaluate(() => document.getAnimations().forEach(x => x.finish())); await p.click('#done'); await p.waitForTimeout(400);
  const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable'); const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])); const a = await m();
  for (const k of ['relax', 'mystic', 'sleep']) { await p.click(`#moods [data-mood=${k}]`); await p.waitForTimeout(2700); } const b = await m();
  console.log(root.split('/').slice(-2).join('/'), 'style ms', ((b.RecalcStyleDuration - a.RecalcStyleDuration) * 1000).toFixed(0), 'in', b.RecalcStyleCount - a.RecalcStyleCount, 'recalculations'); srv.close(); }
console.log(new Set(out[0]).size === 4 && JSON.stringify(out[0]) === JSON.stringify(out[1]) ? 'EQUAL at each time' : 'DIFFERENT'); await br.close();
