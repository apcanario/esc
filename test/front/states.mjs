// Every state of the app that the move to the library can touch. Each one begins on a fresh page (app.mjs) and ends in a picture.
// Time stands: run(ms) moves it, so "opening" is the sheet at exactly 160 ms of its 320.
const sheet = async a => { await a.tap('#menu'); await a.run(400); };
const more = async a => { await sheet(a); await a.tap('#more'); await a.run(400); };
const mode = async (a, m) => { await a.tap(`#mode [data-mode=${m}]`); await a.run(400); };
const card = async (a, id) => { await mode(a, 'breathe'); await a.tap(`#needs [data-need=${id}]`); await a.run(3000); };
const play = async a => { await a.tap('#go'); await a.run(3000); };
const held = async (a, where, ms = 400) => { await a.down(where); await a.run(ms); };
const slide = async (a, where, part) => { await a.tap(where, [part, 0.5]); await a.run(400); };
const off = a => a.page.evaluate(() => document.querySelectorAll('#sheet .chips button, #moods button, #mode button').forEach((b, i) => { b.disabled = i % 2 === 1; }));
// the focus as a key gives it: with the mark
const focus = where => async a => { await a.key('Shift'); await a.page.focus(where); await a.run(400); };
const inSheet = where => async a => { await more(a); await focus(where)(a); };
const low = go => ({ low: true, go });
const PALETTES = ['lagoon', 'sunset', 'reef', 'aurora', 'dusk', 'deep', 'forest', 'sand', 'night'];

