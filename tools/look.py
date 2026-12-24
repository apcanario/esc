#!/usr/bin/env python3
"""Serve the repo, load the page in headless Chrome, press play, save a phone screenshot, print errors and the sound check.
python3 tools/look.py [OUT.jpg] [--see]: with --see it also presses the eye, waits 4 s and shoots See to OUT-see.jpg,
then taps once to bring the controls back. It prints whether the canvas holds a drawn frame at each step (SPEC 11.4:
nothing is drawn while the controls are visible). It also prints the mean draw time of each scene (SPEC 11.6): the
canvas loop of engine/visual.js on a canvas of the page's size, 150 frames a scene with 24 notes, bokeh included;
it exits 1 if a scene's mean is over 12 ms."""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
OUT = ARGS[0] if ARGS else '/tmp/esc-look.jpg'
SEE = '--see' in sys.argv[1:]
# pixels the canvas has drawn (alpha above 0), and the canvas's opacity on screen
CANVAS = """() => { const c = document.querySelector('#scene'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return [n, getComputedStyle(c).opacity]; }"""
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass
handler = functools.partial(Quiet, directory=ROOT)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'

# The sound check (SPEC 14): each mood for 60 s as engine/main.js plays it, all six layers on, Background at 100 (the
# loudest case), rendered offline. For each mood: the peak, samples over 0.98 (clipping), steps over 0.3 between two
# samples (a click), the most notes alive at once.
# It cannot show a phone's own faults (a slow processor, the speaker); it shows faults that are in the signal.
SOUND = '''async () => {
  const { SCALES, makeBus, strike, tap, liveVoices } = await import('./engine/pan.js');
  const { Stream } = await import('./engine/gen.js');
  const { Ambient, LAYERS } = await import('./engine/ambient.js');
  const { MOODS } = await import('./engine/moods.js');
  const SEC = 60, out = {};
  for (const [k, m] of Object.entries(MOODS)) {
    const ctx = new OfflineAudioContext(2, 44100 * SEC, 44100), bus = makeBus(ctx), g = ctx.createGain();
    g.gain.value = m.pan; g.connect(bus.input); bus.tone.frequency.value = m.tone;
    const amb = new Ambient(ctx, bus.master); amb.level(100, 0); await amb.load(); amb.set(LAYERS, 0.3);
    const sc = SCALES[m.scale], f = m.formula, st = new Stream(5, { ...m, ...f, id: k, midiNotes: sc.notes, breath: 'settle' }); let voices = 0;
    for (let c = 0; c < SEC / 10; c++) for (const e of st.nextCycle(0.5)) {
      const t = c * 10 + e.s * 10 / m.steps + 0.05 + (e.off ?? 0);
      if (e.n === -2) tap(ctx, g, t, e.v);
      else strike(ctx, g, e.n === -1 ? sc.ding : sc.notes[e.n], t, e.v, { ding: e.n === -1, bright: m.bright, pan: e.n < 0 ? 0 : (e.n % 2 ? 1 : -1) * 0.32, attack: f.attack, tapGain: f.tapGain });
      voices = Math.max(voices, liveVoices(ctx, t));
    }
    const buf = await ctx.startRendering(); let p = 0, over = 0, steps = 0;
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch);
      for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > p) p = a; if (a > 0.98) over++; if (i && Math.abs(d[i] - d[i - 1]) > 0.3) steps++; } }
    out[k] = { peak: +p.toFixed(3), over, steps, voices };
  }
  return out;
}'''

BUDGET = 12  # ms, SPEC 11.6, on the build machine
DRAWTIME = '''async () => {
  const { Visual, SCENES } = await import('./engine/visual.js');
  const { PALETTES } = await import('./engine/theme.js');
  const c = PALETTES.reef.c, cv = document.createElement('canvas'), out = {};
  for (const id of Object.keys(SCENES)) {
    let t = 100; const notes = Array.from({ length: 24 }, (_, i) => ({ n: i % 9 - 1, t: t - 9.6 + i * 0.4, v: 0.8 }));
    const v = new Visual(cv, () => ({ t, size: 0.5 + 0.5 * Math.sin(t), c, notes, speed: 1, drift: true, scene: id }));
    for (let i = 0; i < 20; i++) { t += 1 / 30; v.draw(); }      // warm up
    Object.assign(v.stats, { frames: 0, ms: 0, times: [] });
    for (let i = 0; i < 150; i++) { t += 1 / 30; v.draw(); }
    out[id] = +(v.stats.ms / v.stats.frames).toFixed(2);
  }
  return [cv.width, cv.height, out];
}'''

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=3)
    errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(600); pg.click('#go'); pg.wait_for_timeout(6000)
    pg.screenshot(path=OUT, type='jpeg', quality=90)
    print('screenshot', OUT)
    print('canvas with the controls visible: drawn pixels %d, opacity %s' % tuple(pg.evaluate(CANVAS)))
    if SEE:
        pg.click('#eye'); pg.wait_for_timeout(4000)
        out = os.path.splitext(OUT)[0] + '-see.jpg'
        pg.screenshot(path=out, type='jpeg', quality=90)
        print('screenshot', out)
        print('canvas in See: drawn pixels %d, opacity %s' % tuple(pg.evaluate(CANVAS)))
        pg.mouse.click(195, 420); pg.wait_for_timeout(600)
        print('canvas after a tap (controls back): opacity %s' % pg.evaluate(CANVAS)[1])
    print('recordings loaded:', pg.evaluate('document.body.dataset.files'))
    snd = pg.evaluate(SOUND)
    print('sound, 60 s a mood, all layers, Background 100 (peak, samples over 0.98, steps over 0.3, notes alive):')
    for k, v in snd.items():
        print('  %-7s peak %.3f  over %d  steps %d  notes %d' % (k, v['peak'], v['over'], v['steps'], v['voices']))
    bad_sound = [k for k, v in snd.items() if v['over'] or v['steps'] or v['peak'] > 0.9]
    w, h, ms = pg.evaluate(DRAWTIME)
    over = [k for k, v in ms.items() if v > BUDGET]
    print('draw time, mean ms a frame at %dx%d (budget %d):' % (w, h, BUDGET), json.dumps(ms), 'OVER: ' + ', '.join(over) if over else 'all within')
    print('script errors:', errors)
    if bad_sound:
        print('SOUND FAULT (peak over 0.9, clipping or a click):', ', '.join(bad_sound))
    b.close()
sys.exit(1 if errors or over or bad_sound else 0)
