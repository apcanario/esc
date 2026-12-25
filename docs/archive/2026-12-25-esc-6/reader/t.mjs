import http from 'node:http'; import { readFileSync, mkdtempSync } from 'node:fs'; import { extname, join } from 'node:path'; import { createRequire } from 'node:module'; import { createHash } from 'node:crypto';
export const { chromium } = createRequire(new URL('../../../../package.json', import.meta.url))('playwright-core');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const wait = ms => new Promise(r => setTimeout(r, ms));
// net: { list: ms, files: {rain:ms,..}, fail:[..], rate: bytes/s shared }
export function serve(dir, net) { const log = []; let next = Date.now();
  const s = http.createServer(async (q, r) => { const u = new URL(q.url, 'http://x'), f = u.pathname === '/' ? '/index.html' : u.pathname, n = f.match(/audio\/(\w+)\.mp3$/)?.[1]; log.push(q.url); let gone = false; r.on('close', () => { gone = true; });
    let b; try { b = readFileSync(dir + f); } catch { r.writeHead(404); return r.end(); }
    const etag = '"' + createHash('md5').update(b).digest('hex') + '"', h = { 'content-type': T[extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=600', etag, 'accept-ranges': 'bytes' };
    if (f.endsWith('files.json')) await wait(net.list ?? 0);
    if (n && net.fail?.includes(n)) { await wait(net.files?.[n] ?? 0); r.writeHead(net.code ?? 500); return r.end(); }
    if (q.headers['if-none-match'] === etag) { await wait(net.rtt ?? 0); r.writeHead(304, h); return r.end(); }
    const m = /bytes=(\d+)-/.exec(q.headers.range ?? ''); let st = 200, off = 0; if (m) { off = +m[1]; st = 206; h['content-range'] = `bytes ${off}-${b.length - 1}/${b.length}`; } b = b.subarray(off); h['content-length'] = b.length; r.writeHead(st, h);
    if (n && net.files) await wait(net.files[n] ?? 0);
    if (n && net.rate) { for (let i = 0; i < b.length && !gone; i += 16384) { const c = b.subarray(i, i + 16384); next = Math.max(next, Date.now()) + c.length / net.rate * 1000; await wait(next - Date.now()); if (!gone) r.write(c); } return r.end(); }
    r.end(b); });
  return new Promise(d => s.listen(0, '127.0.0.1', () => d({ url: `http://localhost:${s.address().port}/`, log, close: () => { s.closeAllConnections(); s.close(); } }))); }
export const HOOK = () => { const L = window.__L = [], now = () => performance.now(); window.__t0 = 0;
  const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer?.duration > 20) L.push([now(), 'file ' + this.buffer.duration.toFixed(1)]); else if (this.loop) L.push([now(), 'noise@' + (a[1] ?? 0)]); return st.apply(this, a); };
  const os = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { if (this.frequency.value < 9) L.push([now(), 'lfo ' + this.frequency.value.toFixed(2)]); return os.apply(this, a); };
  const tg = AudioParam.prototype.setTargetAtTime; AudioParam.prototype.setTargetAtTime = function (v, t, c) { if ([0.5, 0.6, 1.5, 2].some(s => Math.abs(c - s / 3) < 1e-6) && v > 0.05 && v < 1) L.push([now(), 'gain', +v.toFixed(3), +(c * 3).toFixed(1)]); return tg.call(this, v, t, c); };
  addEventListener('error', e => L.push([now(), 'ERR ' + e.message])); addEventListener('unhandledrejection', e => L.push([now(), 'REJ ' + e.reason]));
  document.addEventListener('DOMContentLoaded', () => new MutationObserver(() => { if (document.body.dataset.files !== undefined && !window.__f) { window.__f = now(); L.push([window.__f, 'loaded [' + document.body.dataset.files + ']']); } }).observe(document.body, { attributes: true })); };
export const ctxOpts = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
// steps: [[ms, 'play'|'pan'|layer]]; layers are toggled by the script's own click on the chip
export async function go(c, url, steps, end) { const p = await c.newPage(); await p.addInitScript(HOOK); await p.goto(url); await p.waitForFunction(() => document.querySelector('#amb button') && !document.body.classList.contains('boot')); await p.waitForTimeout(300);
  const t0 = await p.evaluate(() => performance.now()), w = Date.now();
  for (const [ms, a] of steps) { const d = ms - (Date.now() - w); if (d > 0) await p.waitForTimeout(d); if (a === 'play') await p.tap('#go'); else if (a === 'pan') await p.tap('#ding'); else await p.evaluate(n => document.querySelector(`#amb [data-amb="${n}"]`).click(), a); }
  const d = end - (Date.now() - w); if (d > 0) await p.waitForTimeout(d);
  const l = (await p.evaluate(() => window.__L)).map(([t, ...x]) => [Math.round(t - t0), ...x]); await p.close(); return l; }
export const src = l => l.filter(x => /^(file|noise|lfo|ERR|REJ)/.test(x[1])).map(x => x[1]);
