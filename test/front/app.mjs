// Serve the app and open it on a phone, a tablet or a desk, with time held still (still.js). For the tests alone.
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../..');
const STILL = readFileSync(join(HERE, 'still.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const phone = (width, height) => ({ viewport: { width, height }, isMobile: true, hasTouch: true });
const mouse = (width, height) => ({ viewport: { width, height } });
export const SCREENS = { p320: phone(320, 568), land: phone(844, 390), p360: phone(360, 740), p390: phone(390, 844), p412: phone(412, 915), tablet: phone(820, 1180), desk: mouse(1280, 800), d1024: mouse(1024, 768), d1440: mouse(1440, 900), d1920: mouse(1920, 1080) };

// from: a folder, or 'git:<commit>'. plant: { file: text => text }, a change of the app that is not on the disk.
export async function serve(from = ROOT, plant = {}) {
  const kept = new Map(), root = resolve(from);
  const read = file => { if (!kept.has(file)) { let body;
    if (from.startsWith('git:')) body = execFileSync('git', ['show', `${from.slice(4)}:${file}`], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 });
    else { const path = resolve(root, file); if (!path.startsWith(root + sep)) throw new Error('outside'); body = readFileSync(path); }
    if (plant[file]) { const text = body.toString(), next = plant[file](text); if (next === text) throw new Error(`the plant in ${file} changes nothing`); body = Buffer.from(next); }
    kept.set(file, body); } return kept.get(file); };
  for (const file of Object.keys(plant)) read(file);
  // only what tools/build.mjs copies to the site and the APK is served: a new file that it does not name is missing here too
  const shipped = /for \(const f of \[(.*?)\]\)/.exec(read('tools/build.mjs').toString())[1].match(/[^', ]+/g);
  const server = createServer((req, res) => { const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), file = path.startsWith('/esc/') ? path.slice(5) || 'index.html' : ''; // the site is not at the root of its host
    try { if (!shipped.some(f => file === f || file.startsWith(f + '/'))) throw new Error('not shipped'); const body = read(file); res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(path === '/favicon.ico' ? 204 : 404); res.end(); } });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return { url: `http://127.0.0.1:${server.address().port}/esc/index.html`, close: () => server.close() };
}

// One raster thread and no partial tiles: without these a picture of the same page differs by some edge pixels.
// The browser of this version of playwright-core is fetched when it is not there. The package `playwright` is not used: with it the
// workflow of the gate also installs system packages, which took 9 min 43 s (run 51273541447); this browser needs none on that machine.
const ARGS = ['--disable-partial-raster', '--num-raster-threads=1', '--disable-gpu', '--disable-lcd-text', '--disable-skia-runtime-opts', '--font-render-hinting=none'];
export const browser = () => chromium.launch({ args: ARGS }).catch(e => {
  if (!/Executable doesn't exist/.test(e.message)) throw e;
  execFileSync(process.execPath, [join(dirname(createRequire(import.meta.url).resolve('playwright-core/package.json')), 'cli.js'), 'install', '--only-shell', 'chromium'], { stdio: 'inherit' });
  return chromium.launch({ args: ARGS });
});

// The app on one screen, ready, at time 1 s. low: reduced motion. saved: the settings in the storage. media: other wishes of the person.
export async function open(b, url, screen, { saved, low, media, script, names = {} } = {}) {
  const context = await b.newContext({ ...SCREENS[screen], reducedMotion: low ? 'reduce' : 'no-preference', serviceWorkers: 'block', ...media }), page = await context.newPage();
  const cdp = await context.newCDPSession(page), touch = !!SCREENS[screen].hasTouch, at = { x: 0, y: 0 };
  await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 });
  await page.addInitScript(`window.__names = ${JSON.stringify(names)};`);
  if (saved) await page.addInitScript(`if (!localStorage.getItem('esc')) localStorage.setItem('esc', '${JSON.stringify(saved)}');`);
  await page.addInitScript(STILL); if (script) await page.addInitScript(script);
  // The thumb of a range is in the browser's own tree. The page cannot see its transition and still.js cannot move it, so it is moved here.
  const thumbs = new Map(), moving = new Map(), extra = [];
  cdp.on('Animation.animationStarted', ({ animation: { id, name, source: x } }) => { const where = thumbs.get(x.backendNodeId); if (!where) return;
    moving.set(id, { at: 0, end: x.duration + x.delay }); extra.push(['motion', `${where}::thumb ${name} ${x.duration}ms${x.delay ? ` after ${x.delay}ms` : ''} ${x.easing}`]); });
  page.on('pageerror', e => extra.push(['error', e.message])); page.on('console', m => { if (m.type() === 'error') extra.push(['error', m.text()]); });
  const run = async ms => { await page.evaluate(n => window.__still.run(n), ms);
    for (const [id, m] of [...moving]) { m.at = Math.min(m.at + ms, m.end); if (m.at === m.end) moving.delete(id); await cdp.send('Animation.seekAnimations', { animations: [id], currentTime: m.at }).catch(() => {}); } };
  const inside = async work => { const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
    const walk = async (n, input) => { const a = Object.fromEntries((n.attributes ?? []).reduce((l, v, i, all) => (i % 2 ? l : [...l, [v, all[i + 1]]]), []));
      if (n.localName === 'input' && a.type === 'range') input = `#${a.id}`;
      if (input && ['thumb', 'track'].includes(a.id)) await work(n, input, a.id);
      for (const k of [...(n.children ?? []), ...(n.shadowRoots ?? [])]) await walk(k, input); };
    await walk(root); };
  const arrived = async () => { await page.evaluate(() => window.__still.frames()); await run(0); }; // the event is handled, its transitions stand at 0
  const finger = (type, on = true) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: on ? [{ x: at.x, y: at.y }] : [] });
  // where: a selector, or [x, y]; part: the share of the width and the height
  const go = async (where, part = [0.5, 0.5]) => {
    if (Array.isArray(where)) [at.x, at.y] = where;
    else { const box = await page.evaluate(([s, p]) => { const el = document.querySelector(s); let r = el.getBoundingClientRect();
      const sheet = el.closest('#sheet'), h = sheet?.getBoundingClientRect();
      if (h && (r.top < h.top || r.bottom > Math.min(h.bottom, innerHeight))) { el.scrollIntoView({ block: 'center', behavior: 'instant' }); r = el.getBoundingClientRect(); }
      return [r.x + r.width * p[0], r.y + r.height * p[1]]; }, [where, part]); [at.x, at.y] = box; } };
  const app = { page, cdp, run,
    down: async (where, part) => { await go(where, part); if (touch) await finger('touchStart'); else { await page.mouse.move(at.x, at.y); await page.mouse.down(); } await arrived(); },
    move: async (where, part) => { await go(where, part); if (touch) await finger('touchMove'); else await page.mouse.move(at.x, at.y); await arrived(); },
    up: async () => { if (touch) await finger('touchEnd', false); else await page.mouse.up(); await arrived(); },
    // a tap whose effects are at time 0: nothing has moved yet
    tap: async (where, part) => { await app.down(where, part); await app.up(); },
    key: async k => { await page.keyboard.press(k); await arrived(); },
    look: () => page.evaluate(() => window.__still.look()), state: () => page.evaluate(() => window.__still.state()), log: async () => [...await page.evaluate(() => window.__still.log()), ...extra.splice(0)],
    // getComputedStyle gives the style of the input for the thumb and the track: a wrong answer with no error
    ranges: async () => { const out = {}, skip = new RegExp(await page.evaluate(() => window.__still.skip)); await inside(async (n, input, part) => { out[`${input}::${part}`] = (await cdp.send('CSS.getComputedStyleForNode', { nodeId: n.nodeId })).computedStyle.filter(p => !skip.test(p.name)); }); return out; },
    // One full layout first: a letter that was drawn on the way to the state can stand on another half pixel. It is laid out in the other size and not drawn in it.
    // The picture comes from the browser itself: page.screenshot() gives the same pixels in 0.2 s and not in 0.03 s
    picture: async () => { await page.evaluate(async () => { const e = document.documentElement; e.style.zoom = '1.01'; void e.offsetWidth; e.style.zoom = ''; await window.__still.frames(); });
      // After a layout the browser looks again at what is under the pointer, on its own time: a button that opened the modal sheet has none. Only forced colours show that, so there the picture waits for it
      await page.waitForFunction(() => { const d = document.querySelector('dialog:modal'); return !d || !matchMedia('(forced-colors: active)').matches || ![...document.querySelectorAll('button:hover')].some(x => !d.contains(x)); }, undefined, { polling: 10, timeout: 10000 });
      await page.evaluate(() => window.__still.frames()); return Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })).data, 'base64'); },
    close: () => context.close() };
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const ready = async () => { await page.evaluate(() => Promise.all([...document.fonts].map(f => f.load()))); await page.evaluate(() => window.__still.frames()); await run(1000); app.loaded = (await app.log()).filter(l => l[0] !== 'motion');
    thumbs.clear(); await inside((n, input, part) => { if (part === 'thumb') thumbs.set(n.backendNodeId, input); }); };
  app.reload = async () => { await page.reload({ waitUntil: 'load' }); await ready(); };
  await page.goto(url, { waitUntil: 'load' });
  // a slow file starts transitions while the page loads (from no style to the first style): ready() ends them, they are chance and not the app
  await ready();
  return app;
}
export async function pool(jobs, n, work) { // n at a time; the order of the results is that of the jobs
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < jobs.length) { const k = i++; out[k] = await work(jobs[k]); } }));
  return out;
}
