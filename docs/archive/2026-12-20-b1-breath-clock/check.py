#!/usr/bin/env python3
"""B1 check, headless Chrome. 1) the pill and halo timeline while playing (recordings, and with no recordings).
2) the synthesised waves swell rendered offline for settle and box: RMS each 0.5 s against the clock's size."""
import functools, http.server, json, os, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

WATCH = '''() => { window.log = []; const t0 = performance.now(), pill = document.querySelector('#breath'), halo = document.querySelector('#halo');
  new MutationObserver(() => log.push([Math.round(performance.now() - t0), pill.textContent, halo.className])).observe(pill, { childList: true, characterData: true, subtree: true }); }'''
SWELL = '''async (id) => {
  const { Ambient } = await import('./engine/ambient.js'); const B = await import('./engine/breath.js');
  const sr = 8000, c = B.cycle(id), ctx = new OfflineAudioContext(1, sr * c * 2, sr), amb = new Ambient(ctx, ctx.destination);
  amb.set(['waves'], 0.01); amb.breathe(0, id); amb.breathe(c, id);
  const d = (await ctx.startRendering()).getChannelData(0), out = [];
  for (let i = 0; i < 4 * c; i++) { let s = 0; for (let k = i * sr / 2; k < (i + 1) * sr / 2; k++) s += d[k] * d[k];
    out.push([i / 2 + 0.25, +Math.sqrt(s / (sr / 2)).toFixed(4), +B.size(id, i / 2 + 0.25).toFixed(3)]); }
  return out;
}'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    for name, block in (('recordings', False), ('no recordings', True)):
        pg = b.new_page(viewport={'width': 390, 'height': 844}); errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        if block: pg.route('**/audio/files.json', lambda r: r.fulfill(status=404, body=''))
        pg.goto(url); pg.wait_for_timeout(600); pg.evaluate(WATCH); pg.click('#go'); pg.wait_for_timeout(21000)
        print(name, 'pill timeline (ms, text, halo):', json.dumps(pg.evaluate('log'))); print(name, 'script errors:', errors); pg.close()
    pg = b.new_page(); pg.goto(url)
    for id in ('settle', 'box'): print('waves swell', id, '(t, rms, size):', json.dumps(pg.evaluate(SWELL, id)))
    b.close()