// on every screen
export const EVERY = {
  home: async () => {}, playing: play,
  'play-turning': async a => { await a.tap('#go'); await a.run(110); },
  paused: async a => { await play(a); await a.tap('#go'); await a.run(2000); },
  'mode-play': a => mode(a, 'play'), 'mode-slide': async a => { await more(a); await a.tap('#sPad button:nth-child(2)'); await a.tap('#done'); await a.run(400); await mode(a, 'play'); },
  'mode-sliding': async a => { await a.tap('#mode [data-mode=breathe]'); await a.run(140); },
  breathe: a => mode(a, 'breathe'), 'breathe-runs': a => card(a, 'panic'), 'breathe-night': a => card(a, 'sleep'),
  'breathe-done': async a => { await card(a, 'panic'); await a.run(5 * 60000 + 2000); await a.run(400); },
  'mood-chosen': async a => { await a.tap('#moods button:nth-child(3)'); await a.run(200); }, 'mood-after': async a => { await a.tap('#moods button:nth-child(3)'); await a.run(3000); },
  'pressed-mood': a => held(a, '#moods button:nth-child(3)'), 'pressed-mood-on': a => held(a, '#moods button:nth-child(1)'), 'pressed-mode': a => held(a, '#mode [data-mode=play]'),
  'pressed-go': a => held(a, '#go'), 'pressed-menu': a => held(a, '#menu'), 'pressing-go': a => held(a, '#go', 60),
  'released-go': async a => { await held(a, '#go'); await a.move([4, 300]); await a.up(); await a.run(80); },
  see: async a => { await play(a); await a.tap('#eye'); await a.run(1000); }, 'see-controls': async a => { await play(a); await a.tap('#eye'); await a.run(1000); await a.tap([4, 300]); await a.run(400); },
  'sheet-begins': a => a.tap('#menu'), 'sheet-opening': async a => { await a.tap('#menu'); await a.run(160); }, sheet,
  'sheet-closing': async a => { await sheet(a); await a.tap('#done'); await a.run(160); }, 'sheet-closed': async a => { await sheet(a); await a.tap('#done'); await a.run(400); },
  'sheet-done-pressed': async a => { await sheet(a); await held(a, '#done'); },
  'more-opening': async a => { await sheet(a); await a.tap('#more'); await a.run(160); }, more,
  'more-end': async a => { await more(a); await a.page.evaluate(() => { const s = document.querySelector('#sheet'); s.scrollTop = s.scrollHeight; }); },
  'more-closing': async a => { await more(a); await a.tap('#more'); await a.run(100); }, 'more-closed': async a => { await more(a); await a.tap('#more'); await a.run(400); },
  'more-pressed': async a => { await sheet(a); await held(a, '#more'); }, 'more-pressed-open': async a => { await more(a); await held(a, '#more'); },
  'sheet-over-play': async a => { await play(a); await sheet(a); },
  'chip-pressed': async a => { await more(a); await held(a, '#sEnd button:nth-child(3)'); }, 'chip-sweep': async a => { await more(a); await a.tap('#sEnd button:nth-child(3)'); await a.run(160); },
  'chip-chosen': async a => { await more(a); await a.tap('#sEnd button:nth-child(3)'); await a.run(500); },
  'sounds-none': async a => { await sheet(a); await a.tap('#amb button:nth-child(1)'); await a.tap('#amb button:nth-child(5)'); await a.run(500); },
  'sounds-all': async a => { await sheet(a); for (const n of [2, 3, 4, 6]) await a.tap(`#amb button:nth-child(${n})`); await a.run(500); },
  'colour-pressed': async a => { await sheet(a); await held(a, '#sColour button:nth-child(3)'); }, 'colour-fading': async a => { await sheet(a); await a.tap('#sColour button:nth-child(3)'); await a.run(1000); },
  'scene-chosen': async a => { await sheet(a); await a.tap('#sScene button:nth-child(5)'); await a.run(500); },
  off: async a => { await more(a); await off(a); await a.run(400); },
  'slider-start': async a => { await sheet(a); await slide(a, '#bg', 0.001); await slide(a, '#rate', 0.001); }, 'slider-middle': async a => { await sheet(a); await slide(a, '#bg', 0.5); await slide(a, '#rate', 0.5); },
  'slider-end': async a => { await sheet(a); await slide(a, '#bg', 0.999); await slide(a, '#rate', 0.999); },
  'slider-grows': async a => { await sheet(a); await a.down('#bg', [0.7, 0.5]); await a.run(60); }, 'slider-held': async a => { await sheet(a); await a.down('#bg', [0.7, 0.5]); await a.run(400); },
  'slider-dragged': async a => { await sheet(a); await a.down('#rate', [0.3, 0.5]); await a.move('#rate', [0.6, 0.5]); await a.run(400); },
  'slider-released': async a => { await sheet(a); await a.down('#bg', [0.7, 0.5]); await a.run(400); await a.up(); await a.run(130); },
  'low-home': low(async () => {}), 'low-playing': low(play), 'low-sheet-opening': low(async a => { await a.tap('#menu'); await a.run(160); }), 'low-sheet': low(more),
  'low-sheet-closing': low(async a => { await sheet(a); await a.tap('#done'); await a.run(160); }), 'low-more-opening': low(async a => { await sheet(a); await a.tap('#more'); await a.run(160); }),
  'low-slider-held': low(async a => { await sheet(a); await a.down('#bg', [0.7, 0.5]); await a.run(400); }), 'low-pressed': low(a => held(a, '#go')), 'low-chip-pressed': low(async a => { await sheet(a); await held(a, '#sScene button:nth-child(3)'); }),
  'low-mode-sliding': low(async a => { await a.tap('#mode [data-mode=breathe]'); await a.run(140); }), 'low-breathe': low(a => card(a, 'panic')),
  // where the focus mark shows: one of each kind
  ...Object.fromEntries(Object.entries({ menu: '#menu', ding: '#ding', mood: '#moods button:nth-child(2)', 'mood-on': '#moods button:nth-child(1)', mode: '#mode [data-mode=play]', go: '#go' }).map(([k, s]) => [`focus-${k}`, focus(s)])),
  ...Object.fromEntries(Object.entries({ done: '#done', sound: '#amb button:nth-child(2)', slider: '#bg', next: '#next', colour: '#sColour button:nth-child(2)', 'colour-on': '#sColour button:nth-child(1)', more: '#more', chip: '#sEnd button:nth-child(2)' }).map(([k, s]) => [`focus-${k}`, inSheet(s)])),
};
// a palette changes no size: one phone is enough. The sheet shows the chips, the sliders and its own ground in it.
export const COLOURS = Object.fromEntries(PALETTES.flatMap(c => [[`palette-${c}`, { saved: { colour: c }, go: async () => {} }], [`palette-${c}-sheet`, { saved: { colour: c }, go: more }]]));
// a pointer that can hover: the app draws nothing for it today
export const DESK = { ...Object.fromEntries(['home', 'playing', 'breathe', 'sheet-opening', 'sheet', 'more', 'chip-chosen', 'slider-held', 'pressed-go', 'focus-menu', 'focus-chip', 'focus-slider'].map(k => [k, EVERY[k]])),
  'hover-mood': async a => { await a.move('#moods button:nth-child(3)'); await a.run(400); }, 'hover-mode': async a => { await a.move('#mode [data-mode=play]'); await a.run(400); }, 'hover-go': async a => { await a.move('#go'); await a.run(400); },
  'hover-chip': async a => { await sheet(a); await a.move('#sScene button:nth-child(3)'); await a.run(400); }, 'hover-more': async a => { await sheet(a); await a.move('#more'); await a.run(400); },
  'hover-slider': async a => { await sheet(a); await a.move('#bg', [0.7, 0.5]); await a.run(400); }, 'hover-done': async a => { await sheet(a); await a.move('#done'); await a.run(400); } };
export const STATES = { p360: EVERY, p390: { ...EVERY, ...COLOURS }, p412: EVERY, tablet: EVERY, desk: DESK };
