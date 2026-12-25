// The page itself in Chromium with real audio on real time: node page.mjs [folder or git:<commit>]
// The server holds each recording back for some seconds, or refuses it. Written down: the files asked for, the sources that start and stop, the level at the speaker each 100 ms.
import { createRequire } from 'node:module';
import { serve } from '../../../test/front/app.mjs';
const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');
const SPY = () => { window.__lvl = []; window.__src = []; const say = (n, what) => { if (n.buffer?.duration > 5.9) window.__src.push(`${(performance.now() / 1000 - window.__t0).toFixed(1)} ${what} ${n.buffer.duration > 7 ? 'RECORDING' : 'drawn'}`); };
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.loop) { say(this, 'starts'); this.addEventListener('ended', () => say(this, 'ends')); } return st.apply(this, a); };
  const co = AudioNode.prototype.connect; AudioNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode) { const c = d.context, an = c.createAnalyser(); an.fftSize = 8192; co.call(this, an); const b = new Float32Array(8192); setInterval(() => { an.getFloatTimeDomainData(b); let s = 0; for (const x of b) s += x * x; window.__lvl.push(c.state === 'running' ? 10 * Math.log10(s / 8192 + 1e-12) : NaN); }, 100); } return co.call(this, d, ...a); }; };
const s = await serve(process.argv[2]), b = await chromium.launch(), wait = ms => new Promise(r => setTimeout(r, ms)), out = [];
const CASES = {
  'play first, the files after 3 s': { hold: 3000, go: async p => { await p.tap('#go'); await wait(17000); } },
  'no net for the files': { off: true, go: async p => { await p.tap('#go'); await wait(6000); } },
  'no net, then the settings open with a net': { off: true, go: async (p, net) => { await p.tap('#go'); await wait(3000); net.off = false; await p.tap('#menu'); await wait(14000); } },
  'a mood, See and back in the middle': { hold: 1000, go: async p => { await p.tap('#go'); await wait(4000); await p.tap('#moods button:nth-child(4)'); await wait(1000); await p.tap('#eye'); await wait(2000); await p.touchscreen.tap(5, 300); await wait(8000); } },
  'pause in the middle for 4 s, then play': { hold: 1000, go: async p => { await p.tap('#go'); await wait(5000); await p.tap('#go'); await wait(4000); await p.tap('#go'); await wait(10000); } },
  'rain off and on in the middle': { hold: 3000, go: async p => { await p.tap('#go'); await wait(500); await p.tap('#menu'); await wait(5000); await p.tap('#amb button:nth-child(1)'); await wait(1500); await p.tap('#amb button:nth-child(1)'); await wait(9000); } },
  'the settings open before play, birds chosen': { go: async p => { await p.tap('#menu'); await wait(500); await p.tap('#amb button:nth-child(3)'); await p.tap('#done'); await wait(500); await p.tap('#go'); await wait(12000); } },
  'river chosen right after the settings open': { hold: 1000, go: async p => { await p.tap('#go'); await wait(2500); await p.tap('#menu'); await wait(400); await p.tap('#amb button:nth-child(4)'); await wait(13000); } },
};
await Promise.all(Object.entries(CASES).map(async ([name, { hold = 0, off = false, go }]) => { const net = { off }, asked = [], c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), p = await c.newPage(), bad = [];
  p.on('pageerror', e => bad.push(e.message)); await p.addInitScript(SPY); await p.route('**/audio/*.mp3', async r => { asked.push(/(\w+)\.mp3/.exec(r.request().url())[1]); if (net.off) return r.abort(); await wait(hold); await r.continue().catch(() => {}); });
  await p.goto(s.url); await wait(500); await p.evaluate(() => { window.__t0 = performance.now() / 1000; }); await go(p, net); const r = await p.evaluate(() => [window.__lvl, window.__src, document.body.dataset.files]);
  const sec = []; for (let i = 0; i + 10 <= r[0].length; i += 10) sec.push(r[0].slice(i, i + 10).reduce((m, v) => m + v, 0) / 10);
  out.push(`== ${name}\n  asked: ${asked.join(' ')}; there: ${r[2]}; script errors: ${bad.length}\n  ${r[1].join(', ')}\n  level dB each second (with the notes): ${sec.map(v => v.toFixed(0)).join(' ')}`); await c.close(); }));
console.log(out.sort().join('\n')); await b.close(); s.close();
