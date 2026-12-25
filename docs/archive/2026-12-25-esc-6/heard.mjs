// Row ESC-6: which sound sources start, a recording or the synthesised stand-in: node heard.mjs <dist>
import { serve } from './measure.mjs';
import { createRequire } from 'node:module'; const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const b = await chromium.launch(), s = await serve(process.argv[2]);
for (const [name, first] of [['play at once', null], ['a note on the pan, 4 s, play', '#ding']]) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, ignoreHTTPSErrors: true }), p = await c.newPage();
  await p.addInitScript(() => { window.__r = []; const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer.duration > 6.5 || this.loop) window.__r.push(`${this.loop ? 'stand-in' : 'RECORDING'} ${this.buffer.duration.toFixed(1)} s, ${this.buffer.sampleRate} Hz x${this.buffer.numberOfChannels}`); return st.apply(this, a); }; });
  await p.goto(s.url); await p.waitForTimeout(500); if (first) { await p.tap(first); await p.waitForTimeout(4000); } await p.tap('#go'); await p.waitForFunction(() => document.body.dataset.files !== undefined); await p.waitForTimeout(500);
  console.log(`${name}: loaded [${await p.evaluate(() => document.body.dataset.files)}]; started:`, await p.evaluate(() => window.__r.splice(0)));
  await p.tap('#menu'); await p.waitForTimeout(500); await p.tap('#amb button:nth-child(1)'); await p.waitForTimeout(300); await p.tap('#amb button:nth-child(1)'); await p.waitForTimeout(300); console.log('  rain off and on:', await p.evaluate(() => window.__r.splice(0)));
  await p.tap('#amb button:nth-child(3)'); await p.waitForTimeout(300); console.log('  birds on:', await p.evaluate(() => window.__r.splice(0))); await c.close(); }
await b.close(); s.close();
