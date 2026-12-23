// The design values: design/tokens.json is the source, tokens.css is built from it (tools/tokens.mjs checks that at the end of npm test).
import test from 'node:test'; import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { PALETTES, slots } from '../engine/theme.js';
import { FADE } from '../engine/visual.js';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const css = (read('style.css') + read('front/parts.css')).replace(/\/\*[\s\S]*?\*\//g, ''), sets = JSON.parse(read('design/tokens.json')).sets;
const tokens = Object.assign({}, ...Object.values(sets).flatMap(s => Object.values(s)));
const sheets = html => [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<link\b[^>]*>/g)].map(m => m[0]).filter(l => /rel="?stylesheet/.test(l)).map(l => /href="([^"]*)"/.exec(l)?.[1]);
const linked = html => { const s = sheets(html), i = s.indexOf('tokens.css'); return i >= 0 && i < s.indexOf('style.css'); };

test('each page with style.css links tokens.css before it', () => {
  const pages = readdirSync(new URL('..', import.meta.url)).filter(f => f.endsWith('.html') && sheets(read(f)).includes('style.css'));
  assert.ok(pages.includes('index.html'));
  for (const f of pages) assert.ok(linked(read(f)), f + ' does not link tokens.css before style.css'); });
test('the page check fails without the link, with the link after style.css, or in a comment', () => {
  const page = read('index.html'), link = '<link rel="stylesheet" href="tokens.css">\n';
  assert.ok(page.includes(link)); assert.ok(!linked(page.replace(link, ''))); assert.ok(!linked(page.replace(link, `<!-- ${link} -->`)));
  assert.ok(!linked(page.replace(link, '').replace('</head>', link + '</head>'))); });
test('a page older than the link gets the tokens from style.css: the import is its first rule', () => assert.match(css.trim(), /^@import url\(tokens\.css\);/));
test('the build copies tokens.css', () => { assert.match(read('tools/build.mjs'), /'tokens\.css'/); assert.ok(existsSync(new URL('../tokens.css', import.meta.url))); });
test('each var() of the CSS has a value, and each token is read', () => {
  const live = ['at', 'n', 'i']; // lib/slider.js and main.js set these: the slider's place, the count and the place of the mode bar
  const used = new Set([...css.matchAll(/var\(--([\w-]+)/g)].map(m => m[1]));
  for (const n of used) assert.ok(tokens[n] || live.includes(n), '--' + n + ' has no value');
  const all = css + JSON.stringify(sets);
  for (const n of Object.keys(tokens)) assert.ok(used.has(n) || all.includes(`.${n}}`), '--' + n + ' is not read'); });
test('the palette slots before the script runs are Lagoon, in the token file and in the @property rules', () => {
  const first = Object.fromEntries([...css.matchAll(/@property --(\w+)\{[^}]*initial-value:(#\w+)/g)].map(m => [m[1], m[2]]));
  const hex = Object.fromEntries(['c1', 'c2', 'c3', 'c4', 'b1', 'b2'].map(n => [n, tokens[n].$value.hex]));
  assert.deepEqual(first, hex);
  assert.deepEqual(Object.values(hex), [...slots(PALETTES.lagoon.c), ...PALETTES.lagoon.b]); });
test('the canvas and the page cross-fade a palette in the same time', () => assert.equal(tokens['time-palette'].$value.value, FADE));
test('a palette fade gives a new style to body and the sheet only: the slots and their gradients are not inherited', () => {
  const slots = ['c1', 'c2', 'c3', 'c4', 'b1', 'b2'], sheet = css.match(/dialog\.sheet\{(--c1:[^}]*)\}/)?.[1] ?? '';
  for (const n of [...slots, 'bg', 'sheet-bg']) assert.match(css, new RegExp(`@property --${n}\\{[^}]*inherits:false`), '--' + n);
  for (const n of slots) { assert.ok(sheet.split(';').includes(`--${n}:inherit`), 'the sheet does not take --' + n); assert.ok(!css.includes(`var(--${n})`), '--' + n + ' is read outside the two gradients'); }
  const readers = Object.values(sets).flatMap(s => Object.values(s)).flatMap(Object.entries).filter(([, t]) => /\{semantic\.[cb]\d\}/.test(t.$value)).map(([n]) => n);
  assert.deepEqual(readers, ['bg', 'sheet-bg']); assert.ok(sets.body.semantic.bg && sets.sheet.semantic['sheet-bg']); });
