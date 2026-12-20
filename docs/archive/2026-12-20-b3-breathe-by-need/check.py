#!/usr/bin/env python3
"""Row B3 click check (SPEC 11.3) in headless Chrome at 390x844. Shoots the four cards, a running card, the end with
"again" and Sleep on Night; taps the ring to stop. The audio clock is moved forward by a test-only offset
(window.__skip, added to currentTime) to reach a card's end without waiting 5 or 10 minutes; nothing in the app reads it.
Usage: python3 check.py OUTDIR"""
import functools, http.server, os, sys, threading, json
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
INIT = """window.__skip = 0; window.__vib = [];
const d = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime');
Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get() { return d.get.call(this) + window.__skip; } });
navigator.vibrate = p => { window.__vib.push(p); return true; };"""
ST = """() => ({ mode: document.body.dataset.mode, need: document.body.dataset.need, playing: document.body.classList.contains('playing'),
  title: document.querySelector('#title').textContent, word: document.querySelector('#gword').textContent,
  left: document.querySelector('#gleft').textContent, again: getComputedStyle(document.querySelector('#again')).display,
  needs: getComputedStyle(document.querySelector('#needs')).visibility, c1: document.body.style.getPropertyValue('--c1'),
  vib: window.__vib.join(' ') })"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3); pg.add_init_script(INIT)
    err = []; pg.on('pageerror', lambda e: err.append(str(e)))
    log = lambda name: print(name, json.dumps(pg.evaluate(ST)))
    pg.goto(url); pg.wait_for_timeout(600)
    pg.click('#mode [data-mode=breathe]'); pg.wait_for_timeout(700); log('cards'); pg.screenshot(path=f'{OUT}/01-cards.jpg', quality=88)
    pg.click('.need[data-need=panic]'); pg.wait_for_timeout(5000); log('panic running'); pg.screenshot(path=f'{OUT}/02-panic-running.jpg', quality=88)
    pg.click('#gring'); pg.wait_for_timeout(600); log('ring tapped')
    pg.click('.need[data-need=calm]'); pg.wait_for_timeout(1500); log('calm running')
    pg.evaluate('window.__skip += 300'); pg.wait_for_timeout(1200); log('calm at end'); pg.screenshot(path=f'{OUT}/03-again.jpg', quality=88)
    pg.click('#again'); pg.wait_for_timeout(1200); log('again')
    ring = lambda: pg.evaluate("document.querySelector('#gring').click()")  # at the end "again" covers the centre
    ring(); pg.wait_for_timeout(400)
    pg.click('.need[data-need=sleep]'); pg.wait_for_timeout(3000); log('sleep running'); pg.screenshot(path=f'{OUT}/04-sleep-night.jpg', quality=88)
    pg.evaluate('window.__skip += 545'); pg.wait_for_timeout(1500)
    pg.evaluate('window.__skip += 60'); pg.wait_for_timeout(1200); log('sleep at end')
    ring(); pg.wait_for_timeout(600); log('back to cards')
    pg.click('#mode [data-mode=listen]'); pg.wait_for_timeout(600); log('listen')
    print('script errors:', err); b.close()
