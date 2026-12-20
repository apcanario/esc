#!/usr/bin/env python3
"""Row F2 check: headless Chrome at 390 x 844. Stubs navigator.vibrate to log patterns, works every control once,
prints the logged patterns, the pressed scale, the switch thumb position, and saves screenshots to argv[1] (a folder)."""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3, has_touch=True)
    pg.add_init_script("window.__vib=[];Object.defineProperty(navigator,'vibrate',{value:p=>{window.__vib.push(p);return true},configurable:true})")
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(600)
    log = lambda: pg.evaluate('window.__vib.splice(0)')
    steps = {}
    pg.click('#go'); pg.wait_for_timeout(400); steps['play'] = log()
    pg.click('#moods button[data-mood=relax]'); pg.wait_for_timeout(450); steps['mood chip'] = log()
    pg.click('#amb button[data-amb=birds]'); steps['ambient on'] = log()
    pg.click('#amb button[data-amb=birds]'); steps['ambient off'] = log()
    pg.click('#next'); steps['next'] = log()
    box = pg.locator('#rate').bounding_box(); y = box['y'] + box['height'] / 2
    pg.mouse.move(box['x'] + box['width'] * 0.3, y); pg.mouse.down()
    pg.mouse.move(box['x'] + box['width'] * 0.75, y, steps=12); pg.wait_for_timeout(200)
    held = pg.evaluate("document.querySelector('#slider').classList.contains('held')")
    pg.screenshot(path=os.path.join(OUT, 'screen-slider-held.jpg'), type='jpeg', quality=85)
    pg.mouse.up(); steps['slider 30 -> ~75 %'] = log()
    pg.dispatch_event('.field[data-n="3"]', 'pointerdown', {'pointerId': 7, 'isPrimary': True})
    pg.wait_for_timeout(130); pressed = pg.evaluate("getComputedStyle(document.querySelector('.field[data-n=\"3\"]')).scale")
    pg.dispatch_event('.field[data-n="3"]', 'pointerup', {'pointerId': 7}); steps['pad field (v 0.8)'] = log()
    pg.dispatch_event('#ding', 'pointerdown', {'pointerId': 8}); pg.dispatch_event('#ding', 'pointerup', {'pointerId': 8}); steps['pad ding'] = log()
    pg.wait_for_timeout(3000); steps['3 s of engine notes'] = log()
    pg.click('#mode button[data-mode=play]'); pg.wait_for_timeout(400); steps['switch to Play'] = log()
    thumb = pg.evaluate("getComputedStyle(document.querySelector('#mode .thumb')).transform")
    pg.click('#layout'); pg.wait_for_timeout(450); steps['layout Slide'] = log()
    pg.screenshot(path=os.path.join(OUT, 'screen-play-slide.jpg'), type='jpeg', quality=85)
    pg.click('#layout'); pg.wait_for_timeout(450); log()
    pg.screenshot(path=os.path.join(OUT, 'screen-play-circle.jpg'), type='jpeg', quality=85)
    pg.click('#go'); pg.wait_for_timeout(300); steps['pause'] = log()
    for k, v in steps.items(): print(f'{k:24} {json.dumps(v)}')
    print('slider held class while dragging:', held)
    print('field scale 130 ms after press:', pressed)
    print('switch thumb transform in Play:', thumb)
    print('script errors:', errors)
    b.close()
sys.exit(1 if errors else 0)
