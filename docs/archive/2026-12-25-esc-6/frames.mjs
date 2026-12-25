// Row ESC-6: what the browser works at in each second, at rest, while the music plays, and in See. css: a rule to try
//   node frames.mjs <dist> ['<css>']
import { serve } from './measure.mjs';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module'; const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const b = await chromium.launch(), s = await serve(process.argv[2]), css = process.argv[3], f = join(mkdtempSync(join(tmpdir(), 'esc-')), 'trace.json');
const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true }), p = await c.newPage();
await p.goto(s.url); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(700);
const T = async (name, ms = 4000) => { await b.startTracing(p, { path: f, categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'blink', 'cc', 'v8'] }); await p.waitForTimeout(ms); await b.stopTracing();
  const ev = JSON.parse(readFileSync(f, 'utf8')).traceEvents, names = {}, self = {}, count = {}; for (const e of ev) if (e.name === 'thread_name') names[`${e.pid}:${e.tid}`] = e.args.name;
  const by = {}; for (const e of ev) if (e.ph === 'X') (by[`${e.pid}:${e.tid}`] ??= []).push(e);
  for (const [k, l] of Object.entries(by)) { l.sort((a, c) => a.ts - c.ts || c.dur - a.dur); const st = []; for (const e of l) { while (st.length && st.at(-1).ts + st.at(-1).dur <= e.ts) st.pop(); const d = (e.tdur ?? e.dur) / 1000, key = `${names[k]} ${e.name}`; self[key] = (self[key] ?? 0) + d; count[key] = (count[key] ?? 0) + 1; if (st.length) self[`${names[k]} ${st.at(-1).name}`] -= d; st.push(e); } }
  const sum = t => Object.entries(self).filter(([k]) => k.startsWith(t)).reduce((m, [, v]) => m + v, 0) / ms * 100;
  console.log(`\n== ${name}: main thread ${sum('CrRendererMain').toFixed(0)} %, raster ${sum('ThreadPool').toFixed(0)} %, viz ${sum('Viz').toFixed(0)} %, compositor ${sum('Compositor').toFixed(0)} %`); for (const [k, v] of Object.entries(self).sort((a, c) => c[1] - a[1]).slice(0, 9)) console.log(`${(v / ms * 1000).toFixed(0).padStart(5)} ms/s ${String(Math.round(count[k] / ms * 1000)).padStart(5)}/s  ${k}`); };
await T('at rest', 2000); await p.tap('#go'); await p.waitForTimeout(3000); await T('plays, controls visible');
await p.tap('#eye'); await p.waitForTimeout(3000); await T("See");
await b.close(); s.close();
