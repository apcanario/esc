// Planted faults: a change of the app that a person could see or feel. `npm run front -- plant` puts each one in the app that
// the test serves (never on the disk) and looks if the record finds it. see: states to look at; feel: cases of behaviour.
const css = (from, to) => ({ 'style.css': t => t.replace(from, to) }), add = rule => ({ 'style.css': t => `${t}\n${rule}\n` });
const token = (from, to) => ({ 'tokens.css': t => t.replace(from, to) }), main = (from, to) => ({ 'engine/main.js': t => t.replace(from, to) });
export const PLANTS = [
  { name: 'a chip is 1 px higher', files: css('padding:12px 0;font-size', 'padding:12px 0 13px;font-size'), see: ['p390 home'] },
  { name: 'the vibration of the mode bar is 14 ms and not 15', files: { 'engine/haptic.js': t => t.replace('state: 15', 'state: 14') }, feel: ['mode:'] },
  { name: 'the sheet vibrates two times', files: main("buzz(open ? 'open' : 'close');", "buzz(open ? 'open' : 'close'); if (open) buzz('open');"), feel: ['sheet: the button'] },
  { name: 'the vibration comes before the note', files: main('touch(n, v); buzz(n === -1', 'buzz(n === -1'.replace('buzz', "buzz('note', v); touch(n, v); 0 && buzz")), feel: ['pan: a tap'] },
  { name: 'the sheet opens in 330 ms and not in 320', files: token('--time-state: 0.32s', '--time-state: 0.33s'), feel: ['sheet: the button'] },
  { name: 'the same, seen half way', files: token('--time-state: 0.32s', '--time-state: 0.33s'), see: ['p390 sheet-opening'] },
  { name: 'the thumb of a held slider grows to 1.16 and not to 1.15', files: css('.slider.held input::-webkit-slider-thumb{transform:scale(1.15)', '.slider.held input::-webkit-slider-thumb{transform:scale(1.16)'), see: ['p390 slider-held'] },
  { name: 'the pressed button sinks to .97', files: token('--press-scale: 0.96', '--press-scale: 0.97'), see: ['p390 pressed-go'] },
  { name: 'the focus mark of a chip is gone', files: add('.chips button:focus-visible{outline:0}'), see: ['p390 focus-chip'] },
  { name: 'a hover rule for a mouse', files: add('@media (hover:hover){.chips button:hover{border-color:#fff}}'), see: ['desk hover-mood'] },
  { name: 'a rule for wide screens alone', files: add('@media (min-width:700px){#sheet{padding-top:17px}}'), see: ['tablet sheet'] },
  { name: 'reduced motion slides the mode bar', files: css('.seg .thumb,#go .tri,#go .bars{transition:opacity', '#go .tri,#go .bars{transition:opacity'), see: ['p390 low-mode-sliding'] },
  { name: 'the thumb of a slider springs back in 300 ms', files: css('transition:transform var(--motion-release)}\ninput[type=range]::-moz', 'transition:transform 300ms}\ninput[type=range]::-moz'), feel: ['slider: a hold'] },
  { name: 'one palette colour, one step', files: { 'engine/theme.js': t => t.replace("'#5a4fa6'", "'#5a4fa7'") }, see: ['p390 palette-dusk'] },
  { name: 'the drawing of the eye', files: { 'index.html': t => t.replace('M2 12c2.6-4.4', 'M2 12c2.6-4.6') }, see: ['p390 home'] },
  { name: 'a scene draws another line', files: { 'engine/scenes/tide.js': t => t.replace(/lineWidth = /, 'lineWidth = 0.5 + ') }, see: ['p390 see'] },
  { name: 'Escape does nothing', files: main("e.key === 'Escape'", "e.key === 'Esc'"), feel: ['sheet: Escape closes'] },
  { name: 'a slider does not store its value', files: main('C.bg = v; save(C);', 'C.bg = v;'), feel: ['slider: a tap'] },
  { name: 'a sound does not change until play', files: main('applyAmb(1.5);', ''), feel: ['chips: sounds while'] },
  { name: 'the light over a chosen chip is gone', files: main('if (on && !was && ready) sweep(x);', ''), feel: ['chips: scene'] },
  { name: 'the focus goes out of the sheet', files: { 'lib/sheet.js': t => t.replace("e.key !== 'Tab'", 'true') }, feel: ['sheet: Tab from'] },
  { name: 'a second tap on the chosen one does not vibrate', files: main('[role=radio][aria-checked=true]', '[role=none]'), feel: ['chips: a second tap'] },
  // found by a fresh reader who tried to break the proof, and not seen before the repair
  { name: 'leaving Breathe does not end the card', files: main('stopNeed(); // Breathe always', '// Breathe always'), feel: ['breathe: a card, then another'] },
  { name: 'chips vibrate again after each opening', files: main('told(true);', "told(true); sheet.addEventListener('click', () => { if (sheet.n++) buzz('tap'); }); sheet.n ??= -2;"), feel: ['sheet: opened three'] },
  { name: 'the sheet forgets its place', files: main('{ sheet.scrollTop = y; }', '{}'), feel: ['sheet: the place'] },
  { name: 'fast taps on the mode bar are lost', files: main("S.mode = key(e, 'mode');", "if (Date.now() - (S.at ?? 0) < 350) return e.preventDefault(); S.at = Date.now(); S.mode = key(e, 'mode');"), feel: ['fast:'] },
  { name: 'a phone on its side has no way out of the sheet', files: add('@media (max-height:500px){#done{display:none}}'), see: ['land sheet'] },
  { name: 'the focus mark of the ring is gone', files: add('#gring:focus-visible{outline:0}'), see: ['p390 focus-ring'] },
  { name: 'a pressed sound chip sinks too far', files: add('#amb button.down{scale:.7}'), see: ['p390 press-sound'] },
  { name: 'the page of the site starts from the root of the host', files: { 'index.html': t => t.replace('src="engine', 'src="/engine') }, feel: ['mode:'], breaks: true },
  { name: 'an error at the start', files: main(' ready = true;', " ready = true; setTimeout(() => { console.error('x'); }, 5);"), feel: ['mode:'] },
];
