#!/usr/bin/env python3
"""B2 check, headless Chrome, navigator.vibrate stubbed. Measures the footer, enters Breathe, logs the guide
(word, count, ring scale, pill) and every vibration against the clock, changes pattern, turns the sound off and on,
and runs a 1 minute session to its end. Screenshots beside this file."""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

STUB = '''window.glog2 = []; const st = AudioParam.prototype.setTargetAtTime; AudioParam.prototype.setTargetAtTime = function (v, t, c) { glog2.push(+v.toFixed(4)); return st.call(this, v, t, c); };
window.vib = []; const t0 = performance.now(); navigator.vibrate = p => { vib.push([Math.round(performance.now() - t0), p]); return true; };'''
WATCH = '''() => { window.glog = []; const t0 = performance.now(), w = document.querySelector('#gword'), c = document.querySelector('#gcount'),
  r = document.querySelector('#guide .gring'), pill = document.querySelector('#breath');
  new MutationObserver(() => glog.push([Math.round(performance.now() - t0), w.textContent, c.textContent, r.style.transform, pill.textContent]))
    .observe(document.querySelector('#guide'), { childList: true, characterData: true, subtree: true }); window.v0 = vib.length; window.tv0 = performance.now(); }'''
BOX = '''s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [e.id || e.className || e.tagName, Math.round(r.left), Math.round(r.width), Math.round(r.top), Math.round(r.height)]; })'''
GAIN = '''() => document.body.dataset.mode'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e))); pg.add_init_script(STUB)
    pg.goto(url); pg.wait_for_timeout(600)
    print('footer (id, left, width, top, height):', json.dumps(pg.evaluate(BOX, 'footer > *, #mode button')))
    pg.click('#mode [data-mode=play]'); pg.wait_for_timeout(500)
    print('footer in Play:', json.dumps(pg.evaluate(BOX, 'footer > *, #mode button')))
    pg.click('#mode [data-mode=listen]'); pg.wait_for_timeout(500)
    print('stage listen:', json.dumps(pg.evaluate(BOX, '#stage, #pan')))
    pg.click('#mode [data-mode=breathe]'); pg.wait_for_timeout(400); pg.evaluate(WATCH); pg.wait_for_timeout(21000)
    print('mode:', pg.evaluate(GAIN), '| playing:', pg.evaluate("document.body.classList.contains('playing')"))
    print('stage breathe:', json.dumps(pg.evaluate(BOX, '#stage, #guide .gring, #bcard, #pats button, #lens button')))
    log = pg.evaluate('glog'); words = [x for i, x in enumerate(log) if i == 0 or x[1] != log[i - 1][1]]
    print('settle, word changes (ms, word, count, ring, pill):', json.dumps(words))
    print('settle, counts seen:', json.dumps([x[2] for x in log if x[2]][:40]))
    print('settle, vibrations since watch (ms, pattern):', json.dumps(pg.evaluate('vib.slice(v0)')))
    pg.screenshot(path=os.path.join(HERE, 'screen-breathe-settle.jpg'), type='jpeg', quality=88)
    pg.click('#pats [data-pat=box]'); pg.wait_for_timeout(300); pg.evaluate(WATCH); pg.wait_for_timeout(17000)
    log = pg.evaluate('glog'); words = [x for i, x in enumerate(log) if i == 0 or x[1] != log[i - 1][1] or (i and x[2] == '1' and log[i-1][2] != '1')]
    print('box, phase starts:', json.dumps([x for x in words if x[2] == '1' or x == words[0]]))
    print('box, vibrations:', json.dumps(pg.evaluate('vib.slice(v0)')))
    pg.wait_for_timeout(1500); pg.screenshot(path=os.path.join(HERE, 'screen-breathe-box.jpg'), type='jpeg', quality=88)
    pg.evaluate('glog2.length = 0'); pg.click('#sound'); pg.wait_for_timeout(4000)
    print('sound off: gain targets set (tone, pan, six ambient layers):', json.dumps(pg.evaluate('glog2.slice()')), '| breathe word still changing:', pg.text_content('#gword'))
    pg.screenshot(path=os.path.join(HERE, 'screen-breathe-sound-off.jpg'), type='jpeg', quality=88)
    pg.evaluate('glog2.length = 0'); pg.click('#sound'); pg.wait_for_timeout(300)
    print('sound on: gain targets set:', json.dumps(pg.evaluate('glog2.slice()')))
    pg.click('#lens [data-len="1"]'); pg.wait_for_timeout(300)
    print('pill with 1 min:', pg.text_content('#breath'))
    pg.evaluate('window.tEnd = performance.now(); window.modes = []; new MutationObserver(() => modes.push([Math.round(performance.now() - tEnd), document.body.dataset.mode])).observe(document.body, { attributes: true, attributeFilter: ["data-mode"] })')
    pg.wait_for_timeout(65000)
    print('1 min session, mode changes after 1 min chosen (ms, mode):', json.dumps(pg.evaluate('modes')), '| playing:', pg.evaluate("document.body.classList.contains('playing')"), '| pill:', pg.text_content('#breath'))
    pg.click('#mode [data-mode=breathe]'); pg.wait_for_timeout(2000); pg.click('#go'); pg.wait_for_timeout(600)
    print('paused in Breathe: word, count, pill:', pg.text_content('#gword'), '|', pg.text_content('#gcount'), '|', pg.text_content('#breath'))
    pg.screenshot(path=os.path.join(HERE, 'screen-breathe-paused.jpg'), type='jpeg', quality=88)
    print('script errors:', errors)
    b.close()
