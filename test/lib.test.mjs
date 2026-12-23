// lib/ is a copy of the toolkit's behaviour library. It is changed there and taken again (tools/lib.mjs), never edited here.
import test from 'node:test'; import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../lib/', import.meta.url), lock = JSON.parse(readFileSync(new URL('lock.json', dir), 'utf8'));
test('the lock names the repo and one whole commit', () => { assert.equal(lock.repo, 'apcanario/toolkit'); assert.match(lock.commit, /^[0-9a-f]{40}$/); });
test('each file of lib/ is the one of the lock, byte for byte', () => {
  for (const [f, sha] of Object.entries(lock.files)) assert.equal(createHash('sha256').update(readFileSync(new URL(f, dir))).digest('hex'), sha, `lib/${f} was changed by hand: change it in ${lock.repo}`); });
test('no file is in lib/ that the lock does not name', () => assert.deepEqual(readdirSync(dir).sort(), [...Object.keys(lock.files), 'lock.json'].sort()));
