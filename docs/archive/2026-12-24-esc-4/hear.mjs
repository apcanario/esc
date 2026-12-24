// real audio, real time: play, pause, a note on the pan at some time after it; the level that reaches the speaker
import { chromium } from 'playwright-core';
import { serve } from '../../../test/front/app.mjs';
const tap = `const real = AudioNode.prototype.connect; window.__lvl = []; AudioNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode) { const c = d.context; if (!c.__an) { c.__an = c.createAnalyser(); c.__an.fftSize = 2048; const b = new Float32Array(2048); setInterval(() => { if (c.state !== 'running') { window.__lvl.push([performance.now(), 0]); return; } c.__an.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; window.__lvl.push([performance.now(), Math.sqrt(s / 2048)]); }, 20); } real.call(this, c.__an); } return real.call(this, d, ...a); };`;
const b = await chromium.launch(), out = [];
await Promise.all([['old', 'git:3494495'], ['new', undefined]].map(async ([name, from]) => { const s = await serve(from);
  for (const gap of [null, 100, 500, 1000, 1490, 1700, 3000]) { const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await c.newPage(); await p.addInitScript(tap); await p.goto(s.url); await p.waitForTimeout(300);
    const t = await p.evaluate(async gap => { const w = ms => new Promise(r => setTimeout(r, ms)), go = document.querySelector('#go'); document.querySelectorAll('#amb .on').forEach(x => x.click()); go.click(); await w(2500); go.click(); if (gap === null) { await w(1000); const a = window.__lvl.at(-1)[1]; return { a, later: 0 }; } await w(gap);
      const f = document.querySelector('#pan [data-n="3"]'); const t0 = performance.now(); f.click(); await w(2600); const of = (x, y) => Math.max(0, ...window.__lvl.filter(l => l[0] >= t0 + x && l[0] < t0 + y).map(l => l[1])); return { a: of(0, 400), later: of(2200, 2600) }; }, gap);
    out.push(`${name} ${gap === null ? 'no note, 1.0 s after pause' : 'note ' + gap + ' ms after pause'}: peak level ${t.a.toFixed(4)}, 2.4 s later ${t.later.toFixed(4)}`); await c.close(); } s.close(); }));
console.log(out.sort().join('\n')); await b.close();
