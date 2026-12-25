// The fade from the drawn rain and waves to their recordings, measured: node fade.mjs
// The app's own engine/ambient.js in an offline audio context, 48 kHz. The recordings come at 8 s; the fade runs from 8.05 to 18.05 s. Noise is seeded.
// expected: the levels of the drawn sound alone and of the recording alone, added with the weights of the fade. "off by" is the measured level less that.
import { createRequire } from 'node:module';
import { serve } from '../../../test/front/app.mjs';
const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const s = await serve(), b = await chromium.launch();
const render = async (on, how) => { const p = await b.newPage(); await p.goto(s.url); const got = await p.evaluate(async ([on, how]) => {
  const { Ambient } = await import(new URL('engine/ambient.js', location.href).href), SR = 48000, S = how.sec ?? 30, c = new OfflineAudioContext(2, SR * S, SR);
  let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const a = new Ambient(c, c.destination); a.level(70, 0); if (how.real) await a.load(on);
  a.set(on, 0.03); for (let t = 0; t < S; t += 10) a.breathe(t, 'settle');
  const at = (t, f) => c.suspend(t).then(async () => { await f(); c.resume(); });
  if (how.load) at(8, () => a.load(on)); for (const [t, list, sec] of how.sets ?? []) at(t, () => a.set(list, sec));
  const r = await c.startRendering(), x = [r.getChannelData(0), r.getChannelData(1)];
  // K-weighting is not used: the level is the power of both channels in dB; the colour is the share of the power over 1 kHz, by one-pole filters
  const lev = [], col = [], step = [], k = Math.exp(-2 * Math.PI * 1000 / SR);
  for (let q = 0; q < S; q++) { let sum = 0, hi = 0, st = 0; for (const d of x) { let lp = 0; for (let i = q * SR; i < (q + 1) * SR; i++) { lp = d[i] + (lp - d[i]) * k; const h = d[i] - lp; sum += d[i] ** 2; hi += h ** 2; if (i > 1) st = Math.max(st, Math.abs(d[i] - 2 * d[i - 1] + d[i - 2])); } } lev.push(sum / SR / 2); col.push(hi / sum); step.push(st); }
  return { lev, col, step, live: a.swell.length }; }, [on, how]); await p.close(); return got; };
const db = p => 10 * Math.log10(p), f1 = v => v.toFixed(1).padStart(6), W = q => { const m = Math.max(0, Math.min(1, (q + 0.5 - 8.05) / 10)); return Math.sin(m * Math.PI / 2) ** 2; };
for (const on of [['rain'], ['waves'], ['waves', 'rain']]) {
  const [d, f, m] = await Promise.all([render(on, {}), render(on, { real: true }), render(on, { load: true })]);
  // the recording of the fade begins at 8.05 s, so it is compared 8 s later
  const F = q => (q < 8 ? 0 : f.lev[q - 8]), want = m.lev.map((_, q) => d.lev[q] * (1 - W(q)) + F(q) * W(q)), off = m.lev.map((v, q) => db(v) - db(want[q])), move = l => Math.max(...l.slice(3).map((v, i, a) => (i ? Math.abs(db(v) - db(a[i - 1])) : 0)));
  console.log(`\n== ${on.join(' + ')}\nsecond    ${m.lev.slice(5, 22).map((_, i) => String(i + 5).padStart(6)).join('')}`);
  console.log(`level dB  ${m.lev.slice(5, 22).map(v => f1(db(v))).join('')}\noff by    ${off.slice(5, 22).map(f1).join('')}\n>1 kHz %  ${m.col.slice(5, 22).map(v => f1(100 * v)).join('')}`);
  console.log(`largest change from second to second: drawn alone ${move(d.lev).toFixed(1)} dB, recording alone ${move(f.lev).toFixed(1)} dB, with the fade ${move(m.lev.slice(4, 22)).toFixed(1)} dB`);
  console.log(`largest bend of the wave (a click is a bend): drawn ${Math.max(...d.step).toFixed(4)}, recording ${Math.max(...f.step).toFixed(4)}, with the fade ${Math.max(...m.step).toFixed(4)}`);
  console.log(`from 19 s on it is the recording alone: ${Math.max(...m.lev.slice(19, 27).map((v, i) => Math.abs(db(v) - db(f.lev[i + 11])))).toFixed(3)} dB apart, swells left ${m.live}`);
}
console.log('\n== a change in the middle of the fade, waves + rain; the same change on the recordings alone and on the drawn ones alone beside it');
for (const [name, sets] of Object.entries({ 'a mood (the same sounds are set again, 3 s)': [[12, ['waves', 'rain'], 3]], 'rain off at 11 s, on at 14 s': [[11, ['waves'], 1.5], [14, ['waves', 'rain'], 1.5]], 'pause at 12 s, play at 15 s': [[12, [], 0.6], [15, ['waves', 'rain'], 2]] })) {
  const on = ['waves', 'rain'], [m, d, f] = await Promise.all([render(on, { load: true, sets }), render(on, { sets }), render(on, { real: true, sets: sets.map(([t, ...x]) => [t - 8, ...x]) })]);
  const off = m.lev.map((v, q) => db(v) - db(d.lev[q] * (1 - W(q)) + (q < 8 ? 0 : f.lev[q - 8]) * W(q)));
  console.log(`${name}\n  level dB ${m.lev.slice(8, 21).map(v => f1(db(v))).join('')}\n  off by   ${off.slice(8, 21).map(f1).join('')}\n  largest bend ${Math.max(...m.step).toFixed(4)}`); }
const seam = await render(['rain'], { real: true, sec: 50 }); console.log(`\n== the seam of the loop of rain, at 41 s\n  level dB, 36 to 47 s ${seam.lev.slice(36, 48).map(v => f1(db(v))).join('')}\n  largest bend at 40 to 43 s ${Math.max(...seam.step.slice(40, 43)).toFixed(4)}, elsewhere ${Math.max(...seam.step.slice(1, 39)).toFixed(4)}`);
await b.close(); s.close();
