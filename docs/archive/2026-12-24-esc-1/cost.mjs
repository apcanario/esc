// real time, processor six times slower: the script time of each clock tick and of each frame, old and new in turns
import { serve } from '../../../test/front/app.mjs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), old = await serve('git:67dcc9d'), now = await serve(), all = { old: { tick: [], frame: [] }, now: { tick: [], frame: [] } };
for (let i = 0; i < 6; i++) for (const [k, s] of i % 2 ? [['now', now], ['old', old]] : [['old', old], ['now', now]]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  await p.addInitScript(() => { window.T = { tick: [], frame: [] }; const S = window.setInterval, R = window.requestAnimationFrame;
    window.setInterval = (f, ms) => S(() => { const a = performance.now(); f(); T.tick.push(performance.now() - a); }, ms);
    window.requestAnimationFrame = f => R(t => { const a = performance.now(); f(t); const d = performance.now() - a; if (d > 0.3) T.frame.push(d); }); let s = 5; Math.random = () => (s = s * 16807 % 2147483647) / 2147483647; Date.now = () => 1766563200000; });
  await p.goto(s.url); await p.waitForTimeout(400); const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await p.evaluate(async () => { document.querySelector('#moods button:nth-child(5)').click(); document.querySelector('#go').click(); await new Promise(d => setTimeout(d, 700)); document.querySelector('#eye').click(); T.tick = []; T.frame = []; });
  await p.waitForTimeout(3600); const t = await p.evaluate(() => T); for (const x of ['tick', 'frame']) all[k][x].push(...t[x]); await p.close(); }
const q = (a, x) => { const s = [...a].sort((m, n) => m - n); return s[Math.floor(s.length * x)].toFixed(2); };
for (const k of ['old', 'now']) for (const x of ['tick', 'frame']) { const a = all[k][x]; console.log(k, x, `n ${a.length} mean ${(a.reduce((m, n) => m + n, 0) / a.length).toFixed(2)} median ${q(a, 0.5)} p95 ${q(a, 0.95)} ms`); }
await b.close(); old.close(); now.close();
