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
  'focus-menu': focus('#menu'), 'focus-go': focus('#go'), 'focus-chip': inSheet('#sEnd button:nth-child(2)'), 'focus-slider': inSheet('#bg'),
};
// each control: pressed, under a pointer, with the focus mark. The way to it, and where it is
const none = async () => {}, breathe = a => mode(a, 'breathe'), runs = a => card(a, 'panic'), done = async a => { await runs(a); await a.run(5 * 60000 + 2000); await a.run(400); };
const CONTROLS = { menu: [none, '#menu'], eye: [none, '#eye'], ding: [none, '#ding'], field: [none, '#pan [data-n="3"]'], mood: [none, '#moods button:nth-child(2)'], 'mood-on': [none, '#moods button:nth-child(1)'], mode: [none, '#mode [data-mode=play]'], go: [none, '#go'],
  card: [breathe, '#needs button:nth-child(2)'], ring: [runs, '#gring'], again: [done, '#again'], done: [sheet, '#done'], sound: [sheet, '#amb button:nth-child(2)'], bg: [sheet, '#bg'], next: [sheet, '#next'], rate: [sheet, '#rate'],
  colour: [sheet, '#sColour button:nth-child(2)'], 'colour-on': [sheet, '#sColour button:nth-child(1)'], scene: [sheet, '#sScene button:nth-child(3)'], more: [sheet, '#more'], pad: [more, '#sPad button:nth-child(2)'], end: [more, '#sEnd button:nth-child(2)'], hide: [more, '#sHide button:nth-child(2)'] };
const every = (kind, act) => Object.fromEntries(Object.entries(CONTROLS).map(([k, [way, where]]) => [`${kind}-${k}`, async a => { await way(a); await act(a, where); await a.run(400); }]));
const FOCUS = every('focus', async (a, w) => { await a.key('Shift'); await a.page.focus(w); }), PRESSED = every('press', (a, w) => a.down(w)), HOVER = every('hover', (a, w) => a.move(w));
// what a person can ask of the system
const WISHES = { 'more-contrast': { media: { contrast: 'more' }, go: sheet }, 'forced-colours': { media: { forcedColors: 'active' }, go: sheet }, 'forced-colours-home': { media: { forcedColors: 'active' }, go: none },
  'see-low': { saved: { motion: 'low' }, go: EVERY.see } };
// a palette changes no size: one phone is enough. The sheet shows the chips, the sliders and its own ground in it.
export const COLOURS = Object.fromEntries(PALETTES.flatMap(c => [[`palette-${c}`, { saved: { colour: c }, go: async () => {} }], [`palette-${c}-sheet`, { saved: { colour: c }, go: more }]]));
// the smallest phone, and a phone on its side: what a short page does to each view
const some = names => Object.fromEntries(names.map(k => [k, EVERY[k]]));
const SMALL = some(['home', 'playing', 'mode-slide', 'breathe', 'breathe-runs', 'breathe-done', 'sheet-opening', 'sheet', 'more-end', 'slider-held', 'focus-chip']);
const DESK = { ...some(['home', 'playing', 'breathe', 'sheet-opening', 'sheet', 'more', 'chip-chosen', 'slider-held', 'pressed-go', 'focus-slider']), ...HOVER };
// the desktop layout at three more sizes (SPEC §11.7)
const WIDE = some(['home', 'mode-slide', 'breathe', 'breathe-runs', 'sheet', 'more-end']);
export const STATES = { p360: EVERY, p390: { ...EVERY, ...COLOURS, ...FOCUS, ...PRESSED, ...WISHES }, p412: EVERY, tablet: EVERY, desk: DESK, d1024: WIDE, d1440: WIDE, d1920: WIDE, p320: SMALL, land: SMALL };
// The gate (GATE_TIER=small) takes a picture of these alone: what the values do not hold (the canvas, a font file, a drawing, what lies over what).
// Without the tier each state has its picture.
export const PICTURES = ['home', 'playing', 'mode-slide', 'breathe-runs', 'breathe', 'see', 'see-low', 'see-controls', 'sheet-opening', 'sheet', 'more-end', 'more-opening', 'slider-held', 'chip-chosen', 'colour-fading', 'pressed-go', 'focus-chip', 'low-sheet']
  .map(n => `p390 ${n}`).concat('p360 more', 'p412 sheet', 'tablet home', 'tablet sheet', 'desk sheet', 'd1024 home', 'd1440 breathe', 'land breathe', 'p390 palette-sunset-sheet', 'p390 palette-night');
/** The share of one machine: '2/3' is the second of three. Each item is in one share and in no other. */
export function share(list, part = '1/1') { const [, n, of] = /^([1-9]\d*)\/([1-9]\d*)$/.exec(part)?.map(Number) ?? []; if (!(n <= of)) throw new Error(`--part ${part}: not a share, as 1/2`); return list.filter((_, i) => i % of === n - 1); }
