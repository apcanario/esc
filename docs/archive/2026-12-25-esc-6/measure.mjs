// Row ESC-6: how long the first load and the first press of play take, and what they carry. The folder is served as GitHub Pages serves it (HTTP/2, gzip),
// to a phone of 390 x 844 on slow 4G (1.6 Mbit/s down, 150 ms) with a processor four times slower. Needs `npm ci` and openssl.
//   node measure.mjs <dist of before> <dist of after> [rounds]        the median of the rounds, the two folders in turn
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { createSecureServer } from 'node:http2';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
const { chromium } = createRequire(new URL('../../../package.json', import.meta.url))('playwright-core');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const keys = mkdtempSync(join(tmpdir(), 'esc-')); execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=localhost', '-keyout', join(keys, 'k'), '-out', join(keys, 'c')], { stdio: 'ignore' });
export function serve(dir) { const root = resolve(dir), kept = new Map();
  const server = createSecureServer({ key: readFileSync(join(keys, 'k')), cert: readFileSync(join(keys, 'c')), allowHTTP1: true }, (req, res) => {
    const file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'https://x').pathname).replace(/\/$/, '/index.html')), type = TYPES[extname(file)];
    try { if (!file.startsWith(root + sep)) throw 0; if (!kept.has(file)) { const b = readFileSync(file); kept.set(file, /html|javascript|css|json/.test(type) ? [gzipSync(b), 'gzip'] : [b]); }
      const [body, gz] = kept.get(file); res.writeHead(200, { 'content-type': type ?? 'application/octet-stream', 'cache-control': 'max-age=600', 'content-length': body.length, ...gz && { 'content-encoding': gz } }); res.end(body); }
    catch { res.writeHead(404); res.end(); } });
  return new Promise(done => server.listen(0, '127.0.0.1', () => done({ url: `https://localhost:${server.address().port}/`, close: () => server.close() }))); }
export const median = l => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];
const SLOW = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 };

export async function one(b, url, { net = SLOW, cpu = 4 } = {}) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true }), p = await c.newPage(), cdp = await c.newCDPSession(p), out = {};
  let n = 0, bytes = 0; await cdp.send('Network.enable'); cdp.on('Network.requestWillBeSent', () => n++); cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
  await cdp.send('Network.emulateNetworkConditions', net); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await p.addInitScript(() => { const T = window.__t = { long: 0 }; new PerformanceObserver(l => { for (const e of l.getEntries()) if (T.play && e.startTime + e.duration > T.play) T.long = Math.max(T.long, e.duration); }).observe({ type: 'longtask' });
    new MutationObserver(() => { const b = document.body; if (b && !T.ready && document.querySelector('#moods button') && !b.classList.contains('boot')) T.ready = performance.now(); if (b?.dataset.files !== undefined) T.files ??= performance.now(); }).observe(document, { subtree: true, childList: true, attributes: true });
    const start = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer?.duration > 20) T.recording ??= performance.now(); return start.apply(this, a); };
    const osc = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { T.note ??= performance.now(); return osc.apply(this, a); }; });
  await p.goto(url, { waitUntil: 'load' }); await p.waitForFunction(() => window.__t.ready); await p.evaluate(() => document.fonts.ready); await p.waitForLoadState('networkidle');
  Object.assign(out, await p.evaluate(() => ({ 'first paint ms': performance.getEntriesByName('first-contentful-paint')[0]?.startTime, 'ready for a tap ms': window.__t.ready, 'last font there ms': Math.max(...performance.getEntriesByType('resource').filter(r => /woff2/.test(r.name)).map(r => r.responseEnd)) })), { requests: n, 'KB': bytes / 1024 });
  n = 0; bytes = 0; await p.evaluate(() => addEventListener('pointerdown', () => { window.__t.play = performance.now(); }, { capture: true, once: true })); await p.tap('#go');
  await p.waitForFunction(() => window.__t.files, undefined, { timeout: 120000 }); await p.waitForTimeout(300);
  Object.assign(out, await p.evaluate(() => { const T = window.__t; return { 'play: first note asked ms': T.note - T.play, 'play: longest block ms': T.long, 'play: a recording sounds ms': T.recording - T.play, 'play: all recordings ready ms': T.files - T.play }; }), { 'play: MB': bytes / 1048576 });
  await c.close(); return out;
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [before, after, rounds = 5] = process.argv.slice(2), b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] }), s = await Promise.all([before, after ?? before].map(serve)), got = [[], []];
  for (let i = 0; i < +rounds; i++) for (const k of after ? [0, 1] : [0]) got[k].push(await one(b, s[k].url));
  for (const k of Object.keys(got[0][0])) console.log(k.padEnd(32), ...got.filter(g => g.length).map(g => String(+median(g.map(x => x[k])).toFixed(1)).padStart(9)));
  await b.close(); s.forEach(x => x.close());
}
