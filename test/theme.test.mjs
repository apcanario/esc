import test from 'node:test'; import assert from 'node:assert/strict';
import { PALETTES, ORDER, colours } from '../engine/theme.js';
import { MOODS } from '../engine/moods.js';
import { CHOICES } from '../engine/store.js';

const hex = /^#[0-9a-f]{6}$/;
// relative luminance (WCAG): 0 is black, 1 is white
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
test('six palettes of SPEC §6, in order, three colours each', () => {
  assert.deepEqual(ORDER.map(k => PALETTES[k].name), ['Lagoon', 'Deep sea', 'Forest', 'Dusk', 'Sand', 'Night']);
  assert.deepEqual(Object.keys(PALETTES).sort(), [...ORDER].sort());
  for (const k of ORDER) { assert.equal(PALETTES[k].c.length, 3, k); for (const c of PALETTES[k].c) assert.match(c, hex, k);
    assert.ok(PALETTES[k].dim >= 0 && PALETTES[k].dim <= 1, k); } });
test('Night is near black: every colour darker than any other palette\'s', () => {
  const night = Math.max(...PALETTES.night.c.map(lum));
  assert.ok(night < 0.05, String(night));
  for (const k of ORDER) if (k !== 'night') for (const c of PALETTES[k].c) assert.ok(lum(c) > 3 * night, k + ' ' + c); });
test('the Colour setting offers follow mood and every palette', () => assert.deepEqual(CHOICES.colour, ['mood', ...ORDER]));
test('follow mood: each mood\'s own three; Sleep uses Night', () => {
  for (const [k, m] of Object.entries(MOODS)) {
    const got = colours('mood', k);
    if (k === 'sleep') assert.deepEqual(got, { c: PALETTES.night.c, dim: PALETTES.night.dim });
    else assert.deepEqual(got, { c: m.bg, dim: 0 });
  } });
test('one palette: the same three for every mood', () => {
  for (const p of ORDER) for (const k of Object.keys(MOODS)) assert.deepEqual(colours(p, k), { c: PALETTES[p].c, dim: PALETTES[p].dim }); });
test('unknown setting or mood falls back; the result is a copy', () => {
  assert.deepEqual(colours('pink', 'calm').c, MOODS.calm.bg);
  assert.deepEqual(colours('mood', 'nope').c, PALETTES.lagoon.c);
  const a = colours('dusk', 'calm'); a.c[0] = '#000000'; assert.equal(PALETTES.dusk.c[0], '#5a4fa6'); });
