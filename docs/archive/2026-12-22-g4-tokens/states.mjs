// The states of the capture for step G4 (toolkit tokens/capture.mjs). The clock and Math.random are fixed by the tool.
// What esc does on real time is held here, or main against main differs: the audio start and the wake lock answer at once,
// a one-shot effect (note ring, sweep) waits for the tool to finish it, a smooth scroll arrives at once.
export const init = `
  if (window.AudioContext) { const A = AudioContext.prototype; A.getOutputTimestamp = undefined; A.resume = A.suspend = async () => {};
    Object.defineProperty(BaseAudioContext.prototype, 'state', { get: () => 'running' }); }
  Object.defineProperty(Navigator.prototype, 'wakeLock', { value: undefined });
  const animate = Element.prototype.animate; Element.prototype.animate = function (...a) { const x = animate.apply(this, a); x.pause(); return x; };
  Element.prototype.scrollTo = function (o) { this.scrollTop = o.top; };`;
// The last step of each state: one full layout and one full paint, so that the way to the state leaves no trace.
const settle = p => p.evaluate(() => { document.getAnimations().forEach(a => { try { a.finish(); } catch { a.cancel(); } }); const s = document.documentElement.style;
  s.zoom = '1.01'; void document.body.offsetWidth; s.zoom = ''; void document.body.offsetWidth; }).then(() => p.waitForTimeout(120));
const sheet = async (p, run) => { await p.click('#menu'); await run(400); };
const more = async (p, run) => { await sheet(p, run); await p.click('#more'); await run(400); };
const play = async (p, run) => { await p.click('#go'); await p.waitForSelector('body.playing'); await run(6000); };
const mode = async (p, run, m) => { await p.click(`#mode [data-mode=${m}]`); await run(400); };
const card = async (p, run, id, ms = 3000) => { await mode(p, run, 'breathe'); await p.click(`.need[data-need=${id}]`); await p.waitForSelector('body.playing'); await run(ms); };
const hold = async (p, sel) => { await p.locator(sel).scrollIntoViewIfNeeded(); const b = await p.locator(sel).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); };
const tab = async (p, n) => { for (let i = 0; i < n; i++) await p.keyboard.press('Tab'); };
const saved = o => `try { localStorage.setItem('esc', '${JSON.stringify(o)}'); } catch {}`;
const low = go => async (p, run) => { await p.emulateMedia({ reducedMotion: 'reduce' }); await run(20); await go(p, run); };
const all = {
  start: async () => {}, playing: play,
  paused: async (p, run) => { await play(p, run); await p.click('#go'); await run(2000); },
  'play-pan': (p, run) => mode(p, run, 'play'),
  'play-pan-hit': async (p, run) => { await mode(p, run, 'play'); await hold(p, '.field[data-n="3"]'); await run(40); },
  'play-slide': async (p, run) => { await more(p, run); await p.click('#sPad [data-pad=slide]'); await p.click('#done'); await run(400); await mode(p, run, 'play'); },
  'breathe-cards': (p, run) => mode(p, run, 'breathe'),
  'breathe-guide': (p, run) => card(p, run, 'panic'),
  'breathe-sleep-night': (p, run) => card(p, run, 'sleep'),
  'breathe-done': async (p, run) => { await card(p, run, 'panic'); await run(11 * 60000); await p.waitForSelector('body[data-need=done]'); },
  sheet, 'sheet-more': more,
  'sheet-end': async (p, run) => { await more(p, run); await p.evaluate(() => { const s = document.querySelector('#sheet'); s.scrollTop = s.scrollHeight; }); },
  'sheet-disabled': async (p, run) => { await sheet(p, run); await p.evaluate(() => document.querySelectorAll('#sScene button').forEach((b, i) => { b.disabled = i % 2; })); },
  'slider-held': async (p, run) => { await sheet(p, run); await hold(p, '#bg'); for (let i = 0; i < 100 && await p.inputValue('#bg') === '70'; i++) await p.waitForTimeout(20); },
  'focus-start': (p) => tab(p, 2), 'focus-chip': (p) => tab(p, 5),
  'focus-slider': async (p, run) => { await sheet(p, run); await p.focus('#rate'); await p.keyboard.press('ArrowRight'); },
  'pressed-go': (p) => hold(p, '#go'), 'pressed-chip': (p) => hold(p, '#moods button:nth-child(3)'), 'pressed-seg': (p) => hold(p, '#mode [data-mode=play]'),
  'pressed-ring': async (p, run) => { await card(p, run, 'panic'); await hold(p, '#gring'); },
  'mood-happy': async (p, run) => { await p.click('#moods [data-mood=happy]'); await run(3000); },
  see: async (p, run) => { await play(p, run); await p.click('#eye'); await run(3000); },
  'see-controls': async (p, run) => { await play(p, run); await p.click('#eye'); await run(1000); await p.mouse.click(5, 300); await run(500); },
  ...Object.fromEntries(['lagoon', 'sunset', 'reef', 'aurora', 'dusk', 'deep', 'forest', 'sand', 'night'].map(c => [`palette-${c}`, { init: saved({ colour: c }), go: async () => {} }])),
  'palette-sunset-sheet': { init: saved({ colour: 'sunset' }), go: sheet },
  'low-start': low(async () => {}), 'low-playing': low(play), 'low-guide': low((p, run) => card(p, run, 'panic')), 'low-sheet': low(more), 'low-pressed': low((p) => hold(p, '#go')),
};

// SHARD=i/n takes every n-th state, so that n captures run at the same time; ONLY=a,b takes these
const [i, n] = (process.env.SHARD ?? '0/1').split('/').map(Number), only = process.env.ONLY?.split(',');
export const states = Object.fromEntries(Object.entries(all).filter(([k]) => !only || only.includes(k)).filter((_, k) => k % n === i)
  .map(([k, v]) => [k, { init: v.init, go: async (p, run) => { await (v.go ?? v)(p, run); await settle(p); } }]));
