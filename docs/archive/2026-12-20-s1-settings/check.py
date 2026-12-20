#!/usr/bin/env python3
"""S1 check, headless Chrome, navigator.vibrate stubbed, the master fade logged. Opens the settings sheet, measures it,
sets every row, reloads to prove the one localStorage key, runs the start routine, words off, vibration off, the haptics
levels, and the End stop. For End the audio clock is skewed forward (window.skew seconds added to currentTime), so
10 minutes pass at once; the schedule's logic runs on the skewed clock. Screenshots beside this file."""
import functools, http.server, json, os, threading
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

STUB = '''window.vib = []; navigator.vibrate = p => { vib.push(p); return true; }; window.skew = 0;
const d = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime');
Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get() { return d.get.call(this) + window.skew; } });
window.ramps = []; const lr = AudioParam.prototype.linearRampToValueAtTime;
window.backs = []; const st = AudioParam.prototype.setTargetAtTime;
AudioParam.prototype.setTargetAtTime = function (v, t, c) { if (v === 0.9) backs.push(+(performance.now() / 1000).toFixed(1)); return st.call(this, v, t, c); };
AudioParam.prototype.linearRampToValueAtTime = function (v, t) { if (v === 0) ramps.push([+(performance.now() / 1000).toFixed(1), +t.toFixed(1)]); return lr.call(this, v, t); };'''
BOX = '''s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [e.id || e.textContent.trim(), Math.round(r.left), Math.round(r.width), Math.round(r.top), Math.round(r.height)]; })'''
def vib(pg):
    v = pg.evaluate('vib.slice()'); pg.evaluate('vib.length = 0'); return v
def now(pg): return pg.evaluate('+(performance.now() / 1000).toFixed(1)')
def playing(pg): return pg.evaluate("document.body.classList.contains('playing')")
def mode(pg): return pg.evaluate('document.body.dataset.mode')

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e))); pg.add_init_script(STUB)
    pg.goto(url); pg.wait_for_timeout(600)
    print('storage before:', pg.evaluate('localStorage.getItem("esc")'))
    pg.click('#menu'); pg.wait_for_timeout(500)
    print('open: body.sheet', pg.evaluate("document.body.classList.contains('sheet')"), '| aria-hidden', pg.get_attribute('#sheet', 'aria-hidden'), '| vib', vib(pg))
    print('sheet box (id, left, width, top, height):', json.dumps(pg.evaluate(BOX, '#sheet')), '| scrolls:', pg.evaluate('(e => e.scrollHeight > e.clientHeight)(document.querySelector("#sheet"))'))
    print('chips (text, left, width, top, height):', json.dumps(pg.evaluate(BOX, '#sheet button')))
    print('selected at defaults:', pg.evaluate('[...document.querySelectorAll("#sheet button.on")].map(x => x.textContent)'))
    print('see chip disabled:', pg.evaluate('document.querySelector("#sStart [data-v=see]").disabled'))
    pg.screenshot(path=os.path.join(HERE, 'screen-sheet-defaults.jpg'), type='jpeg', quality=88)
    pg.click('#sHaptics [data-v=light]'); print('haptics light tap:', vib(pg))
    pg.click('#sGuide [data-t=words]'); print('words off:', vib(pg))
    pg.click('#sHaptics [data-v=off]'); print('haptics off tap:', vib(pg))
    pg.click('#sHaptics [data-v=full]'); print('haptics full tap:', vib(pg))
    pg.click('#sStart [data-v=breathe]'); pg.click('#sBreath [data-v=box]'); pg.click('#sLen [data-v="1"]'); pg.click('#sGuide [data-t=vibrate]'); pg.click('#sEnd [data-v="30"]')
    print('taps (start, pattern, length, vibration off, end):', vib(pg))
    print('storage after:', pg.evaluate('localStorage.getItem("esc")'), '| keys:', pg.evaluate('Object.keys(localStorage)'))
    pg.wait_for_timeout(450); pg.screenshot(path=os.path.join(HERE, 'screen-sheet-set.jpg'), type='jpeg', quality=88)
    pg.click('#scrim', position={'x': 195, 'y': 40}); pg.wait_for_timeout(500)
    print('scrim closes: body.sheet', pg.evaluate("document.body.classList.contains('sheet')"), '| vib', vib(pg))
    print('Breathe card follows defaults now:', pg.evaluate('[...document.querySelectorAll("#bcard button.on")].map(x => x.textContent)'))
    pg.reload(); pg.wait_for_timeout(600)
    pg.click('#menu'); pg.wait_for_timeout(400)
    print('after reload, selected:', pg.evaluate('[...document.querySelectorAll("#sheet button.on")].map(x => x.textContent)'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(400); print('Escape closes:', not pg.evaluate("document.body.classList.contains('sheet')"))
    vib(pg); pg.click('#go'); pg.wait_for_timeout(9500)
    print('play with start "+ Breathe": mode', mode(pg), '| playing', playing(pg), '| word', repr(pg.text_content('#gword')), '| count', pg.text_content('#gcount'), '| pill', pg.text_content('#breath'))
    print('vibrations in 9.5 s of Box with vibration off (play only):', vib(pg))
    pg.screenshot(path=os.path.join(HERE, 'screen-breathe-no-words.jpg'), type='jpeg', quality=88)
    pg.click('#go'); pg.wait_for_timeout(500); vib(pg)
    # End, 30 min chosen before play: skew the clock to 29:45 after play; fade from 29:40, stop at 30:00
    pg.click('#mode [data-mode=listen]'); vib(pg); pg.click('#go'); pg.wait_for_timeout(300); pg.evaluate('ramps.length = 0')
    t0 = now(pg); pg.evaluate('skew += 30 * 60 - 15'); pg.wait_for_timeout(300)
    print('End 30, at 29:45: fades to 0 scheduled (page s, audio s):', pg.evaluate('ramps'), '| playing', playing(pg))
    pg.wait_for_timeout(16000); print('End 30, 16 s later: playing', playing(pg), '| vib after the play tap (none expected)', vib(pg)[1:])
    # End chosen later than its time: the fade starts now
    pg.click('#menu'); pg.click('#sEnd [data-v="0"]'); pg.click('#scrim', position={'x': 195, 'y': 40}); pg.click('#go'); pg.wait_for_timeout(300)
    pg.evaluate('skew += 15 * 60'); pg.wait_for_timeout(4000); pg.evaluate('ramps.length = 0; backs.length = 0')  # the scheduler catches up 15 min of notes
    pg.click('#menu'); t1 = now(pg); pg.click('#sEnd [data-v="10"]'); pg.wait_for_timeout(1000)
    print('End 10 chosen at 15:00, page s', t1, ': fades to 0 scheduled (page s, audio s)', pg.evaluate('ramps'))
    pg.wait_for_timeout(5000); pg.click('#sEnd [data-v="0"]'); pg.wait_for_timeout(300)
    print('Off chosen 5 s into the fade: sound back to 0.9 at page s', pg.evaluate('backs'), '| playing', playing(pg))
    pg.wait_for_timeout(20000); print('25 s later: playing', playing(pg))
    pg.click('#sEnd [data-v="10"]'); pg.wait_for_timeout(21500); print('End 10 again, 21.5 s later: playing', playing(pg))
    pg.click('#scrim', position={'x': 195, 'y': 40}); pg.wait_for_timeout(500)
    pg.screenshot(path=os.path.join(HERE, 'screen-listen.jpg'), type='jpeg', quality=88)
    print('script errors:', errors)
    b.close()
