// front/ is the look of the parts as the app shows them. front/parts.css is loaded by the page; front/markup/ is for the board of
// the toolkit and for a reader, and nothing runs it, so these tests hold it to the app.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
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
  const states = ['on', 'down', 'held', 'playing'], used = new Set(heads.flatMap(s => [...s.matchAll(/\.([a-z][\w-]*)/g)].map(m => m[1])));
  assert.deepEqual([...used].filter(c => !all.has(c) && !states.includes(c)), ['scenes']); }); // said in a note of choice.html
