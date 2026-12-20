#!/usr/bin/env python3
"""S3 check, headless Chrome, navigator.vibrate stubbed. Opens the settings sheet, measures the swatch grid, reads the
four colour slots, the two base colours and the theme-color the page applies for follow mood (every mood) and for each palette, saves and reloads,
and takes screenshots beside this file. The colours cross-fade for 2.5 s, so each read waits 3 s."""
import functools, http.server, json, os, threading
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
STUB = 'window.vib = []; navigator.vibrate = p => { vib.push(p); return true; };'
VARS = '''() => { const s = getComputedStyle(document.body); return ['--c1', '--c2', '--c3', '--c4', '--b1', '--b2'].map(v => s.getPropertyValue(v).trim()).concat(document.querySelector('meta[name=theme-color]').content); }'''
BOX = '''s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim(), Math.round(r.left), Math.round(r.width), Math.round(r.top), Math.round(r.height)]; })'''
def vib(pg):
    v = pg.evaluate('vib.slice()'); pg.evaluate('vib.length = 0'); return v
def shot(pg, name): pg.screenshot(path=os.path.join(HERE, name), type='jpeg', quality=85)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e))); pg.add_init_script(STUB)
    pg.goto(url); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(1000)
    print('follow mood (default), per mood:')
    for m in ['calm', 'relax', 'happy', 'energy', 'mystic', 'sleep']:
        pg.click(f'#moods [data-mood="{m}"]'); pg.wait_for_timeout(3000); print(' ', m, pg.evaluate(VARS))
    shot(pg, 'screen-sleep-follow-mood.jpg')
    pg.click('#moods [data-mood="happy"]'); pg.wait_for_timeout(3000); shot(pg, 'screen-happy-follow-mood.jpg')
    pg.click('#moods [data-mood="calm"]'); pg.wait_for_timeout(300); vib(pg)
    pg.click('#menu'); pg.wait_for_timeout(500)
    print('sheet scrolls:', pg.evaluate('(e => e.scrollHeight > e.clientHeight)(document.querySelector("#sheet"))'),
          '| sheet box:', json.dumps(pg.evaluate(BOX.replace('e.textContent.trim()', 'e.id'), '#sheet')))
    print('colour chips (text, left, width, top, height):', json.dumps(pg.evaluate(BOX, '#sColour button')))
    print('selected:', pg.evaluate('[...document.querySelectorAll("#sColour button.on")].map(x => x.dataset.v)'))
    shot(pg, 'screen-sheet-default.jpg')
    for v in ['lagoon', 'sunset', 'reef', 'aurora', 'dusk', 'deep', 'forest', 'sand', 'night']:
        pg.click(f'#sColour [data-v="{v}"]'); pg.wait_for_timeout(3000)
        print(' ', v, pg.evaluate(VARS), '| vib', vib(pg), '| stored', json.loads(pg.evaluate('localStorage.getItem("esc")'))['colour'])
        if v in ('sunset', 'reef', 'aurora'):
            pg.click('#done'); pg.wait_for_timeout(500); shot(pg, f'screen-{v}.jpg'); pg.click('#menu'); pg.wait_for_timeout(500); vib(pg)
    shot(pg, 'screen-sheet-night.jpg')
    pg.click('#done'); pg.wait_for_timeout(500); shot(pg, 'screen-night.jpg')
    pg.click('#moods [data-mood="happy"]'); pg.wait_for_timeout(3000); print('night, mood happy:', pg.evaluate(VARS))
    pg.click('#menu'); pg.wait_for_timeout(500); pg.click('#sColour [data-v="mood"]'); pg.wait_for_timeout(3000); pg.click('#done'); pg.wait_for_timeout(500)
    print('follow mood again, happy:', pg.evaluate(VARS))
    pg.click('#moods [data-mood="relax"]'); pg.wait_for_timeout(3000); pg.click('#eye'); pg.wait_for_timeout(4000)
    shot(pg, 'screen-see-relax-reef.jpg'); pg.mouse.click(195, 420); pg.wait_for_timeout(600)
    pg.click('#menu'); pg.wait_for_timeout(500); pg.click('#sColour [data-v="night"]'); pg.wait_for_timeout(300); pg.click('#done'); pg.wait_for_timeout(300)
    pg.reload(); pg.wait_for_timeout(1000)
    print('after reload:', pg.evaluate(VARS), '| selected', pg.evaluate('[...document.querySelectorAll("#sColour button.on")].map(x => x.dataset.v)'))
    print('script errors:', errors)
    b.close()
