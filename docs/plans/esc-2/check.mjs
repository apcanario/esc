// The five parts that were made here, each in a page of its own with its bare markup, in a real browser on real time: what esc does not use of them
// (keys, a click of a screen reader, roles, a hit that the part shows itself) and what frozen time does not see.   node docs/plans/esc-2/check.mjs
// It reads the copies in lib/ (test/lib.test.mjs holds them to the sources in docs/plans/esc-2/lib/). Not a part of npm test: it needs Chromium.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser } from '../../../test/front/app.mjs';

const ROOT = resolve(fileURLToPath(new URL('../../..', import.meta.url))), HERE = join(ROOT, 'docs/plans/esc-2/lib'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const bare = f => readFileSync(join(HERE, f), 'utf8');
const pages = {}; // name -> html
const server = createServer((req, res) => { const path = new URL(req.url, 'http://x').pathname;
  try { const body = pages[path] ?? readFileSync((p => { if (!p.startsWith(ROOT + sep)) throw 0; return p; })(resolve(ROOT, '.' + path))); res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'text/html' }); res.end(body); } catch { res.writeHead(404); res.end(); } });
await new Promise(done => server.listen(0, '127.0.0.1', done));
const b = await browser(), base = `http://127.0.0.1:${server.address().port}`; let n = 0;
// a page with some markup and a module script; window.got collects each partchange
async function page(markup, script, { touch = false, css = '' } = {}) {
  const name = `/page${++n}`;
  pages[name] = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/lib/lib.css">${css}<body style="margin:0">${markup}<script type="module">
    window.got = []; document.addEventListener('partchange', e => { const { item, ...d } = e.detail; window.got.push({ ...d, on: e.target.dataset.part, field: item?.getAttribute?.('value') }); if (window.refuse?.(e)) e.preventDefault(); });
    ${script}\nimport { mount } from '/lib/core.js'; mount(document); window.ready = true;</script>`;
  const context = await b.newContext({ viewport: { width: 400, height: 600 }, hasTouch: touch, isMobile: touch }), p = await context.newPage();
  p.on('pageerror', e => { throw e; }); await p.goto(base + name); await p.waitForFunction(() => window.ready);
  const cdp = await context.newCDPSession(p), mid = async s => { const r = await p.locator(s).boundingBox(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  const touches = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map((q, id) => ({ ...q, id: q.id ?? id })) });
  return { p, mid, touches, got: () => p.evaluate(() => window.got.splice(0)), close: () => context.close() };
}
const done = [], test = async (name, work) => { await work(); done.push(name); console.log(`ok   ${name}`); };

await test('slider-ticks: a key that crosses a tenth says one tick; a value of the app says none; held while a mouse is down', async () => {
  const a = await page(bare('parts/slider-ticks.html'), "import '/lib/slider.js'; import '/lib/slider-ticks.js';");
  await a.p.focus('#level'); for (let i = 0; i < 9; i++) await a.p.keyboard.press('ArrowRight'); assert.deepEqual(await a.got(), []); // 70 to 79
  await a.p.keyboard.press('ArrowRight'); assert.deepEqual(await a.got(), [{ tick: 8, from: 7, value: '80', on: 'slider', field: undefined }]);
  await a.p.evaluate(async () => { const i = document.querySelector('#level'); i.value = 12; const { sync } = await import('/lib/core.js'); sync(i.parentElement); }); assert.deepEqual(await a.got(), []);
  await a.p.keyboard.press('ArrowRight'); assert.deepEqual(await a.got(), [], 'the step is read again before a key: 12 to 13 is no tick');
  const m = await a.mid('#level'); await a.p.mouse.move(m.x, m.y); await a.p.mouse.down(); assert.equal(await a.p.getAttribute('[data-part=slider]', 'data-held'), '');
  await a.p.mouse.up(); assert.equal(await a.p.getAttribute('[data-part=slider]', 'data-held'), null); await a.close(); });

await test('hidden-controls: a touch on a free place hides, a touch brings back, the seconds hide, a no is asked again, a key brings back with the focus', async () => {
  const a = await page(`<div style="height:300px;padding:40px">${bare('parts/hidden-controls.html').replace('data-after="5"', 'data-after="0.3"')}</div>`, "import '/lib/hidden-controls.js';", { touch: true });
  const part = '[data-part=hidden-controls]', hidden = () => a.p.evaluate(s => document.querySelector(s).hasAttribute('data-hidden'), part), btn = await a.mid(`${part} button`), keep = await a.mid('[data-keep]');
  await a.p.touchscreen.tap(btn.x, btn.y); assert.equal(await hidden(), false, 'a control keeps them'); await a.p.touchscreen.tap(keep.x, keep.y); assert.equal(await hidden(), false, 'data-keep keeps them');
  await a.p.waitForTimeout(400); assert.equal(await hidden(), true); assert.deepEqual((await a.got()).map(g => g.by), ['time']);
  const free = { x: btn.x + 150, y: btn.y }; await a.p.touchscreen.tap(free.x, free.y); assert.equal(await hidden(), false); await a.p.touchscreen.tap(free.x, free.y); assert.equal(await hidden(), true);
  assert.deepEqual(await a.got(), [{ hidden: false, by: 'touch', on: 'hidden-controls', field: undefined }, { hidden: true, by: 'touch', on: 'hidden-controls', field: undefined }]);
  // nothing goes away under a finger that is down; the seconds begin when it leaves
  await a.p.touchscreen.tap(free.x, free.y); await a.touches('touchStart', [btn]); await a.p.waitForTimeout(700); assert.equal(await hidden(), false, 'a finger is down');
  await a.touches('touchEnd', []); await a.p.waitForTimeout(150); assert.equal(await hidden(), false); await a.p.waitForTimeout(300); assert.equal(await hidden(), true); await a.got();
  // the touch that brings them back presses nothing, the next one does; a click of a script after it is heard
  await a.p.evaluate(s => { window.pressed = 0; document.querySelector(`${s} button`).addEventListener('click', () => { window.pressed++; }); }, part);
  await a.p.touchscreen.tap(btn.x, btn.y); assert.equal(await hidden(), false); assert.equal(await a.p.evaluate(() => pressed), 0, 'the touch that brings them back presses nothing');
  await a.p.evaluate(s => document.querySelector(`${s} button`).click(), part); assert.equal(await a.p.evaluate(() => pressed), 1); await a.p.touchscreen.tap(btn.x, btn.y); assert.equal(await a.p.evaluate(() => pressed), 2);
  await a.p.touchscreen.tap(free.x, free.y); await a.got();
  await a.p.touchscreen.tap(free.x, free.y); await a.p.evaluate(() => { window.refuse = e => e.detail.by === 'time'; }); await a.p.waitForTimeout(750);
  const asked = await a.got(); assert.equal(await hidden(), false, JSON.stringify(asked)); assert.ok(asked.filter(g => g.by === 'time').length >= 2, 'after a no it asks again');
  await a.p.evaluate(() => { window.refuse = null; }); await a.p.focus(`${part} button`); await a.p.waitForTimeout(400); assert.equal(await hidden(), true);
  await a.p.evaluate(() => document.activeElement.blur()); await a.p.keyboard.press('Shift'); assert.equal(await hidden(), true, 'Shift alone is no key'); await a.p.keyboard.press('Enter');
  assert.equal(await hidden(), false); assert.equal(await a.p.evaluate(() => document.activeElement.localName), 'button'); assert.equal((await a.got()).at(-1).by, 'key');
  await a.p.evaluate(s => document.querySelector(s).removeAttribute('data-armed'), part); await a.p.touchscreen.tap(free.x, free.y); await a.p.waitForTimeout(400); assert.equal(await hidden(), false, 'not armed: nothing'); await a.close(); });

await test('breath-ring: --at in steps, a word and an event for each new phase but the first, rest, a clock that throws, the halo', async () => {
  const a = await page(`<div style="height:400px;container-type:size;position:relative">${bare('instruments/breath-ring.html')}</div>${bare('instruments/halo.html')}`,
    "import { follow, phase } from '/lib/instruments/breath-ring.js'; window.follow = follow; window.phase = phase;", { css: '<link rel="stylesheet" href="/lib/instruments/breath-ring.css">' });
  const read = () => a.p.evaluate(() => { const p = document.querySelector('[data-part=breath-ring]'), r = p.querySelector('[data-el=ring]'); return { at: r.style.getPropertyValue('--at'), word: p.querySelector('[data-el=word]').textContent, text: p.querySelector('[data-el=text]').textContent, wide: Math.round(r.getBoundingClientRect().width) }; });
  await a.p.evaluate(() => { window.now = { text: 'rest' }; window.asked = 0; follow(document.querySelector('[data-part=breath-ring]'), () => { asked++; if (now === 'throw') throw new Error('x'); return now; }); });
  assert.deepEqual(await read(), { at: '0', word: '', text: 'rest', wide: 200 }); const idle = await a.p.evaluate(() => asked); await a.p.waitForTimeout(100); assert.equal(await a.p.evaluate(() => asked), idle, 'no frame at rest');
  const set = now => a.p.evaluate(v => { window.now = v; follow(document.querySelector('[data-part=breath-ring]'), window.reader ??= () => { asked++; if (now === 'throw') throw new Error('x'); return now; }); }, now);
  await set({ at: 0.33337, key: '0:0', word: 'in', text: 'left 5', run: 1 }); await a.p.waitForTimeout(60); assert.deepEqual(await read(), { at: '0.3334', word: 'in', text: 'left 5', wide: 267 }); assert.deepEqual(await a.got(), []);
  await set({ at: 1, key: '0:1', word: 'out', text: 'left 4', run: 1 }); await a.p.waitForTimeout(60); assert.deepEqual(await read(), { at: '1.0000', word: 'out', text: 'left 4', wide: 400 }); assert.deepEqual(await a.got(), [{ phase: '0:1', word: 'out', on: 'breath-ring', field: undefined }]);
  await set({ at: 0, key: '0:0', word: 'in', text: 'new', run: 2 }); await a.p.waitForTimeout(60); assert.deepEqual(await a.got(), [], 'a new run: its first phase is no change'); assert.ok(await a.p.evaluate(() => asked) > idle + 5, 'it runs frames');
  await set('throw'); await a.p.waitForTimeout(60); const dead = await a.p.evaluate(() => asked); await a.p.waitForTimeout(60); assert.equal(await a.p.evaluate(() => asked), dead, 'a clock that throws stops the ring');
  await set({ text: 'rest again' }); assert.deepEqual(await read(), { at: '0', word: '', text: 'rest again', wide: 200 });
  assert.equal(await a.p.evaluate(() => { const h = document.querySelector('[data-form=halo]'); phase(h, 'in'); const x = h.dataset.phase; phase(h, null); return x + h.hasAttribute('data-phase'); }), 'infalse'); await a.close(); });

const strip = (extra = '') => `<div style="height:560px;width:300px;display:grid">${bare('instruments/bands.html').replace('data-part="bands"', `data-part="bands" data-ring="0.2" ${extra}`)}</div>`;
const css = '<link rel="stylesheet" href="/lib/instruments/bands.css"><style>[data-el=field]{touch-action:none;border:0;padding:0}</style>';
await test('bands: a tap is one hit, a slide one for each field, two fingers each on their own, the gap plays nothing, a hit is shown and goes', async () => {
  const a = await page(strip(), "import '/lib/instruments/bands.js';", { touch: true, css }), f = async i => a.mid(`[data-el=field]:nth-child(${i})`);
  assert.equal(await a.p.getAttribute('[data-part=bands]', 'role'), 'group'); assert.equal(await a.p.locator('[data-el=field][tabindex="0"]').count(), 1);
  const heights = await a.p.evaluate(() => [...document.querySelectorAll('[data-el=field]')].map(x => Math.round(x.getBoundingClientRect().height * 10) / 10)); assert.equal(new Set(heights.slice(0, 8)).size, 1); assert.ok(Math.abs(heights[8] - 1.5 * heights[0]) < 0.2, 'the lowest is 1.5 times as high: ' + heights);
  const one = await f(3); await a.p.touchscreen.tap(one.x, one.y); await a.p.waitForTimeout(50);
  assert.deepEqual(await a.got(), [{ value: '65', strength: 0.75, by: 'hand', on: 'bands', field: '65' }], 'the click after the touch is no second hit');
  assert.equal(await a.p.getAttribute('[data-el=field]:nth-child(3)', 'data-hit'), 'hand'); await a.p.waitForTimeout(300); assert.equal(await a.p.getAttribute('[data-el=field]:nth-child(3)', 'data-hit'), null);
  const [p1, p2, p4, p8, p9] = await Promise.all([1, 2, 4, 8, 9].map(f));
  await a.touches('touchStart', [p1]); await a.touches('touchMove', [{ x: p1.x, y: p1.y + 5 }]); await a.touches('touchMove', [p2]); await a.touches('touchMove', [{ x: p2.x, y: (p1.y + p2.y) / 2 + 22 }]); await a.touches('touchMove', [p2]); await a.touches('touchMove', [p4]); await a.touches('touchEnd', []);
  assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['hand 69', 'slide 67', 'slide 64']);
  await a.touches('touchStart', [p1]); await a.touches('touchStart', [p1, p9]); await a.touches('touchMove', [p1, p8]); await a.touches('touchMove', [p2, p8]); await a.touches('touchMove', [p2, p9]); await a.touches('touchEnd', []);
  assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['hand 69', 'hand 50', 'slide 57', 'slide 67', 'slide 50'], 'each finger has its own last field');
  const gap = { x: p1.x, y: (p1.y + p2.y) / 2 }; assert.equal(await a.p.evaluate(g => document.elementFromPoint(g.x, g.y).dataset.part, gap), 'bands');
  await a.touches('touchStart', [gap]); await a.touches('touchMove', [p2]); await a.touches('touchEnd', []); assert.deepEqual(await a.got(), [], 'a finger that comes down in the gap plays nothing'); await a.close(); });

await test('bands: keys, the click of a screen reader, a mouse that leaves, a part that the app draws', async () => {
  const a = await page(strip(), "import { play } from '/lib/instruments/bands.js'; window.play = play;", { css }), f = async i => a.mid(`[data-el=field]:nth-child(${i})`), at = () => a.p.evaluate(() => document.activeElement.getAttribute('value'));
  await a.p.focus('[data-el=field]:nth-child(9)'); await a.p.keyboard.down('Enter'); await a.p.keyboard.down('Enter'); assert.equal(await a.p.getAttribute('[data-el=field]:nth-child(9)', 'data-down'), ''); await a.p.keyboard.up('Enter');
  assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['key 50'], 'a held key does not repeat, and no click comes after it');
  for (const [k, v] of [['ArrowUp', '57'], ['ArrowDown', '50'], ['End', '69'], ['Home', '50']]) { await a.p.keyboard.press(k); assert.equal(await at(), v, k); }
  await a.p.keyboard.press('3'); assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['key 58'], 'aria-keyshortcuts');
  await a.p.evaluate(() => document.querySelector('[data-el=field]:nth-child(5)').click()); assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['click 62']);
  const [p1, p2, p3] = await Promise.all([1, 2, 3].map(f)); await a.p.mouse.move(p1.x, p1.y); await a.p.mouse.down(); await a.p.mouse.move(p2.x, p2.y); await a.p.mouse.move(350, p2.y, { steps: 3 }); await a.p.mouse.move(350, p3.y); await a.p.mouse.move(p3.x, p3.y, { steps: 3 }); await a.p.mouse.up();
  assert.deepEqual((await a.got()).map(g => `${g.by} ${g.value}`), ['hand 69', 'slide 67'], 'a mouse that went out of the strip ends its stroke'); await a.p.waitForTimeout(50); assert.deepEqual(await a.got(), [], 'and its click is on no field');
  await a.p.evaluate(() => play(document.querySelector('[data-part=bands]'), 60)); assert.equal(await a.p.getAttribute('[data-el=field]:nth-child(6)', 'data-hit'), 'app'); assert.deepEqual(await a.got(), []); await a.close();
  const c = await page(strip('data-controlled'), "import '/lib/instruments/bands.js';", { touch: true, css }), m = await c.mid('[data-el=field]:nth-child(2)'); await c.p.touchscreen.tap(m.x, m.y);
  assert.equal((await c.got()).length, 1); assert.equal(await c.p.getAttribute('[data-el=field]:nth-child(2)', 'data-hit'), null); assert.equal(await c.p.getAttribute('[data-part=bands]', 'role'), null); assert.equal(await c.p.locator('[tabindex]').count(), 0); await c.close(); });

await test('bands with fields that are no buttons, as in esc: a long hold that ends in the gap is one hit, and a click with no touch is none', async () => {
  const a = await page(strip('data-controlled').replaceAll('<button', '<div').replaceAll('</button>', '</div>').replaceAll(' type="button" value=', ' data-value='), "import '/lib/instruments/bands.js';", { touch: true, css });
  const r = await a.p.locator('[data-el=field]:nth-child(3)').boundingBox(), edge = { x: r.x + r.width / 2, y: r.y + r.height - 2 };
  await a.touches('touchStart', [edge]); await a.touches('touchMove', [{ x: edge.x, y: edge.y + 5 }]); await a.p.waitForTimeout(900); await a.touches('touchEnd', []); await a.p.waitForTimeout(100);
  assert.equal((await a.got()).length, 1, 'found by the fresh reader: the click after the lift played the field again');
  await a.p.evaluate(() => document.querySelector('[data-el=field]:nth-child(5)').click()); assert.deepEqual(await a.got(), []); await a.close();
  const m = await page(strip(), "import '/lib/instruments/bands.js';", { css }), f = async i => m.mid(`[data-el=field]:nth-child(${i})`), [p2] = await Promise.all([2].map(f));
  await m.p.mouse.move(p2.x, p2.y); await m.p.mouse.down(); await m.p.mouse.move(350, p2.y, { steps: 3 }); await m.p.mouse.move(p2.x, p2.y, { steps: 3 }); await m.p.waitForTimeout(800); await m.p.mouse.up(); await m.p.waitForTimeout(50);
  assert.equal((await m.got()).length, 1, 'a mouse that went out and came back to the same button, and let go late'); await m.close(); });

await test('scenes: what lies under, a drawing that throws is dropped and told one time, the colours fade, cut(), not shown: no frame', async () => {
  const a = await page(`<div style="width:300px;height:200px">${bare('instruments/scenes.html').replace('<canvas', '<canvas style="width:100%;height:100%"')}</div>`, `import { scenes } from '/lib/instruments/scenes.js'; import { stage } from '/engines/stage.js';
    window.log = []; window.name = 'a'; window.colours = [[0, 0, 0]]; window.told = [];
    window.show = scenes(document.querySelector('canvas'), { stage, fade: 0.2, read: () => ({ name: window.name, colours: window.colours, extra: 7 }), failed: (n, e) => told.push(n + ': ' + e.message),
      under: [() => log.push('under'), () => { throw new Error('under fails'); }], drawings: { a: (g, f) => log.push('a ' + f.w + 'x' + f.h + ' ' + f.extra + ' ' + f.c[0].map(Math.round).join()), bad: () => { log.push('bad'); throw new Error('no'); } } });`);
  const log = () => a.p.evaluate(() => window.log.splice(0)), wait = ms => a.p.waitForTimeout(ms);
  assert.equal(await a.p.getAttribute('canvas', 'aria-hidden'), 'true'); await wait(80); assert.deepEqual(await log(), [], 'not shown: no frame');
  await a.p.evaluate(() => show.run(true, false)); await wait(80); assert.deepEqual(await log(), ['under', 'a 300x200 7 0,0,0'], 'one still frame');
  await a.p.evaluate(() => { window.colours = [[200, 100, 0]]; show.run(true); }); await wait(60); const mid = (await log()).filter(l => l.startsWith('a')).at(-1), [r] = mid.split(' ').at(-1).split(',').map(Number); assert.ok(r > 0 && r < 200, `it fades: ${mid}`);
  await wait(300); assert.equal((await log()).at(-1), 'a 300x200 7 200,100,0');
  await a.p.evaluate(() => { window.name = 'bad'; }); await wait(120); const after = await log(); assert.equal(after.filter(l => l === 'bad').length, 1, 'tried one time'); assert.ok(after.filter(l => l === 'under').length > 1, 'what lies under goes on');
  assert.deepEqual(await a.p.evaluate(() => [window.told, [...show.failed]]), [['bad: no'], ['bad']]);
  await a.p.evaluate(() => { window.name = 'a'; window.colours = [[10, 20, 30]]; show.cut(); show.run(true, false); }); await wait(80); assert.equal((await log()).at(-1), 'a 300x200 7 10,20,30', 'cut: at once');
  await a.p.evaluate(() => show.run(false)); await wait(40); await log(); await wait(80); assert.deepEqual(await log(), []); assert.ok(await a.p.evaluate(() => show.stats.frames > 5)); await a.close(); });

// Rule 5 of the toolkit's guides (ui/tests/lib-guides.spec.ts there): each example is a page that mounts, with lib/ beside it, and has each element that its contract does not call optional
import { readdirSync } from 'node:fs';
await test('each example of each guide mounts with ./lib/ beside it, has its part and its elements, and throws nothing', async () => {
  for (const folder of ['parts', 'instruments']) for (const file of readdirSync(join(HERE, folder)).filter(f => f.endsWith('.guide.json'))) {
    const guide = JSON.parse(bare(`${folder}/${file}`)), contract = JSON.parse(bare(`${folder}/${guide.part}.json`)), names = Object.entries(contract.elements).filter(([, says]) => !/\boptional\b/.test(says)).flatMap(([k]) => k.split(', '));
    assert.equal(guide.examples[0].good, true, file);
    for (const example of guide.examples) {
      const context = await b.newContext(), p = await context.newPage(), bad = []; p.on('pageerror', e => bad.push(e.message));
      await p.route('http://copy.test/**', r => { const path = new URL(r.request().url()).pathname.slice(1);
        if (path === 'page.html') return r.fulfill({ contentType: 'text/html', body: `<!doctype html><html lang="en"><meta charset="utf-8"><title>x</title>\n${bare(`${folder}/${example.markup}`)}</html>` });
        try { return r.fulfill({ contentType: TYPES[extname(path)] ?? 'text/plain', body: readFileSync(join(ROOT, path)) }); } catch { bad.push(`${path} is not there`); return r.fulfill({ status: 404 }); } });
      await p.goto('http://copy.test/page.html', { waitUntil: 'load' }); await p.waitForTimeout(150);
      // slider-ticks is more for slider, on the same element: it has no data-part of its own
      const seen = await p.evaluate(([part, names]) => ({ part: !!document.querySelector(`[data-part="${part}"]`), missing: names.filter(n => !document.querySelector(`[data-el="${n}"]`)), mounted: (globalThis[Symbol.for('toolkit.lib.roots')]?.size ?? 0) > 0 }), [guide.part === 'slider-ticks' ? 'slider' : guide.part, names]);
      assert.deepEqual([bad, seen], [[], { part: true, missing: [], mounted: true }], `${file}: ${example.markup}`); await context.close(); } } });

console.log(`${done.length} checks of the parts passed; Chromium ${b.version()}`); await b.close(); server.close();
