// A visited app, a warm cache, then the server has the new version. Real cache headers of Pages (600 s). dist of main -> dist of the branch.
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright-core');
import { createServer } from 'node:http'; import { readFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const [OLD, NEW] = process.argv.slice(2), T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
let root, log = [], off = false, age = {};
const srv = createServer((q, s) => { if (off) return q.socket.destroy(); const p = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html'; let b; try { b = readFileSync(`${root}/${p}`); } catch { return s.writeHead(404).end(); }
  const e = `"${createHash('md5').update(b).digest('hex')}"`, h = { 'content-type': T[p.split('.').pop()] ?? 'audio/mpeg', etag: e, 'cache-control': `max-age=${age[p] ?? 600}` }; if (/html|css|js/.test(p)) log.push(p); if (q.headers['if-none-match'] === e) return s.writeHead(304, h).end(); s.writeHead(200, h).end(b); });
await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/index.html`, br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
// does it work: a mood, the sheet with its button, a scene that is stored, done
const works = async p => { await p.waitForTimeout(500); await p.click('#moods button:nth-child(2)', { timeout: 2000 }); await p.click('#menu'); await p.waitForTimeout(450); const open = await p.evaluate(() => document.querySelector('#sheet').getBoundingClientRect().top < innerHeight);
  const dialog = await p.evaluate(() => document.querySelector('#sheet').localName); await p.click('#sScene button:nth-child(3)', { timeout: 1500 }).catch(() => {}); await p.click('#done', { timeout: 1500 }).catch(() => {}); await p.waitForTimeout(400);
  return p.evaluate(([o, d]) => ({ version: [d === 'dialog', !!globalThis[Symbol.for('toolkit.lib.roots')], getComputedStyle(document.querySelector('#sheet')).userSelect === 'none' && [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => /#sheet::backdrop/.test(r.cssText)); } catch { return false; } })].map(x => (x ? 'new' : 'old')).join('/').replace(/^(\w+)\/\1\/\1$/, '$1'), mood: document.body.dataset.mood === 'relax', open: o, stored: JSON.parse(localStorage.esc ?? '{}').scene === 'rings', closed: document.querySelector('#sheet').getBoundingClientRect().top >= innerHeight }), [open, dialog]); };
let bad = 0;
async function run(name, want, { first = OLD, ages = {}, how, plain } = {}) { const c = await br.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); off = false; age = ages;
  if (first) { root = first; await p.goto(url); await p.waitForTimeout(300); await p.evaluate(() => localStorage.setItem('esc', JSON.stringify({ colour: 'reef', end: 20 }))); await p.goto('about:blank'); }
  root = plain ?? NEW; log = []; if (how === 'offline') off = true; await p.goto(url); if (how === 'reload') { log = []; await p.reload(); } if (how === 'offline later') { off = true; await p.waitForTimeout(100); }
  const n = log.length, r = await works(p), kept = !first || await p.evaluate(() => JSON.parse(localStorage.esc).colour === 'reef' && JSON.parse(localStorage.esc).end === 20), ok = r.version === want && r.mood && r.open && r.stored && r.closed && kept && !errs.length; bad += !ok === !name.startsWith('CONTROL');
  console.log(name.padEnd(70), ok ? 'works' : 'BROKEN', r.version, '| from the server', n, '| settings kept', kept, errs[0] ?? (ok ? '' : JSON.stringify(r))); await c.close(); }
await run('empty cache', 'new', { first: null });
await run('warm cache, all fresh: the old app, whole', 'old');
await run('warm cache, all fresh, offline: the old app, whole', 'old', { how: 'offline' });
await run('reload: a new page, old files in the cache', 'new', { how: 'reload' });
await run('page stale, the rest fresh', 'new', { ages: { 'index.html': 0 } });
await run('all stale', 'new', { ages: { 'index.html': 0, 'engine/main.js': 0, 'style.css': 0, 'engine/haptic.js': 0 } });
await run('old page from the cache, main.js gone from it', 'new', { ages: { 'engine/main.js': 0 } });
await run('old page and script from the cache, style.css gone from it', 'old/old/new', { ages: { 'style.css': 0 } });
await run('the new app, then offline: from the cache', 'new', { first: NEW, how: 'offline' });
await run('the new app, offline after the load', 'new', { how: 'offline later', ages: { 'index.html': 0 } });
if (process.argv[4]) await run('CONTROL: reload, no stamp in the addresses', 'new', { how: 'reload', plain: process.argv[4] });
console.log(bad ? `FAILED ${bad}` : 'OK'); await br.close(); srv.close();
