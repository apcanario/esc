#!/usr/bin/env python3
"""Row V1 check, headless Chrome at 390 x 844 (x3): canvas size, frame rate and script time per frame with the sound on
(Tide and Ripples, in Listen and in See), See and its auto-hide, the Visuals settings, the "+ See" start routine, a
failing scene, no blur or shadow on the canvas. navigator.vibrate is logged. Run from the repo root:
python3 docs/archive/2026-12-20-v1-visual/check.py"""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.dirname(os.path.abspath(__file__))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

# Every requestAnimationFrame callback is timed (script time of the frame); clearRect on the scene canvas counts drawn
# frames; any blur, filter or shadow set on a 2D context is logged.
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
  // script time of each drawn frame: all rAF callbacks of a display frame in which the scene canvas was drawn
  const ms = [...byFrame].filter(([t]) => drew.has(t)).map(([, v]) => v).sort((a, b) => a - b), q = p => ms[Math.min(ms.length - 1, Math.floor(p * ms.length))];
  return { fps: +(fr / sec).toFixed(1), timedPerSec: +(ms.length / sec).toFixed(1), scriptMsMean: +(ms.reduce((a, b) => a + b, 0) / ms.length).toFixed(3),
    scriptMsP95: +q(0.95).toFixed(3), scriptMsMax: +ms[ms.length - 1].toFixed(3) };
}'''

def out(*a): print(*a, flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    errors = []; pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.add_init_script(INIT); pg.goto(url); pg.wait_for_timeout(700)
    cv = pg.evaluate('[document.querySelector("#scene").width, document.querySelector("#scene").height]')
    out('canvas pixels', cv, '(screen 1170 x 2532, half = 585 x 1266)')
    out('bokeh CSS layer gone:', pg.evaluate('!document.querySelector("#bokeh")'))
    vib = lambda: pg.evaluate('window.__vib.splice(0)')
    st = lambda: pg.evaluate('({cls: document.body.className, mode: document.body.dataset.mode, header: getComputedStyle(document.querySelector("header")).opacity, guide: getComputedStyle(document.querySelector("#guide")).opacity})')
    pg.click('#go'); pg.wait_for_timeout(2500); vib()
    out('Tide, Listen, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
    pg.screenshot(path=f'{OUT}/screen-listen-tide.jpg', type='jpeg', quality=85)
    pg.click('#eye'); pg.wait_for_timeout(450)
    out('eye: See on', st(), 'vibrate', vib())
    out('Tide, See, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
    pg.screenshot(path=f'{OUT}/screen-see-tide.jpg', type='jpeg', quality=85)
    pg.mouse.click(195, 500); pg.wait_for_timeout(450)
    out('tap: controls back', st(), 'vibrate', vib())
    pg.wait_for_timeout(5200); out('5.6 s later (auto-hide):', st())
    pg.mouse.click(195, 500); pg.wait_for_timeout(450); pg.mouse.click(195, 160); pg.wait_for_timeout(450)
    out('tap again, then a tap on the title (no control): hidden again', st())
    pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(450)
    out('eye: See off', st(), 'vibrate', vib())
    # Visuals settings
    pg.click('#menu'); pg.wait_for_timeout(450)
    out('sheet height', pg.evaluate('Math.round(document.querySelector("#sheet").getBoundingClientRect().height)'),
        'scrolls:', pg.evaluate('document.querySelector("#sheet").scrollHeight > document.querySelector("#sheet").clientHeight'))
    out('scene chips', pg.evaluate('[...document.querySelectorAll("#sScene button")].map(x => x.textContent + (x.classList.contains("on") ? "*" : ""))'),
        'motion chips', pg.evaluate('[...document.querySelectorAll("#sMotion button")].map(x => x.textContent + (x.classList.contains("on") ? "*" : ""))'),
        'See start chip disabled:', pg.evaluate('document.querySelector("#sStart [data-v=see]").disabled'))
    pg.screenshot(path=f'{OUT}/screen-sheet.jpg', type='jpeg', quality=85)
    vib(); pg.click('#sScene [data-v=ripples]'); pg.click('#sMotion [data-v=low]'); pg.click('#sMotion [data-t=autohide]'); pg.click('#sMotion [data-t=autohide]')
    out('chosen Ripples, Low, auto-hide off and on: vibrate', vib(), 'stored', pg.evaluate('(({scene, motion, autohide}) => ({scene, motion, autohide}))(JSON.parse(localStorage.esc))'))
    out('sheet content height', pg.evaluate('document.querySelector("#sheet").scrollHeight'))
    pg.click('#sMotion [data-v=normal]'); pg.click('#done'); pg.wait_for_timeout(400)
    for i in range(6): pg.click(f'.field[data-n="{i}"]'); pg.wait_for_timeout(250)
    out('Ripples, Listen, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
    for i in range(3): pg.click(f'.field[data-n="{i + 2}"]'); pg.wait_for_timeout(300)
    pg.wait_for_timeout(600); pg.screenshot(path=f'{OUT}/screen-listen-ripples.jpg', type='jpeg', quality=85)
    pg.click('#eye'); pg.wait_for_timeout(450)
    out('Ripples, See, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
    pg.screenshot(path=f'{OUT}/screen-see-ripples.jpg', type='jpeg', quality=85)
    pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(400)
    # a scene that fails: ellipse throws (only Ripples uses it); the bokeh goes on and so does the sound
    pg.evaluate('() => { CanvasRenderingContext2D.prototype.ellipse = () => { throw new Error("test: scene fails"); }; }')
    f0 = pg.evaluate('window.__m.frames'); pg.wait_for_timeout(2000)
    out('Ripples made to fail: frames drawn in 2 s', pg.evaluate('window.__m.frames') - f0,
        '| audio', pg.evaluate('document.body.classList.contains("playing")'), '| no page error:', not errors)
    # start routine + See
    pg.click('#go'); pg.wait_for_timeout(300)
    pg.evaluate('localStorage.esc = JSON.stringify({...JSON.parse(localStorage.esc), start: "see", scene: "mood"})')
    pg.reload(); pg.wait_for_timeout(700); pg.click('#go'); pg.wait_for_timeout(5000)
    out('start "+ See": play gives', st())
    pg.screenshot(path=f'{OUT}/screen-breathe-see.jpg', type='jpeg', quality=85)
    out('Tide, Breathe and See, sound on:', json.dumps(pg.evaluate(MEASURE, 10)))
    out('blur, filter or shadow set on any canvas:', pg.evaluate('window.__m.bad'))
    out('script errors:', errors)
    b.close()
