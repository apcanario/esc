import functools, http.server, json, sys, threading
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
M = '''() => { const r = s => { const e = document.querySelector(s), b = e.getBoundingClientRect(); return {w:+b.width.toFixed(1), h:+b.height.toFixed(1), top:+b.top.toFixed(1), op: getComputedStyle(e).opacity}; };
  return {field: r('.field'), ding: r('#ding'), pan: r('#pan'), stage: r('#stage'), card: r('.card')}; }'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(800)
    print('listen', json.dumps(pg.evaluate(M)))
    pg.click('#mode button[data-mode=play]'); pg.wait_for_timeout(900)
    print('play  ', json.dumps(pg.evaluate(M)))
    if OUT: pg.screenshot(path=OUT, type='jpeg', quality=90)
    pg.click('#mode button[data-mode=listen]'); pg.wait_for_timeout(900)
    print('back  ', json.dumps(pg.evaluate(M)))
    print('errors', errs); b.close()
