// The icon of the app (row ICON): one drawing, design/icon.svg, and every file that tools/make_icon.py makes from it, in its size.
import test from 'node:test'; import assert from 'node:assert/strict'; import { createHash } from 'node:crypto'; import { readFileSync, readdirSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url)), RES = 'android/app/src/main/res', STORE = 'fastlane/metadata/android/en-US/images';
const GROUND = '#1c1d1f', DENSITY = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 }; // px for each dp
const png = f => { const b = read(f); assert.equal(b.toString('latin1', 1, 4), 'PNG', f); assert.equal(b[24], 8, `${f}: 8 bits a channel`); return { size: [b.readUInt32BE(16), b.readUInt32BE(20)], alpha: b[25] === 6 }; };

test('the drawing is the one that Pedro chose', () => {
  assert.equal(createHash('sha256').update(read('design/icon.svg')).digest('hex'), 'f778a3a1256ec406e72532bbc264d59d8cccf1f573c1478a3326618c7fb0dc7f'); });
test('Android: each launcher picture is there in its size, and no other', () => {
  for (const [name, k] of Object.entries(DENSITY)) {
    const dp = { ic_launcher: 48, ic_launcher_round: 48, ic_launcher_foreground: 108, ic_launcher_monochrome: 108 };
    assert.deepEqual(readdirSync(new URL(`../${RES}/mipmap-${name}/`, import.meta.url)).sort(), Object.keys(dp).map(f => `${f}.png`).sort(), name);
    for (const [f, side] of Object.entries(dp)) assert.deepEqual(png(`${RES}/mipmap-${name}/${f}.png`), { size: [side * k, side * k], alpha: true }, `${name} ${f}`); } });
test('Android: the adaptive icon is the ground, the drawing and the one-colour layer', () => {
  for (const f of ['ic_launcher', 'ic_launcher_round']) {
    const xml = String(read(`${RES}/mipmap-anydpi-v26/${f}.xml`));
    assert.deepEqual([...xml.matchAll(/<(\w+) android:drawable="([^"]+)"/g)].map(m => [m[1], m[2]]),
      [['background', '@color/ic_launcher_background'], ['foreground', '@mipmap/ic_launcher_foreground'], ['monochrome', '@mipmap/ic_launcher_monochrome']], f); }
  assert.match(String(read(`${RES}/values/ic_launcher_background.xml`)), new RegExp(`<color name="ic_launcher_background">${GROUND}</color>`, 'i')); });
test('store: the icon and the feature graphic are as Play asks', () => {
  assert.deepEqual(png(`${STORE}/icon.png`), { size: [512, 512], alpha: true }); assert.ok(read(`${STORE}/icon.png`).length < 1024 * 1024); // 32 bit, under 1 MB
  assert.deepEqual(png(`${STORE}/featureGraphic.png`), { size: [1024, 500], alpha: false }); });
test('store: 2 to 8 screenshots of each kind, each side 320 to 3840, at most 2 to 1, no alpha', () => {
  for (const [kind, least, want] of [['phoneScreenshots', 4, [1080, 1920]], ['sevenInchScreenshots', 2, [1296, 2304]], ['tenInchScreenshots', 2, [1620, 2880]]]) {
    const files = readdirSync(new URL(`../${STORE}/${kind}/`, import.meta.url)); assert.ok(files.length >= least && files.length <= 8, `${kind}: ${files.length}`);
    for (const f of files) { const { size, alpha } = png(`${STORE}/${kind}/${f}`), [a, b] = [...size].sort((x, y) => x - y); assert.deepEqual(size, want, `${kind} ${f}`);
      assert.ok(a >= 320 && b <= 3840 && b <= 2 * a && !alpha, `${kind} ${f}: ${size}`); } } });
test('store: each caption has at most 4 words and stands word for word in the listing', () => {
  const shots = [...String(read('tools/make_store.py')).matchAll(/^ {4}\("\d\d-\w+", "([^"]+)"/gm)].map(m => m[1]), text = String(read('fastlane/metadata/android/en-US/full_description.txt')).toLowerCase();
  assert.equal(shots.length, 5); for (const c of shots) { assert.ok(c.split(' ').length <= 4, c); assert.ok(text.includes(c.toLowerCase()), c); } });
