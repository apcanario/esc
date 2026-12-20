#!/usr/bin/env python3
"""Row V2 check, headless Chrome at 390 x 844 (x3): Light (Happy) and Dunes (Energy) in Listen and See with the sound on,
frame rate and script time per frame, the scene chips in the sheet, Light and Dunes made to fail, no blur or shadow.
Run from the repo root: python3 docs/archive/2026-12-20-v2-light-dunes/check.py"""
import functools, http.server, json, os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.dirname(os.path.abspath(__file__))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
import threading; threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
INIT = '''
window.__vib = []; navigator.vibrate = p => { window.__vib.push(p); return true; };
window.__m = { frames: 0, cb: [], bad: [] };
const raf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = f => raf(t => { const s = performance.now(), n = window.__m.frames; try { f(t); } finally { window.__m.cb.push([t, performance.now() - s, window.__m.frames > n]); } });
const P = CanvasRenderingContext2D.prototype, clr = P.clearRect;
P.clearRect = function (...a) { window.__m.frames++; return clr.apply(this, a); };
for (const k of ['filter', 'shadowBlur', 'shadowColor', 'shadowOffsetX', 'shadowOffsetY']) {
  const d = Object.getOwnPropertyDescriptor(P, k);
  Object.defineProperty(P, k, { get() { return d.get.call(this); }, set(v) { window.__m.bad.push(k); d.set.call(this, v); } });
}
'''
MEASURE = '''async sec => {
  const m = window.__m, f0 = m.frames; m.cb = [];
  await new Promise(r => setTimeout(r, sec * 1000));
  const fr = m.frames - f0, byFrame = new Map(), drew = new Set();
  for (const [t, ms, d] of m.cb) { byFrame.set(t, (byFrame.get(t) || 0) + ms); if (d) drew.add(t); }
  const ms = [...byFrame].filter(([t]) => drew.has(t)).map(([, v]) => v).sort((a, b) => a - b), q = p => ms[Math.min(ms.length - 1, Math.floor(p * ms.length))];
  return { fps: +(fr / sec).toFixed(1), scriptMsMean: +(ms.reduce((a, b) => a + b, 0) / ms.length).toFixed(3), scriptMsP95: +q(0.95).toFixed(3), scriptMsMax: +ms[ms.length - 1].toFixed(3) };
}'''
def out(*a): print(*a, flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    errors = []; pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.add_init_script(INIT); pg.goto(url); pg.wait_for_timeout(700)
    pg.click('#go'); pg.wait_for_timeout(1500)
    for mood, name in [('happy', 'light'), ('energy', 'dunes')]:
        pg.click(f'#moods [data-mood={mood}]'); pg.wait_for_timeout(3500)
        out(f'{name} ({mood}), Listen, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
        pg.screenshot(path=f'{OUT}/screen-listen-{name}.jpg', type='jpeg', quality=85)
        pg.click('#eye'); pg.wait_for_timeout(500)
        out(f'{name} ({mood}), See, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
        pg.screenshot(path=f'{OUT}/screen-see-{name}.jpg', type='jpeg', quality=85)
        pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(400)
    # Night palette with Dunes: does the scene still show on near black
    pg.evaluate('localStorage.esc = JSON.stringify({...JSON.parse(localStorage.esc || "{}"), colour: "night"})')
    pg.reload(); pg.wait_for_timeout(700); pg.click('#go'); pg.click('#moods [data-mood=energy]'); pg.wait_for_timeout(3000)
    pg.click('#eye'); pg.wait_for_timeout(500); pg.screenshot(path=f'{OUT}/screen-see-dunes-night.jpg', type='jpeg', quality=85)
    pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(400)
    pg.click('#menu'); pg.wait_for_timeout(450)
    out('scene chips', pg.evaluate('[...document.querySelectorAll("#sScene button")].map(x => x.textContent + (x.classList.contains("on") ? "*" : "") + " " + Math.round(x.getBoundingClientRect().width) + "px")'))
    pg.evaluate('document.querySelector("#sScene").scrollIntoView()'); pg.wait_for_timeout(300)
    pg.screenshot(path=f'{OUT}/screen-sheet.jpg', type='jpeg', quality=85)
    pg.evaluate('window.__vib.splice(0)'); pg.click('#sScene [data-v=light]')
    out('chose Light: vibrate', pg.evaluate('window.__vib.splice(0)'), 'stored', pg.evaluate('JSON.parse(localStorage.esc || "{}").scene'))
    pg.click('#done'); pg.wait_for_timeout(400)
    # Light fixed while the mood is Energy; then Light made to fail (arc throws: only Light's sun uses it)
    pg.evaluate('() => { CanvasRenderingContext2D.prototype.arc = () => { throw new Error("test: scene fails"); }; }')
    f0 = pg.evaluate('window.__m.frames'); pg.wait_for_timeout(2000)
    out('Light made to fail: frames drawn in 2 s', pg.evaluate('window.__m.frames') - f0, '| playing', pg.evaluate('document.body.classList.contains("playing")'), '| page errors:', errors)
    pg.evaluate('localStorage.esc = JSON.stringify({...JSON.parse(localStorage.esc || "{}"), scene: "dunes"})')
    pg.reload(); pg.wait_for_timeout(700); pg.click('#go'); pg.wait_for_timeout(500)
    pg.evaluate('() => { Object.defineProperty(CanvasRenderingContext2D.prototype, "lineCap", { set() { throw new Error("test: scene fails"); } }); }')
    f0 = pg.evaluate('window.__m.frames'); pg.wait_for_timeout(2000)
    out('Dunes made to fail: frames drawn in 2 s', pg.evaluate('window.__m.frames') - f0, '| playing', pg.evaluate('document.body.classList.contains("playing")'), '| page errors:', errors)
    out('blur, filter or shadow set on any canvas:', pg.evaluate('window.__m.bad'))
    out('script errors:', errors)
    b.close()
