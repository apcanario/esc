// The name under the icon after installing is "KS ESC" (row KS-NAME). The name inside the page stays "esc", and the app stays the same app.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';

const NAME = 'KS ESC', ID = 'com.apcanario.esc', read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const page = read('index.html'), strings = read('android/app/src/main/res/values/strings.xml'), android = read('android/app/src/main/AndroidManifest.xml');
const string = k => strings.match(new RegExp(`<string name="${k}">([^<]*)</string>`))?.[1];
const meta = n => [...page.matchAll(/<meta name="([^"]+)" content="([^"]*)">/g)].filter(m => m[1] === n).map(m => m[2]);

test('Android: the label of the app and of the icon in the launcher', () => {
  const labels = [...android.matchAll(/android:label="([^"]*)"/g)].map(m => m[1]);
  assert.deepEqual(labels, ['@string/app_name', '@string/title_activity_main']);
  for (const l of labels) assert.equal(string(l.slice('@string/'.length)), NAME, l);
  assert.equal(JSON.parse(read('capacitor.config.json')).appName, NAME); });
test('web: the page has no manifest, so a browser takes the installed name from these two tags', () => {
  assert.doesNotMatch(page, /rel="?manifest/); // with one, its name and short_name are the installed name: test those here then
  for (const n of ['application-name', 'apple-mobile-web-app-title']) assert.deepEqual(meta(n), [NAME], n); });
test('store: the title is the name, and Play takes 30 characters', () => {
  const title = read('fastlane/metadata/android/en-US/title.txt').trim();
  assert.equal(title, NAME); assert.ok(title.length <= 30); });
test('the same app as before: package name, and the name inside the page', () => {
  assert.equal(string('package_name'), ID); assert.equal(string('custom_url_scheme'), ID);
  assert.equal(JSON.parse(read('capacitor.config.json')).appId, ID);
  assert.match(read('android/app/build.gradle'), /applicationId "com\.apcanario\.esc"/);
  assert.match(page, /<title>esc<\/title>/); assert.match(page, /<span class="wm">esc<\/span>/); });
