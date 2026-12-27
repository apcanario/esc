// The pictures of row DT-4: node docs/archive/2026-12-27-dt-4/shots.mjs <dir> [git:<commit>]. Time stands (test/front/app.mjs).
import { mkdirSync, writeFileSync } from 'node:fs';
import { browser, open, pool, serve } from '../../../test/front/app.mjs';
const [dir, from] = process.argv.slice(2); mkdirSync(dir, { recursive: true });
const STATES = { home: async () => {}, breathe: async a => { await a.tap('#mode [data-mode=breathe]'); await a.run(400); },
  runs: async a => { await a.tap('#mode [data-mode=breathe]'); await a.run(400); await a.tap('#needs [data-need=panic]'); await a.run(3000); },
  slide: async a => { await a.tap('#menu'); await a.run(400); await a.tap('#more'); await a.run(400); await a.tap('#sPad button:nth-child(2)'); await a.tap('#done'); await a.run(400); await a.tap('#mode [data-mode=play]'); await a.run(3000); },
  settings: async a => { await a.tap('#menu'); await a.run(400); }, more: async a => { await a.tap('#menu'); await a.run(400); await a.tap('#more'); await a.run(400); } };
const s = await serve(from), b = await browser();
const jobs = ['p390', 'd1024', 'd1440', 'd1920'].flatMap(screen => Object.entries(STATES).map(([name, go]) => ({ screen, name, go })));
await pool(jobs, 8, async ({ screen, name, go }) => { const a = await open(b, s.url, screen); await go(a); await a.run(0); writeFileSync(`${dir}/${screen}-${name}.png`, await a.picture()); await a.close(); });
await b.close(); s.close();
