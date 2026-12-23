// Take the behaviour library from a clone of apcanario/toolkit: node tools/lib.mjs <clone>. It takes the files of the clone's
// commit, not of its folder, and writes lib/lock.json. test/lib.test.mjs holds the copy to the lock. When the toolkit has a
// tool for this (its row S13), this one goes.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
const FILES = ['core.js', 'choice.js', 'sheet.js', 'slider.js', 'lib.css'];
const clone = process.argv[2]; if (!clone) throw new Error('node tools/lib.mjs <clone of apcanario/toolkit>');
const git = (...a) => execFileSync('git', ['-C', clone, ...a]);
const commit = git('rev-parse', 'HEAD').toString().trim(), dir = new URL('../lib/', import.meta.url), files = {};
mkdirSync(dir, { recursive: true });
for (const f of FILES) { const body = git('show', `${commit}:ui/lib/${f}`); writeFileSync(new URL(f, dir), body); files[f] = createHash('sha256').update(body).digest('hex'); }
writeFileSync(new URL('lock.json', dir), JSON.stringify({ repo: 'apcanario/toolkit', path: 'ui/lib', commit, files }, null, 2) + '\n');
console.log(`lib/ is ${commit.slice(0, 7)}: ${FILES.join(', ')}`);
