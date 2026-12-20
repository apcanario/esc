#!/usr/bin/env python3
"""Row V4 check, headless Chrome at 390 x 844 (x3): Tide (Calm), Rings (Relax) and Light (Happy) in See with the sound
on, frame rate and script time per frame; the scene row of the sheet says Rings; a saved scene "ripples" reads as Rings.
Also each scene on another palette (Lagoon, Sunset, Reef) for the four-colour and three-colour paths.
Run from the repo root: python3 docs/archive/2026-12-20-v4-tide-rings-light/check.py"""
import functools, http.server, json, os, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.dirname(os.path.abspath(__file__))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
INIT = '''
window.__m = { frames: 0, cb: [] };
const raf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = f => raf(t => { const s = performance.now(), n = window.__m.frames; try { f(t); } finally { window.__m.cb.push([t, performance.now() - s, window.__m.frames > n]); } });
const P = CanvasRenderingContext2D.prototype, clr = P.clearRect;
P.clearRect = function (...a) { window.__m.frames++; return clr.apply(this, a); };
'''
MEASURE = '''async sec => {
  const m = window.__m, f0 = m.frames; m.cb = [];
  await new Promise(r => setTimeout(r, sec * 1000));
  const fr = m.frames - f0, ms = m.cb.filter(x => x[2]).map(x => x[1]).sort((a, b) => a - b);
  return { fps: +(fr / sec).toFixed(1), scriptMsMean: +(ms.reduce((a, b) => a + b, 0) / ms.length).toFixed(3), scriptMsMax: +ms[ms.length - 1].toFixed(3) };
}'''
def out(*a): print(*a, flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    errors = []; pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.add_init_script(INIT); pg.goto(url); pg.evaluate('localStorage.esc = JSON.stringify({ scene: "ripples" })'); pg.reload(); pg.wait_for_timeout(700)
    pg.click('#menu'); pg.wait_for_timeout(450)
    out('saved "ripples" reads as:', pg.evaluate('[...document.querySelectorAll("#sScene button")].map(x => x.textContent + (x.classList.contains("on") ? "*" : "")).join(" ")'))
    pg.click('#sScene [data-v=mood]'); pg.click('#done'); pg.wait_for_timeout(400)
    pg.click('#go'); pg.wait_for_timeout(1500)
    for mood, name in [('calm', 'tide'), ('relax', 'rings'), ('happy', 'light')]:
        pg.click(f'#moods [data-mood={mood}]'); pg.wait_for_timeout(3000)
        pg.click('#eye'); pg.wait_for_timeout(500)
        out(f'{name} ({mood}), See, sound on:', json.dumps(pg.evaluate(MEASURE, 8)))
        pg.screenshot(path=f'{OUT}/screen-see-{name}.jpg', type='jpeg', quality=85)
        pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(400)  # controls back, then leave See
    # the same three scenes on other palettes
    pg.click('#menu'); pg.wait_for_timeout(450)
    for pal, scene in [('sunset', 'tide'), ('lagoon', 'rings'), ('reef', 'light')]:
        pg.click(f'#sColour [data-v={pal}]'); pg.click(f'#sScene [data-v={scene}]'); pg.click('#done'); pg.wait_for_timeout(2800)
        pg.click('#eye'); pg.wait_for_timeout(3000)
        pg.screenshot(path=f'{OUT}/screen-see-{scene}-{pal}.jpg', type='jpeg', quality=85)
        pg.mouse.click(195, 500); pg.wait_for_timeout(400); pg.click('#eye'); pg.wait_for_timeout(400); pg.click('#menu'); pg.wait_for_timeout(450)
    out('script errors:', errors)
    b.close()
