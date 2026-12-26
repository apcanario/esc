// The end of the settings on a phone, at 2x, now: node docs/archive/2026-12-26-pl-8/shots.mjs
import { browser, SCREENS, serve } from '../../../test/front/app.mjs';
const b = await browser(), s = await serve();
await Promise.all(['p360', 'p390'].map(async k => { const c = await b.newContext({ ...SCREENS[k], deviceScaleFactor: 2 }), p = await c.newPage(); await p.goto(s.url); await p.tap('#menu'); await p.waitForTimeout(800);
  await p.locator('#privacy').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await p.screenshot({ path: new URL(`settings-${k}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 85 }); }));
await b.close(); s.close();
