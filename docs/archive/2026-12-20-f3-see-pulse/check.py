# F3 check (2026-12-20): the note pulse in headless Chrome. Engine notes and a touch each add one .pulse ring that is
# removed after its 700 ms; its keyframes at normal and at low motion; one shot mid-pulse; the vibration log.
import functools, http.server, threading, sys, json
from playwright.sync_api import sync_playwright
ROOT = '/home/claude/esc'; OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
WATCH = """() => { window.__added = 0; window.__frames = [];
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.classList?.contains('pulse')) {
    window.__added++; const a = n.getAnimations()[0]; if (a) window.__frames.push(JSON.stringify([a.effect.getKeyframes().map(k => [k.opacity, k.transform]), a.effect.getTiming().duration, a.effect.getTiming().easing])); } })
    .observe(document.querySelector('#stage'), { childList: true, subtree: true }); }"""
def run(motion):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
        pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        err = []; pg.on('pageerror', lambda e: err.append(str(e)))
        pg.add_init_script("window.__vib=[];navigator.vibrate=(p)=>{window.__vib.push(p);return true};" +
                           ("localStorage.setItem('esc', JSON.stringify({motion:'low'}));" if motion == 'low' else ''))
        pg.goto(url); pg.wait_for_timeout(500); pg.evaluate(WATCH)
        pg.click('#go'); pg.wait_for_timeout(6000)
        engine = pg.evaluate('window.__added'); vib0 = pg.evaluate('window.__vib.length')
        pg.click('.field[data-n="3"]'); pg.wait_for_timeout(180)
        if motion == 'normal': pg.screenshot(path=f'{OUT}/pulse.jpg', type='jpeg', quality=85)
        pg.wait_for_timeout(900)
        print(motion, '| engine notes in 6 s, rings added:', engine, '| after a touch:', pg.evaluate('window.__added'),
              '| rings left 0.9 s after the last note may be >0 (engine keeps playing); left now:', pg.evaluate("document.querySelectorAll('.pulse').length"))
        print(motion, '| keyframes, ms, easing:', set(pg.evaluate('window.__frames')))
        print(motion, '| vibrations before the touch:', vib0, 'after:', pg.evaluate('window.__vib'))
        pg.click('#go'); pg.wait_for_timeout(1500)
        print(motion, '| rings left 1.5 s after pause:', pg.evaluate("document.querySelectorAll('.pulse').length"), '| errors:', err)
        b.close()
run('normal'); run('low')
