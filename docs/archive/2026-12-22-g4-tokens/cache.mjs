// An update of a visited app: a browser with a warm cache, the server changes from main to the branch. Pages sends max-age=600.
import { createServer } from 'node:http'; import { readFileSync, existsSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); const [OLD, NEW] = process.argv.slice(2);
const T = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
let root, age, drop = false, log = [];
const srv = createServer((q, s) => { const p = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html', f = root + '/' + p; if (!existsSync(f)) return s.writeHead(404).end();
  let b = readFileSync(f); if (drop && p === 'style.css') b = Buffer.from(String(b).replace('@import url(tokens.css);', '')); const e = '"' + createHash('md5').update(b).digest('hex') + '"', h = { 'content-type': T[p.split('.').pop()] ?? 'audio/ogg', etag: e, 'cache-control': `max-age=${age[p] ?? 600}` };
  log.push(p); if (q.headers['if-none-match'] === e) return s.writeHead(304, h).end(); s.writeHead(200, h).end(b); });
await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const look = async p => { await p.evaluate(() => document.fonts.ready.then(() => {})); await p.waitForTimeout(400); const link = await p.evaluate(() => !!document.querySelector('link[href="tokens.css"]')), sheet = await p.evaluate(() => getComputedStyle(document.querySelector('#sheet')).backgroundImage);
  const home = await p.screenshot(); await p.click('#menu'); await p.waitForTimeout(500); const open = await p.screenshot(); return { link, pix: createHash('md5').update(home).update(open).update(sheet).digest('hex').slice(0, 10) }; };
async function run(name, first, ages, how) { const c = await br.newContext({ viewport: { width: 375, height: 812 } }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); drop = false; age = ages;
  if (first) { root = first; await p.goto(url); await look(p); await p.goto('about:blank'); } root = NEW; drop = how === 'drop'; log = [];
  await p.goto(url); if (how === 'reload') { log = []; await p.reload(); }
  const css = log.filter(x => /css|html/.test(x)), l = await look(p); console.log(name.padEnd(56), l.pix, 'page', l.link ? 'new' : 'old', '| from the server:', css.join(' ') || 'nothing', '| errors', errs.length); await c.close(); return l.pix; }
root = OLD; const R = [];
const c0 = await br.newContext({ viewport: { width: 375, height: 812 } }); age = {}; const p0 = await c0.newPage(); await p0.goto(url); const main = (await look(p0)).pix; console.log('main, empty cache'.padEnd(56), main); await c0.close();
R.push(await run('branch, empty cache', null, {}));
R.push(await run('warm cache, all of it fresh: the old app', OLD, {}));
R.push(await run('new page, old style.css from the cache', OLD, { 'index.html': 0 }));
R.push(await run('reload with a warm cache', OLD, {}, 'reload'));
R.push(await run('old page from the cache, new style.css', OLD, { 'style.css': 0 }));
R.push(await run('all of it stale', OLD, { 'index.html': 0, 'style.css': 0 }));
const bad = await run('control: old page, new style.css without the import', OLD, { 'style.css': 0 }, 'drop');
console.log(R.every(x => x === main) && bad !== main ? 'OK: all equal to main, the control differs' : 'FAILED'); await br.close(); srv.close();
