// front/ is the look of the parts as the app shows them. front/parts.css is loaded by the page; front/markup/ is for the board of
// the toolkit and for a reader, and nothing runs it, so these tests hold it to the app.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { share, STATES } from './front/states.mjs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), bare = t => t.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '');
const parts = bare(read('front/parts.css'));
const heads = parts.replace(/\{[^{}]*\}/g, '\n').split('\n').map(s => s.trim()).filter(Boolean); // the selectors and the @media lines
const files = readdirSync(new URL('../front/markup/', import.meta.url)), words = t => new Set([...t.matchAll(/(?:class="|className = ')([^"']*)/g)].flatMap(m => m[1].split(/\s+/)));
const app = words(bare(read('index.html')) + read('engine/main.js'));

test('no rule of a part names an id, so another page can use it', () => assert.deepEqual(heads.filter(s => s.includes('#')), []));
test('the page loads the parts after its own style', () => { const p = read('index.html'); assert.ok(p.indexOf('href="style.css"') > 0 && p.indexOf('href="style.css"') < p.indexOf('href="front/parts.css"')); });
test('each class of the markup is in the app and in the look', () => { for (const f of files) for (const c of words(bare(read('front/markup/' + f)))) {
  assert.ok(app.has(c), `${f}: .${c} is not in the app`); assert.match(parts, new RegExp(`\\.${c}(?![\\w-])`), `${f}: .${c} has no rule`); } });
test('each class with a rule is in the markup, or is a state that the app sets', () => { const all = new Set(files.flatMap(f => [...words(bare(read('front/markup/' + f)))]));
  const states = ['on', 'down', 'playing'], used = new Set(heads.flatMap(s => [...s.matchAll(/\.([a-z][\w-]*)/g)].map(m => m[1])));
  assert.deepEqual([...used].filter(c => !all.has(c) && !states.includes(c)), ['scenes']); }); // said in a note of choice.html

// The desktop layout (SPEC §11.7) begins at one place, and what is under it is the phone's. That it holds: the cases "desktop:" of npm run front
test('the desktop layout has one condition, in the page, in the parts and in the tokens', () => { for (const f of ['style.css', 'front/parts.css', 'tokens.css']) {
  const wide = bare(read(f)).match(/@media[^{]*min-width:\s*900px[^{]*/g).map(m => m.replace(/\s/g, '')); assert.deepEqual(wide, ['@media(min-width:900px)and(min-height:560px)'], f); } });

// Google Play asks for a way to the privacy page inside the app (row PL-8), and the page says that the settings stay on the phone (row PL-21)
test('the settings have one link, to the privacy page that the store names', () => { const page = read('index.html'), links = page.match(/<a [^>]*>/g), to = 'https://apcanario.github.io/esc/privacy.html';
  assert.equal(links.length, 1); assert.ok(page.indexOf(links[0]) > page.indexOf('<dialog id="sheet"') && page.indexOf(links[0]) < page.indexOf('</dialog>'));
  assert.match(links[0], new RegExp(`href="${to}" target="_blank" rel="noopener"`)); assert.ok(page.includes('>Privacy policy<')); assert.ok(read('store/forms.md').includes(`| Privacy policy | \`${to}\` |`)); assert.match(read('privacy.html'), /<h1>esc: privacy policy<\/h1>/);
  assert.equal(JSON.parse(read('capacitor.config.json')).server?.allowNavigation, undefined, 'Capacitor would open the page inside the app'); });
test('Android copies nothing of the app into a backup', () => { assert.match(read('android/app/src/main/AndroidManifest.xml'), /android:allowBackup="false"/); assert.match(read('store/forms.md'), /`allowBackup` is \*\*false\*\*/); });

// The proof of the front end can run on more than one machine (package.json, front:*). Together the shares are the whole proof: each state in one of them, and each other kind of check.
test('the shares of npm run front leave nothing out', () => { const { front, ...scripts } = Object.fromEntries(Object.entries(JSON.parse(read('package.json')).scripts).filter(([k]) => /^front(:|$)/.test(k)));
  const ids = Object.entries(STATES).flatMap(([screen, s]) => Object.keys(s).map(n => `${screen} ${n}`)), done = [], kinds = [];
  for (const s of Object.values(scripts)) { const [, what, part] = /^node test\/front\/front\.mjs --what (\S+)(?: --part (\S+))?$/.exec(s); for (const k of what.split(',')) k === 'looks' ? done.push(...share(ids, part)) : kinds.push(k); }
  assert.equal(front, 'node test/front/front.mjs'); assert.deepEqual(done.sort(), ids.sort()); assert.deepEqual(kinds.sort(), ['cases', 'runs', 'strokes']);
  for (const bad of ['0/2', '3/2', '2', 'a']) assert.throws(() => share(ids, bad)); });
