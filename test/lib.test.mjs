// lib/ is a copy of the toolkit's behaviour library. It is changed there and taken again (python3 <toolkit>/ui/take.py --into lib), never edited here.
// A part that the toolkit does not have yet was made here, in the form of the library: its source is docs/plans/esc-2/lib/, and lib/ has a plain copy until take.py brings it with the lock.
import test from 'node:test'; import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../lib/', import.meta.url), lock = JSON.parse(readFileSync(new URL('lock.json', dir), 'utf8'));
test('the lock names the repo and one whole commit', () => { assert.equal(lock.repo, 'apcanario/toolkit'); assert.match(lock.commit, /^[0-9a-f]{40}$/); });
test('each file of lib/ is the one of the lock, byte for byte', () => {
  for (const [f, sha] of Object.entries(lock.files)) assert.equal(createHash('sha256').update(readFileSync(new URL(f, dir))).digest('hex'), sha, `lib/${f} was changed by hand: change it in ${lock.repo}`); });
// Without it the browser takes the back button of Android to close the sheet; as it is, back leaves the app. No browser test can press it.
test('the sheet leaves the back button alone', () => assert.match(readFileSync(new URL('../index.html', import.meta.url), 'utf8'), /<dialog id="sheet"[^>]* closedby="none"/));
test('the browser draws no ring round the sheet itself, which takes the focus when a tap in it hits no control', () => assert.match(readFileSync(new URL('../front/parts.css', import.meta.url), 'utf8'), /dialog\.sheet\{[^}]*outline-style:none/));
const here = new URL('../docs/plans/esc-2/lib/', import.meta.url), files = readdirSync(dir, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => `${f.parentPath}/${f.name}`.replaceAll('\\', '/').split('/lib/').at(-1).replace(/^\/+/, ''));
const made = files.filter(f => f !== 'lock.json' && !lock.files[f]);
test('a file of lib/ that the lock does not name was made here: it is its source, byte for byte', () => { for (const f of made) { assert.ok(existsSync(new URL(f, here)), `lib/${f}: no lock and no source`);
  assert.ok(readFileSync(new URL(f, dir)).equals(readFileSync(new URL(f, here))), `lib/${f} is not docs/plans/esc-2/lib/${f}: change the source, then copy it`); } });
test('each part that was made here has its contract, its bare markup and its guide', () => { for (const f of made.filter(f => f.endsWith('.js'))) { const at = f.includes('/') ? f.replace(/\.js$/, '') : `parts/${f.replace(/\.js$/, '')}`;
  for (const end of ['.json', '.html', '.guide.json']) assert.ok(existsSync(new URL(at + end, here)), `docs/plans/esc-2/lib/${at}${end} is missing`);
  for (const end of ['.json', '.guide.json']) assert.equal(JSON.parse(readFileSync(new URL(at + end, here), 'utf8')).part, at.split('/').at(-1)); } });
