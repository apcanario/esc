// Style work of one palette fade (2.5 s) on a processor slowed 6 times: node cost.mjs <dist> ... ; the page, then the open sheet.
import { createServer } from 'node:http'; import { readFileSync, existsSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); const T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const root of process.argv.slice(2)) { const srv = createServer((q, s) => { const p = q.url.slice(1), f = root + '/' + p; if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[p.split('.').pop()] ?? 'audio/ogg' }).end(readFileSync(f)); });
  await new Promise(r => srv.listen(0, r)); const out = [];
  for (const sheet of [false, true]) { const c = await br.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 }), p = await c.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForTimeout(300);
    if (sheet) { await p.click('#menu'); await p.waitForTimeout(500); }
    const cdp = await c.newCDPSession(p); await cdp.send('Performance.enable'); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])), ms = [], fr = [];
    for (const k of ['happy', 'relax']) { const a = await m(); const n = await p.evaluate(k => { document.querySelector(`#moods [data-mood=${k}]`).click(); return new Promise(r => { let n = 0; const t0 = performance.now(), f = () => (n++, performance.now() - t0 < 2500 ? requestAnimationFrame(f) : r(n)); requestAnimationFrame(f); }); }, k); const b = await m();
      ms.push((b.RecalcStyleDuration - a.RecalcStyleDuration) * 1000 / n); fr.push(n); await p.waitForTimeout(300); }
    out.push(`${sheet ? 'sheet' : 'page'} ${ms.map(x => x.toFixed(1)).join(' / ')} ms a frame, ${fr.join(' / ')} frames`); await c.close(); }
  console.log(root.split('/').slice(-2).join('/').padEnd(22), out.join(' | ')); srv.close(); }
await br.close();
