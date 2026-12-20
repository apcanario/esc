import test from 'node:test'; import assert from 'node:assert/strict';
import { PALETTES, ORDER, WAYS, colours, slots } from '../engine/theme.js';
import { MOODS } from '../engine/moods.js';
import { CHOICES } from '../engine/store.js';

const hex = /^#[0-9a-f]{6}$/;
// relative luminance (WCAG): 0 is black, 1 is white
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
test('nine palettes, in the swatch order; three or four colours and two base colours each', () => {
  assert.deepEqual(ORDER.map(k => PALETTES[k].name), ['Lagoon', 'Sunset', 'Reef', 'Aurora', 'Dusk', 'Deep sea', 'Forest', 'Sand', 'Night']);
  assert.deepEqual(Object.keys(PALETTES).sort(), [...ORDER].sort());
  for (const k of ORDER) {
    const p = PALETTES[k]; assert.ok(p.c.length === 3 || p.c.length === 4, k); assert.equal(p.b.length, 2, k);
    for (const c of [...p.c, ...p.b]) assert.match(c, hex, k);
    for (const c of p.b) assert.ok(lum(c) < Math.min(...p.c.map(lum)) + 0.02, k + ' base darker than its colours ' + c);
  } });
test('SPEC §11.5: Sunset, Reef and Aurora, with their own bases', () => {
  assert.deepEqual(PALETTES.sunset, { name: 'Sunset', c: ['#6a2c91', '#e8457a', '#ff9a4a', '#ffd27a'], b: ['#2a1040', '#5a1f2e'] });
  assert.deepEqual(PALETTES.reef, { name: 'Reef', c: ['#2f6fe0', '#27c4c9', '#f07fb0', '#ff9e80'], b: ['#12285e', '#17506a'] });
  assert.deepEqual(PALETTES.aurora, { name: 'Aurora', c: ['#1f9c8f', '#5ad17a', '#8a5fd6'], b: ['#0a2433', '#1a1f4a'] }); });
test('Night is near black: every colour darker than any other palette\'s', () => {
  const night = Math.max(...PALETTES.night.c.map(lum));
  assert.ok(night < 0.05, String(night));
  for (const k of ORDER) if (k !== 'night') for (const c of PALETTES[k].c) assert.ok(lum(c) > 3 * night, k + ' ' + c); });
test('the Colour setting offers follow mood and every palette', () => assert.deepEqual(CHOICES.colour, ['mood', ...ORDER]));
test('follow mood: Calm Lagoon, Relax Reef, Happy Sunset, Energy Dusk, Mystic Aurora, Sleep Night', () => {
  const want = { calm: 'lagoon', relax: 'reef', happy: 'sunset', energy: 'dusk', mystic: 'aurora', sleep: 'night' };
  assert.deepEqual(Object.fromEntries(Object.entries(MOODS).map(([k, m]) => [k, m.palette])), want);
  for (const [k, p] of Object.entries(want)) assert.deepEqual(colours('mood', k), { c: PALETTES[p].c, b: PALETTES[p].b }); });
test('one palette: the same colours for every mood', () => {
  for (const p of ORDER) for (const k of Object.keys(MOODS)) assert.deepEqual(colours(p, k), { c: PALETTES[p].c, b: PALETTES[p].b }); });
test('unknown setting or mood falls back; the result is a copy', () => {
  assert.deepEqual(colours('pink', 'relax').c, PALETTES.reef.c);
  assert.deepEqual(colours('mood', 'nope').c, PALETTES.lagoon.c);
  const a = colours('dusk', 'calm'); a.c[0] = '#000000'; a.b[0] = '#000000';
  assert.equal(PALETTES.dusk.c[0], '#5a4fa6'); assert.equal(PALETTES.dusk.b[0], '#1c1a40'); });
test('page slots: four, c[i % c.length], never a fixed 3', () => {
  assert.equal(WAYS, 4);
  assert.deepEqual(slots(PALETTES.reef.c), PALETTES.reef.c);
  assert.deepEqual(slots(PALETTES.lagoon.c), [...PALETTES.lagoon.c, PALETTES.lagoon.c[0]]); });
