// Row ESC-6: the memory of the page over ten minutes of use, each minute. Use: play at once, notes on the pan, the settings, a mood, See.
//   node memory.mjs <dist> [minutes] [collect]      MB of the process of the page (its own share, PSS), the JavaScript heap, elements, the seconds of work. collect: after a forced collection each time; without it the browser collects by itself, as on a phone
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { serve } from './measure.mjs';
const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const s = await serve(process.argv[2]), server = await chromium.launchServer(), b = await chromium.connect(server.wsEndpoint()), top = server.process().pid;
const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true }), p = await c.newPage(), cdp = await c.newCDPSession(p);
await p.goto(s.url); await p.waitForTimeout(1000); await cdp.send('Performance.enable');
const kids = () => { const up = {}; for (const d of readdirSync('/proc')) if (/^\d+$/.test(d)) try { const x = readFileSync(`/proc/${d}/stat`, 'utf8'); up[d] = +x.slice(x.lastIndexOf(')') + 2).split(' ')[1]; } catch { /* gone */ } const mine = new Set([top]); for (let n = 0; n !== mine.size;) { n = mine.size; for (const [d, q] of Object.entries(up)) if (mine.has(q)) mine.add(+d); } return [...mine]; };
const pss = () => Math.max(...kids().filter(d => { try { return /type=renderer/.test(readFileSync(`/proc/${d}/cmdline`, 'utf8')); } catch { return false; } }).map(d => +/^Pss:\s+(\d+)/m.exec(readFileSync(`/proc/${d}/smaps_rollup`, 'utf8'))[1] / 1024));
const say = async t => { if (process.argv[4] === 'collect') await cdp.send('HeapProfiler.collectGarbage'); const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])); console.log(`${t.padEnd(10)} page ${pss().toFixed(0).padStart(4)} MB   heap ${(m.JSHeapUsedSize / 1048576).toFixed(1)} MB   elements ${m.Nodes}   script ${m.ScriptDuration.toFixed(1)} s   all work ${m.TaskDuration.toFixed(1)} s`); };
await say('at rest'); await p.tap('#go'); await p.waitForFunction(() => document.body.dataset.files !== undefined); await p.waitForTimeout(2000); await say('play');
for (let i = 1; i <= +(process.argv[3] ?? 10); i++) { const end = Date.now() + 60000;
  for (let n = 0; n < 8; n++) { await p.tap(`#pan [data-n="${n}"]`); await p.waitForTimeout(200); }
  await p.tap('#menu'); await p.waitForTimeout(600); await p.tap('#more'); await p.waitForTimeout(600); await p.tap('#more'); await p.waitForTimeout(500); await p.tap('#done'); await p.waitForTimeout(600);
  await p.tap(`#moods button:nth-child(${i % 6 + 1})`); await p.waitForTimeout(500); await p.tap('#eye'); await p.waitForTimeout(end - Date.now() - 2000); await p.touchscreen.tap(5, 300); await p.waitForTimeout(500); await p.tap('#eye'); await p.waitForTimeout(500); await say(`${i} min`); }
await b.close(); await server.close(); s.close();
