#!/usr/bin/env python3
"""A1 check: with a stub of the APK's Capacitor bridge, play asks EscScreen.keepOn(true), pause asks (false); without
the bridge (the browser) nothing breaks; the vibrations still reach navigator.vibrate. Run from the repo root."""
import functools, http.server, json, os, threading
from playwright.sync_api import sync_playwright
ROOT = os.getcwd()
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
STUB = '''window.__calls = []; window.__buzz = [];
navigator.vibrate = p => { window.__buzz.push(p); return true; };
if (location.hash !== '#web') window.Capacitor = { nativePromise: (p, m, o) => { window.__calls.push([p, m, o]); return Promise.resolve(); } };'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    for case in ['apk', 'web']:
        pg = b.new_page(viewport={'width': 390, 'height': 844}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.add_init_script(STUB)
        pg.goto(url + ('#web' if case == 'web' else '')); pg.wait_for_timeout(600)
        pg.click('#go'); pg.wait_for_timeout(1500); pg.click('#go'); pg.wait_for_timeout(600)
        print(case, 'bridge calls:', json.dumps(pg.evaluate('window.__calls')), 'vibrations:', json.dumps(pg.evaluate('window.__buzz')), 'errors:', errs)
        pg.close()
    b.close()
