// two visits in one browser with a disk cache
import { serve, go, src, ctxOpts, chromium } from './t.mjs'; import { mkdtempSync } from 'node:fs';
const rate = +process.argv[2] || 1e6;
await Promise.all(['old', 'new'].map(async d => { const s = await serve(`${import.meta.dirname}/${d}/dist`, { rate }), c = await chromium.launchPersistentContext(mkdtempSync(`${import.meta.dirname}/p-`), ctxOpts);
 const v1 = await go(c, s.url, [[0, 'play']], 14000); const n = s.log.length; const v2 = await go(c, s.url, [[0, 'pan'], [2500, 'play']], 4500);
 const again = s.log.slice(n).filter(x => /mp3/.test(x)); await c.close(); s.close();
 console.log(d, '\n visit 1:', src(v1).join(', '), v1.filter(x => /loaded/.test(x[1])).join(), '\n visit 2 (note, play 2.5 s later):', src(v2).join(', '), v2.filter(x => /loaded/.test(x[1])).join(), ' asked the net for', again.join(' ')); }));
