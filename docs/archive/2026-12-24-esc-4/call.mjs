// real audio, real time: the system takes the audio while the music plays (ctx.suspend() from outside); then taps on play
import { chromium } from 'playwright-core';
import { serve } from '../../../test/front/app.mjs';
const b = await chromium.launch();
for (const [name, from] of [['old', 'git:e259f78'], ['new', undefined]]) {
  const s = await serve(from), c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await c.newPage();
  await p.addInitScript(() => { const Real = AudioContext; window.AudioContext = class extends Real { constructor(...a) { super(...a); window.ctx = this; } }; });
  await p.goto(s.url); const say = async t => { await p.waitForTimeout(600); console.log(`${name}: ${t}: audio ${await p.evaluate(() => ctx.state)}, music ${await p.evaluate(() => (document.body.classList.contains('playing') ? 'on' : 'off'))}, the button is "${await p.evaluate(() => document.querySelector('#go').ariaLabel)}"`); };
  await p.tap('#go'); await say('play'); await p.evaluate(() => ctx.suspend()); await say('the call'); await p.tap('#go'); await say('first tap'); await p.tap('#go'); await say('second tap');
  await c.close(); s.close();
}
await b.close();
