// A visited app, a warm cache, then the server has the new version. The cache headers of Pages (600 s). From the repo:
// node update.mjs <dist of main> <dist of the branch>
import { createRequire } from 'node:module'; const { chromium } = createRequire(process.cwd() + '/x.js')('playwright-core');
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const [OLD, NEW] = process.argv.slice(2), T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }), out = []; let bad = 0;
async function run(name, want, { first = OLD, ages = {}, how, edge } = {}) {
  let root, log = 0, off = false, age = ages;
  const srv = createServer((q, s) => { if (off) return q.socket.destroy(); const u = new URL(q.url, 'http://x'), p = u.pathname.slice(1) || 'index.html'; let b;
    const from = edge && root === NEW && p === 'index.html' && !(edge === 'path' && u.search) ? OLD : root; // edge: a cache of the server that still has the old page
    try { b = readFileSync(`${from}/${p}`); } catch { return s.writeHead(404).end(); }
    const e = `"${createHash('md5').update(b).digest('hex')}"`, h = { 'content-type': T[p.split('.').pop()] ?? 'audio/mpeg', etag: e, 'cache-control': `max-age=${age[p] ?? 600}` }; if (/html|css|js/.test(p)) log++; if (q.headers['if-none-match'] === e) return s.writeHead(304, h).end(); s.writeHead(200, h).end(b); });
  await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/index.html`, c = await br.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  if (first) { root = first; await p.goto(url); await p.waitForTimeout(300); await p.evaluate(() => localStorage.setItem('esc', JSON.stringify({ colour: 'reef', end: 20 }))); await p.goto('about:blank'); }
  root = NEW; log = 0; if (how === 'offline') off = true; await p.goto(url).catch(() => {}); if (how === 'reload') { log = 0; await p.reload(); } await p.waitForTimeout(700); if (how === 'offline later') off = true; const n = log;
  // does it work and does it look right: a mood, the sheet, a slider and its fill, a scene that is stored, More, done; the settings button is round, the sheet has its glass
  const box = s => p.evaluate(q => { const x = getComputedStyle(document.querySelector(q)); return `${x.width} ${x.borderRadius} ${x.position}`; }, s), t = { timeout: 1500 }, no = () => {};
  await p.click('#moods button:nth-child(2)', t).catch(no); await p.click('#menu', t).catch(no); await p.waitForTimeout(450); const open = await p.evaluate(() => document.querySelector('#sheet').getBoundingClientRect().top < innerHeight - 200);
  await p.locator('#rate').fill('60', t).catch(no); const fill = await p.evaluate(() => /([\d.]+)%/.exec(getComputedStyle(document.querySelector('#rate')).backgroundImage)?.[1]);
  await p.click('#sScene button:nth-child(3)', t).catch(no); await p.click('#more', t).catch(no); await p.waitForTimeout(100); const more = await p.evaluate(() => document.querySelector('#moreBox').checkVisibility()); const look = await box('#menu') === '40px 50% relative' && (await box('#sheet')).endsWith('30px 30px 0px 0px fixed') ? 'whole' : `BROKEN (${await box('#menu')} | ${await box('#sheet')})`; await p.click('#done', t).catch(no); await p.waitForTimeout(900);
  const r = await p.evaluate(() => ({ version: [!!document.querySelector('dialog.sheet'), !!document.querySelector('#bg').ariaValueText, [...document.styleSheets].some(s => s.href?.includes('front/parts.css'))].map(x => (x ? 'new' : 'old')).join('/').replace(/^(\w+)\/\1\/\1$/, '$1'), mood: document.body.dataset.mood === 'relax', s: JSON.parse(localStorage.esc ?? '{}'), closed: document.querySelector('#sheet').getBoundingClientRect().top >= innerHeight, at: location.pathname + location.search }));
  const kept = !first || (r.s.colour === 'reef' && r.s.end === 20), ok = r.version === want && r.mood && open && fill === '60' && r.s.scene === 'rings' && more && r.closed && kept && look === 'whole' && r.at === '/index.html' && !errs.length; if (!ok && !name.startsWith('KNOWN')) bad++;
  out.push(`${name.padEnd(74)} ${ok ? 'works ' : 'BROKEN'} ${r.version} | look ${look} | from the server ${n} | settings kept ${kept} ${errs[0] ?? ''}${ok ? '' : JSON.stringify({ mood: r.mood, open, fill, more, closed: r.closed, at: r.at })}`); await c.close(); srv.close(); }
const H = 'index.html', all = { [H]: 0, 'engine/main.js': 0, 'style.css': 0, 'lib/core.js': 0 };
await Promise.all([['empty cache', 'new', { first: null }], ['warm cache, all fresh: the old app, whole', 'old'], ['the same, offline', 'old', { how: 'offline' }], ['reload: a new page, old files in the cache', 'new', { how: 'reload' }],
  ['page stale, the rest fresh', 'new', { ages: { [H]: 0 } }], ['all stale', 'new', { ages: all }], ['old page from the cache, main.js gone from it', 'new', { ages: { 'engine/main.js': 0 } }],
  ['the new app, then offline: from the cache', 'new', { first: NEW, how: 'offline' }], ['the new app, offline after the load', 'new', { how: 'offline later', ages: { [H]: 0 } }],
  ["a first visit, the server's cache still has the old page", 'new', { first: null, edge: 'path' }], ["all stale, the server's cache still has the old page", 'new', { ages: all, edge: 'path' }],
  ['KNOWN: the same, and it does not look at the ?', 'new', { ages: all, edge: 'always' }], ['KNOWN: old page and script from the cache, style.css alone gone from it', 'old', { ages: { 'style.css': 0 } }]].map(a => run(...a)));
console.log(out.sort().join('\n')); console.log(bad ? `FAILED ${bad}` : 'OK'); await br.close();
