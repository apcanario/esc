// engines/: small modules that other apps use too. What the lock names is a copy from apcanario/toolkit. The others were made here (docs/plans/esc-1/engines/) and
// wait for the toolkit: each is the same file, byte for byte, until take.py brings it with the lock.
import test from 'node:test'; import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), read = f => readFileSync(join(root, f), 'utf8'), HERE = 'docs/plans/esc-1/engines';
const lock = existsSync(join(root, 'engines/lock.json')) ? JSON.parse(read('engines/lock.json')) : { files: {} }, folders = !existsSync(join(root, HERE)) ? [] : readdirSync(join(root, HERE), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const sources = Object.fromEntries(folders.flatMap(n => [`${n}.js`, `${n}-native.js`].filter(f => existsSync(join(root, HERE, n, f))).map(f => [f, `${HERE}/${n}/${f}`])));

test('each file of engines/ is the one of the lock, or the one that was made here', () => {
  for (const [f, sha] of Object.entries(lock.files)) assert.equal(createHash('sha256').update(read(`engines/${f}`)).digest('hex'), sha, `engines/${f} was changed by hand: change it in ${lock.repo}`);
  for (const f of readdirSync(join(root, 'engines')).filter(f => f !== 'lock.json' && !lock.files[f])) { assert.ok(sources[f], `engines/${f}: no lock and no source`); assert.equal(read(`engines/${f}`), read(sources[f]), `engines/${f} is not ${sources[f]}`); } });
test('the interface tests of the engines that were made here, and how rdr would use them', { skip: !folders.length && 'all are in the toolkit' }, () => {
  const { NODE_TEST_CONTEXT, ...env } = process.env, got = spawnSync(process.execPath, ['--test', ...folders.map(n => `${HERE}/${n}/${n}.test.mjs`), 'docs/plans/esc-1/rdr.test.mjs'], { cwd: root, encoding: 'utf8', env }); assert.equal(got.status, 0, got.stdout + got.stderr); });

// What the page loads, file by file, from index.html on: scripts, styles, the files that these import, also a file that comes later (import()).
const links = (f, text) => f.endsWith('.css') ? [...text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/url\(\s*['"]?([^'")]+)/g)].map(m => m[1])
  : f.endsWith('.html') ? [...text.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+)"/g)].map(m => m[1]) : f.endsWith('.js') ? [...text.replace(/\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/.*$/gm, '').matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)['"]([^'"]+)['"]/g)].map(m => m[1]) : [];
function loaded(from, get = read) { const all = new Set([from]); for (const f of all) if (/\.(html|css|js)$/.test(f)) for (const to of links(f, get(f))) if (!/^(data|https?):/.test(to)) all.add(posix.normalize(posix.join(dirname(f), to))); return [...all]; }
const shipped = text => /for \(const f of \[(.*?)\]\)/.exec(text)[1].match(/[^', ]+/g), missing = (files, list) => files.filter(f => !list.some(s => f === s || f.startsWith(`${s}/`)));
test('the build, so the site and the APK, takes each file that the page loads', () => { const files = loaded('index.html');
  for (const f of ['engine/main.js', 'engine/capture.js', 'lib/core.js', 'style.css', ...readdirSync(join(root, 'engines')).filter(f => f.endsWith('.js')).map(f => `engines/${f}`)]) assert.ok(files.includes(f), `${f} is not found from index.html`);
  for (const f of files) assert.ok(existsSync(join(root, f)), `${f}: the page loads it and it is not there`);
  assert.deepEqual(missing(files, shipped(read('tools/build.mjs'))), []); assert.equal(JSON.parse(read('capacitor.config.json')).webDir, 'dist'); });
test('that test finds a file that the build leaves out', () => { const list = shipped(read('tools/build.mjs'));
  assert.deepEqual(missing(loaded('index.html'), list.filter(f => f !== 'engines')).sort(), readdirSync(join(root, 'engines')).filter(f => f.endsWith('.js')).map(f => `engines/${f}`).sort());
  assert.deepEqual(missing(loaded('index.html', f => (f === 'other/new.js' ? '' : read(f) + (f === 'engine/main.js' ? "\nimport '../other/new.js';" : ''))), list), ['other/new.js']); });
