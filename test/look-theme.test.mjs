// One app with more than one theme (engine/look.js). The theme of esc is empty, so the page is as before (npm run front holds that); another theme fills the named places and leaves the settings of esc alone.
import test from 'node:test'; import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process'; import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
import esc from '../front/theme.js'; import { KEY, load, save } from '../engine/store.js';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), read = f => readFileSync(join(ROOT, f), 'utf8');

test('the theme of esc is empty, and each named place in the page is hidden until a theme fills it', () => {
  assert.deepEqual(esc, {});
  const places = read('index.html').match(/<[^>]*data-slot="[^"]*"[^>]*>/g); assert.equal(places.length, 6);
  for (const p of places) assert.match(p, / hidden>/);
});
test('each word that a theme can say is written in the head of engine/look.js', () => {
  const text = read('engine/look.js'), [, defaults] = /export const LOOK = \{([\s\S]*?), \.\.\.own \}/.exec(text), head = text.slice(0, text.indexOf('import '));
  for (const [, name] of defaults.replace(/=>[^,}]*(\([^)]*\))?/g, '').matchAll(/(?:^|, |\n\s*)(\w+)(?=:|\()/g)) assert.match(head, new RegExp(`\\b${name}\\b`), name);
});
test('a theme with its own key reads the settings of esc one time and never writes them', () => {
  const box = new Map(), storage = { getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
  save({ ...load(storage), bg: 20, scene: 'ink' }, storage); const before = box.get(KEY);
  const mine = load(storage, 'other', KEY); assert.equal(mine.bg, 20); assert.equal(mine.scene, 'ink');
  save({ ...mine, bg: 90 }, storage, 'other');
  assert.equal(box.get(KEY), before); assert.equal(load(storage).bg, 20); assert.equal(load(storage, 'other', KEY).bg, 90);
});
test('the build lays a theme over the app, from any folder, and the site of esc is not touched', () => {
  const dir = mkdtempSync(join(tmpdir(), 'esc-theme-')), theme = join(dir, 'theme'), out = join(dir, 'out');
  try {
    mkdirSync(join(theme, 'front'), { recursive: true }); mkdirSync(join(theme, 'fonts'));
    for (const [f, text] of [['tokens.css', ':root{--x:1}'], ['style.css', 'body{color:red}'], ['front/parts.css', ''], ['front/theme.js', "export default { key: 'other' };\n"], ['fonts/one.woff2', 'x']]) writeFileSync(join(theme, f), text);
    const go = (...more) => spawnSync(process.execPath, [join(ROOT, 'tools/build.mjs'), '--theme', theme, '--out', out, ...more], { cwd: dir, encoding: 'utf8' });
    const got = go('--name', 'other name'); assert.equal(got.status, 0, got.stderr);
    const page = readFileSync(join(out, 'index.html'), 'utf8');
    assert.match(page, /<title>other name<\/title>/); assert.match(page, /class="wm">other name</); assert.match(page, />other name guides a pace/); assert.doesNotMatch(page, /ks esc|claude:search/);
    assert.equal(readFileSync(join(out, 'style.css'), 'utf8'), 'body{color:red}'); assert.match(readFileSync(join(out, 'front/theme.js'), 'utf8'), /key: 'other'/);
    assert.deepEqual([existsSync(join(out, 'fonts/one.woff2')), existsSync(join(out, 'fonts/inter-latin-400-normal.woff2')), existsSync(join(out, 'audio/waves.mp3'))], [true, false, true]);
    assert.ok(!existsSync(join(dir, 'dist')));
    rmSync(join(theme, 'style.css')); const bad = go(); assert.notEqual(bad.status, 0); assert.match(bad.stderr, /the theme has no style\.css/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
