// Each slider dragged by a finger, fast and slow, the CPU six times slower, music on. node slide.mjs <name=dist>...   Run from the repo.
import { createRequire } from 'node:module'; const { chromium } = createRequire(process.cwd() + '/x.js')('playwright-core');
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs';
const T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' }, br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
const mean = a => a.reduce((s, x) => s + x, 0) / a.length, at = (a, q) => [...a].sort((x, y) => x - y)[Math.floor(q * (a.length - 1))], rows = {};
const apps = await Promise.all(process.argv.slice(2).map(async a => { const [name, root] = a.split('='); const srv = createServer((q, s) => { const p = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html'; try { const b = readFileSync(`${root}/${p}`); s.writeHead(200, { 'content-type': T[p.split('.').pop()] ?? 'audio/mpeg' }).end(b); } catch { s.writeHead(404).end(); } }); await new Promise(r => srv.listen(0, r)); return { name, url: `http://127.0.0.1:${srv.address().port}/index.html`, srv }; }));
async function one({ name, url }, input, kind) {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), p = await c.newPage(), cdp = await c.newCDPSession(p);
  await p.addInitScript(() => { window.N = { param: 0, store: 0, sync: 0, buzz: 0 }; const f = AudioParam.prototype.setTargetAtTime; AudioParam.prototype.setTargetAtTime = function (...a) { N.param++; return f.apply(this, a); };
    const s = Storage.prototype.setItem; Storage.prototype.setItem = function (...a) { N.store++; return s.apply(this, a); }; Navigator.prototype.vibrate = () => { N.buzz++; return true; };
    const q = Element.prototype.querySelectorAll; Element.prototype.querySelectorAll = function (s) { if (s === '[data-el="item"]') N.sync++; return q.call(this, s); }; });
  await p.goto(url); await p.waitForTimeout(300); await p.tap('#go'); await p.waitForTimeout(400); await p.tap('#menu'); await p.waitForTimeout(500);
  const b = await p.locator(input).boundingBox(), y = b.y + b.height / 2, x = q => b.x + 11 + (b.width - 22) * q;
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await cdp.send('Performance.enable');
  await p.evaluate(sel => { const i = document.querySelector(sel); window.F = []; window.E = []; let due = 0; Object.assign(N, { param: 0, store: 0, sync: 0, buzz: 0, input: 0 }); window.X = 0;
    i.addEventListener('input', e => { N.input++; due ||= e.timeStamp; }, true);
    addEventListener('pointermove', e => { X = e.clientX; }, true);
    const draw = () => { const n = performance.now(); if (due) { E.push(n - due); due = 0; } F.push([n, +/([\d.]+)%/.exec(getComputedStyle(i).backgroundImage)[1], +i.value, X]); requestAnimationFrame(draw); }; requestAnimationFrame(draw); }, input);
  const m0 = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
  const n = kind === 'fast' ? 60 : 90, turns = kind === 'fast' ? 3 : 0.5; // fast: three times there and back in 1 s; slow: one way in 1.5 s
  const touch = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q === undefined ? [] : [{ x: x(q), y }] });
  await touch('touchStart', 0.02); const t0 = Date.now(); const sent = [];
  for (let k = 1; k <= n; k++) { const u = (k / n) * turns * 2 % 2, q = 0.02 + 0.96 * (u <= 1 ? u : 2 - u); sent.push(touch('touchMove', q)); const w = t0 + k * 16.7 - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w)); }
  await Promise.all(sent); await touch('touchEnd'); await p.waitForTimeout(150);
  const m1 = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value])), { F, E, N } = await p.evaluate(() => ({ F, E, N })), gaps = F.slice(1).map((f, i) => f[0] - F[i][0]);
  const k = `${kind} ${input} ${name}`; (rows[k] ??= []).push({ frames: F.length, p95: at(gaps, 0.95), max: Math.max(...gaps), wait: mean(E), off: Math.max(...F.map(f => Math.abs(f[1] - f[2]))), end: F.at(-1)[2], N, script: (m1.ScriptDuration - m0.ScriptDuration) * 1000 / N.input, style: (m1.RecalcStyleDuration - m0.RecalcStyleDuration + m1.LayoutDuration - m0.LayoutDuration) * 1000 / N.input });
  await c.close();
}
const TURNS = +(process.env.RUNS ?? 3); for (let i = 0; i < TURNS; i++) for (const kind of ['fast', 'slow']) for (const s of ['#bg', '#rate']) for (const a of i % 2 ? [...apps].reverse() : apps) await one(a, s, kind);
const f = v => v.toFixed(1).padStart(6);
console.log('median of the runs'.padEnd(26), 'frames | gap p95, longest ms | ms from the event to the next frame | fill minus value, max | ends at | script, style ms for one input | in one drag: input, audio, stored, buzz, rows that the library goes over');
for (const [k, r] of Object.entries(rows).sort()) { const q = g => at(r.map(g), 0.5); console.log(k.padEnd(26), f(q(x => x.frames)), '|', f(q(x => x.p95)), f(q(x => x.max)), '|', f(q(x => x.wait)), '|', f(q(x => x.off)), '|', q(x => x.end), '|', q(x => x.script).toFixed(2), q(x => x.style).toFixed(2), '|', ...['input', 'param', 'store', 'buzz', 'sync'].map(n => q(x => x.N[n]))); }
await br.close(); apps.forEach(a => a.srv.close());
