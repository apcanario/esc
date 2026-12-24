// The loose type check: TypeScript reads the plain modules of the app and finds a wrong name, a wrong argument, a wrong use of the browser.
import test from 'node:test'; import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), tsc = `${root}node_modules/typescript/bin/tsc`;
// The deploy of the site installs no package (pages.yml). It takes only main, and the check `gate` ran this on the way there. Everywhere else a missing package is red.
const deploy = process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_WORKFLOW === 'Deploy to GitHub Pages' && process.env.GITHUB_REF === 'refs/heads/main';
const skip = deploy && !existsSync(tsc) ? 'the deploy has no packages; the check gate ran it before the merge' : false;
const types = project => { assert.ok(existsSync(tsc), 'TypeScript is not here: run npm ci');
  const got = spawnSync(process.execPath, [tsc, '--pretty', 'false', '-p', project], { cwd: root, encoding: 'utf8' }); return { ok: got.status === 0, said: (got.stdout + got.stderr).trim() }; };

test('the app has no type error', { skip }, () => { const got = types('tsconfig.check.json'); assert.ok(got.ok, got.said); });
test('the check finds a wrong name, a wrong argument and a wrong use of the browser', { skip }, () => {
  const { said } = types('test/types-bad/tsconfig.json'); for (const line of [4, 5, 6]) assert.match(said, new RegExp(`bad\\.js\\(${line},`)); assert.equal(said.split('\n').length, 3, said); });
