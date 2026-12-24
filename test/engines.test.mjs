// engines/: small modules that other apps use too, each a copy from apcanario/toolkit. test/taken.mjs holds each file to engines/lock.json (npm test runs it).
// Their interface tests are in the toolkit (engines/<name>/). Here: how a second app would use them, and that the build takes each file that the page loads.
import test from 'node:test'; import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), read = f => readFileSync(join(root, f), 'utf8');
test('the lock test finds a file that was edited, and one that the lock does not name', () => { const run = dir => spawnSync(process.execPath, ['test/taken.mjs', dir], { cwd: root, encoding: 'utf8' });
  assert.equal(run('engines').status, 0, run('engines').stdout); assert.match(run('test').stdout, /no lock\.json/); assert.equal(run('test').status, 1); });
test('how rdr would use the six engines that came out of esc', () => {
  const { NODE_TEST_CONTEXT, ...env } = process.env, got = spawnSync(process.execPath, ['--test', 'docs/plans/esc-1/rdr.test.mjs'], { cwd: root, encoding: 'utf8', env }); assert.equal(got.status, 0, got.stdout + got.stderr); });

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
