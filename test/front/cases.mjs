// What each control does today: a tap, a hold, a drag, Escape, Tab and the arrow keys; which vibration, when and how often;
// what is stored; what moves, for how long. record/behaviour.txt is the answer of the app, one block for each case.
// A case with `fault` shows a fault of today. A later session that repairs it changes the block and takes the word away.
import { createHash } from 'node:crypto';
import { open, pool } from './app.mjs';

const nth = (row, n) => `${row} button:nth-child(${n})`;
const openSheet = r => r.tap('#menu'), openMore = async r => { await r.tap('#menu'); await r.tap('#more'); };
const each = (row, n) => async r => { await openMore(r); for (let i = 1; i <= n; i++) await r.tap(nth(row, i)); };
const tabs = (n, k = 'Tab') => async r => { for (let i = 0; i < n; i++) await r.key(k, 0); };
// a browser that puts the values of before a reload back into the sliders (Firefox; Chromium does not do it): at 'readystatechange' the page is read and the
// app has not begun, at 'DOMContentLoaded' it has
const back = when => `document.addEventListener('${when}', () => { for (const [s, v] of [['#rate', 80], ['#bg', 20]]) document.querySelector(s).value = v; }, { once: true });`;

// a browser that lets the audio begin only when a finger has lifted (Chrome on a phone): resume() waits until one that is allowed
const locked = `{ const Real = window.AudioContext, waits = []; let free = false; for (const k of ['pointerup', 'touchend']) addEventListener(k, () => { free = true; }, true);
  window.AudioContext = class extends Real { constructor(...a) { super(...a); if (!free) this.state = 'suspended'; }
    async resume() { if (!free) return new Promise(done => { waits.push(done); }); await super.resume(); waits.splice(0).forEach(done => done()); } }; }`;
// a phone call: the system takes the audio, its clock stands, and only a wake that the app asks for brings it back
const taken = `{ const Real = window.AudioContext; window.AudioContext = class extends Real { constructor(...a) { super(...a); window.__take = () => { this.state = 'suspended'; window.__still.call(true); }; }
    async resume() { window.__still.call(false); await super.resume(); } }; }`;

export const CASES = [
  // ---- the home screen ----
  { name: 'mood: a tap on each', go: async r => { for (const n of [2, 3, 4, 5, 6, 1, 1]) await r.tap(nth('#moods', n)); } },
  { name: 'mood: a tap while the music plays', go: async r => { await r.tap('#go'); await r.tap(nth('#moods', 4)); await r.tap(nth('#moods', 4)); } },
  { name: 'mode: a tap on each, and on the chosen one', go: async r => { for (const m of ['play', 'play', 'breathe', 'listen', 'listen']) await r.tap(`#mode [data-mode=${m}]`); } },
  { name: 'play: on, off, on', go: async r => { await r.tap('#go'); await r.tap('#go'); await r.wait(2000); await r.tap('#go'); } },
  { name: 'pan: a tap on a field, on the ding, between them', go: async r => { await r.tap('#pan [data-n="3"]'); await r.tap('#ding'); await r.tap('#pan', [0.5, 0.3]); } },
  { name: 'pan: the first touch of a page, the audio waits for the finger to lift', script: locked, sleep: true, go: async r => { await r.tap('#pan [data-n="3"]'); await r.tap('#pan [data-n="4"]'); } },
  { name: 'pan: the first touch of a page is a slide over three fields', script: locked, sleep: true, go: async r => { await r.drag('#pan [data-n="2"]', [[0.5, 0.5]]); await r.wait(300); for (const n of [4, 6]) { await r.drag(`#pan [data-n="${n}"]`, [[0.5, 0.5]], true); await r.wait(200); } await r.up(); } },
  { name: 'pan: the first touch of a page is two fingers', script: locked, sleep: true, go: r => r.two('#pan [data-n="2"]', '#pan [data-n="5"]') },
  { name: 'pan: Slide, tapped right after Play', go: async r => { await openMore(r); await r.tap(nth('#sPad', 2)); await r.tap('#done'); await r.tap('#mode [data-mode=play]', undefined, 60); await r.tap('#slide [data-value="3"]'); } },
  { name: 'pan: tapped right after Breathe, a card fades over it', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#mode [data-mode=play]', undefined, 100); await r.tap('#pan [data-n="3"]'); } },
  { name: 'pan: tapped right after a card, the ring fades over it', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=calm]'); await r.tap('#mode [data-mode=listen]', undefined, 100); await r.tap('#ding'); } },
  { name: 'pan: tapped right after the slide view, which fades over it', go: async r => { await openMore(r); await r.tap(nth('#sPad', 2)); await r.tap('#done'); await r.tap('#mode [data-mode=play]'); await r.tap('#mode [data-mode=listen]', undefined, 100); await r.tap('#pan [data-n="3"]'); } },
  { name: 'pan: Slide, a finger over the bands', go: async r => { await openMore(r); await r.tap(nth('#sPad', 2)); await r.tap('#done'); await r.tap('#mode [data-mode=play]'); await r.drag('#slide', [[0.5, 0.05], [0.5, 0.15], [0.5, 0.17], [0.5, 0.3], [0.5, 0.95]]); await r.up(); } },
  { name: 'breathe: a card, its phases, the ring stops it', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=panic]'); await r.wait(9000); await r.tap('#gring'); } },
  { name: 'breathe: a double tap on a card starts it, one on the ring stops it', go: async r => { await r.tap('#mode [data-mode=breathe]'); for (const s of ['#needs [data-need=calm]', '#gring']) { const at = await r.place(s); await r.tap(s, undefined, 120); await r.at([at[0] + 4, at[1] - 3]); } } },
  { name: 'breathe: to the end, then again', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=calm]'); await r.wait(5 * 60000 + 1000); await r.tap('#again'); } },
  { name: 'breathe: Sleep, to the end', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=sleep]'); await r.wait(9.5 * 60000); await r.wait(40000); } },
  { name: 'see: the eye, a tap, a wait, the eye', go: async r => { await r.tap('#eye'); await r.at([5, 300]); await r.wait(5100); await r.at([5, 300]); await r.at([5, 300]); await r.at([5, 300]); await r.tap('#eye'); } },
  { name: 'see: the touch that brings the controls back presses nothing', go: async r => { await r.tap('#go'); const at = []; for (const s of ['#go', '#mode [data-mode=play]', '#mode [data-mode=listen]', '#menu', '#eye']) at.push(await r.place(s)); for (const xy of at) { await r.tap('#eye'); await r.at(xy); await r.tap('#eye'); } } },
  { name: 'see: with a card, a tap on the ring brings the controls back, the next one stops the card', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=panic]'); await r.tap('#eye'); await r.tap('#gring'); await r.tap('#gring'); } },
  { name: 'see: a finger that stays on the pan keeps the controls', go: async r => { await r.tap('#eye'); await r.at([5, 300]); await r.down('#pan [data-n="2"]', 5100); await r.drag('#pan [data-n="4"]', [[0.5, 0.5]], true); await r.up(); await r.wait(4700); await r.wait(400); } },
  { name: 'see: with the sheet open the controls stay', go: async r => { await r.tap('#eye'); await r.at([5, 300]); await openSheet(r); await r.wait(5100); await r.tap('#done'); await r.wait(5100); } },
  { name: 'see: a keyboard gets out', screen: 'desk', go: async r => { await r.focus('#eye'); for (const k of ['Enter', 'Escape', 'Tab', 'Enter', 'Space']) await r.key(k); } },
  { name: 'see: a key brings the controls back, Enter on the eye leaves See', screen: 'desk', go: async r => { await r.focus('#eye'); await r.key('Enter'); await r.key('a'); await r.wait(5100); await r.key('Enter'); await r.key('Enter'); await r.key('Shift'); await r.key('Enter'); } },
  { name: 'see: a tap on the sheet and on its scrim keeps the controls', go: async r => { await r.tap('#eye'); await r.at([5, 300]); await openSheet(r); await r.tap('#sheetTitle'); await r.at([195, 30]); await r.wait(5100); } },
  { name: 'breathe: a card, then another mode, then back', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=unwind]'); await r.wait(5000); await r.tap('#mode [data-mode=listen]'); await r.tap('#mode [data-mode=breathe]'); } },
  { name: 'breathe: a card, then a tap on Breathe', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=calm]'); await r.tap('#mode [data-mode=breathe]'); } },
  { name: 'breathe: a card, paused and played again', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=panic]'); await r.wait(20000); await r.tap('#go'); await r.wait(3000); await r.tap('#go'); await r.wait(5000); } },
  { name: 'play: paused, and played after half a second', go: async r => { await r.tap('#go'); await r.wait(2000); await r.tap('#go', undefined, 500); await r.tap('#go'); await r.wait(3000); } },
  { name: 'play: a note on the pan half a second after pause', sleep: true, go: async r => { await r.tap('#go'); await r.tap('#go', undefined, 500); await r.tap('#pan [data-n="3"]'); await r.wait(2000); } },
  { name: 'play: notes on the pan 0.1 s and 1.4 s after pause, then play', sleep: true, go: async r => { await r.tap('#go'); await r.wait(2000); await r.tap('#go', undefined, 100); await r.tap('#pan [data-n="3"]', undefined, 1300); await r.tap('#pan [data-n="5"]'); await r.wait(2000); await r.tap('#go'); await r.wait(1000); await r.tap('#go'); await r.wait(2000); } },
  { name: 'play: a note on the pan three seconds after pause', sleep: true, go: async r => { await r.tap('#go'); await r.tap('#go'); await r.wait(3000); await r.tap('#pan [data-n="3"]'); await r.wait(2000); } },
  { name: 'play: pause, play, and pause again within 1.5 s: the last fade ends', sleep: true, go: async r => { await r.tap('#go'); await r.wait(2000); await r.tap('#go', undefined, 500); await r.tap('#go', undefined, 700); await r.tap('#go', undefined, 100); await r.wait(400); await r.wait(900); await r.wait(200); } },
  { name: 'play: a phone call takes the audio, the first tap brings the music back', script: taken, sleep: true, go: async r => { await r.tap('#go'); await r.wait(2000); await r.taken(); await r.wait(3000); await r.tap('#go'); await r.wait(2000); await r.tap('#go'); } },
  { name: 'play: what its button is called', go: async r => { await r.names('#go'); await r.tap('#go'); await r.names('#go'); await r.tap('#go'); await r.names('#go'); } },
  { name: 'play: the page comes back into view', go: async r => { await r.tap('#go'); await r.seen(); } },
  { name: 'pan: a finger slides from field to field, and from the shell into a field', go: async r => { await r.tap('#mode [data-mode=play]'); await r.drag('#pan [data-n="2"]', [[0.5, 0.5], [0.9, 0.5]]); await r.drag('#ding', [[0.5, 0.5]], true); await r.drag('#pan', [[0.5, 0.3]], true); await r.drag('#ding', [[0.5, 0.5]], true); await r.drag('#pan [data-n="5"]', [[0.5, 0.5]], true); await r.up(); await r.drag('#pan', [[0.5, 0.3]]); await r.drag('#pan [data-n="7"]', [[0.5, 0.5]], true); await r.up(); } },
  { name: 'pan: the keys', screen: 'desk', go: async r => { await r.focus('#ding'); for (const k of ['Enter', 'ArrowRight', 'Space', 'ArrowUp', 'Home', 'End', 'ArrowLeft', 'Tab']) await r.key(k); } },
  { name: 'pan: Slide, the keys', screen: 'desk', go: async r => { await openMore(r); await r.tap(nth('#sPad', 2)); await r.tap('#done'); await r.tap('#mode [data-mode=play]'); await r.focus('#slide [data-value="7"]');
    for (const k of ['Enter', 'ArrowDown', 'Space', 'Home', 'Enter', 'End', 'Tab']) await r.key(k); } },
  // ---- the desktop layout (SPEC §11.7), by mouse and by keys: a pan that is larger, the controls on two equal halves ----
  ...['d1024', 'd1440', 'd1920', 'desk'].flatMap(screen => [
    { name: `desktop: ${screen}, each view`, screen, go: async r => {
      for (const n of [1, 2, 3, 4, 5, 6]) { await r.tap(nth('#moods', n)); await r.grid(`mood ${n}`); } await openSheet(r); await r.grid('the settings'); await r.tap('#more'); await r.grid('More'); await r.tap(nth('#sPad', 2)); await r.tap('#done');
      await r.tap('#mode [data-mode=play]'); await r.grid('the slide view'); await r.tap('#mode [data-mode=breathe]'); await r.grid('the cards'); await r.apart(); await r.tap('#needs [data-need=panic]'); await r.wait(3000); await r.grid('a card runs'); } },
    { name: `desktop: ${screen}, what a finger holds or drags, by mouse`, screen, go: async r => {
      await r.drag('#pan [data-n="3"]', [[0.5, 0.5]]); await r.drag('#ding', [[0.5, 0.5]], true); await r.drag('#pan [data-n="4"]', [[0.5, 0.5]], true); await r.up();
      await openMore(r); await r.drag('#bg', [[0.7, 0.5], [0.4, 0.5]]); await r.up(); await r.tap(nth('#sPad', 2)); await r.tap('#done'); await r.tap('#mode [data-mode=play]'); await r.drag('#slide', [[0.5, 0.05], [0.5, 0.17], [0.5, 0.95]]); await r.up(); await r.button('#slide [data-value="3"]', 'right');
      await r.tap('#eye'); await r.tap('#stage'); await r.tap('#eye'); } },
  ]),
  { name: 'desktop: where it begins', screen: 'desk', go: async r => { for (const [w, h] of [[899, 800], [900, 800], [900, 560], [900, 559], [915, 412], [900, 1000]]) { await r.turn(w, h); await r.layout(); } for (const [w, h] of [[900, 560], [900, 640], [960, 640], [900, 1000]]) { await r.turn(w, h); for (const n of [1, 2, 3, 4, 5, 6]) { await r.tap(nth('#moods', n)); await r.grid(`${w} x ${h}, mood ${n}`); } } await r.turn(900, 560); await r.tap('#mode [data-mode=breathe]'); await r.grid('900 x 560, the cards'); await r.apart(); } },
  { name: 'pan: two fingers', go: async r => { await r.two('#pan [data-n="2"]', '#pan [data-n="5"]'); } },
  { name: 'fast: two taps in 0.1 s on moods, modes and chips', go: async r => { for (const [x, y] of [[nth('#moods', 2), nth('#moods', 3)], ['#mode [data-mode=play]', '#mode [data-mode=breathe]']]) { await r.tap(x, undefined, 100); await r.tap(y); } await openSheet(r); await r.tap(nth('#sScene', 2), undefined, 100); await r.tap(nth('#sScene', 3), undefined, 100); await r.tap(nth('#amb', 1), undefined, 50); await r.tap(nth('#amb', 1)); } },
  { name: 'click: with no finger and no key, as a screen reader does it', go: async r => { for (const s of [nth('#moods', 2), '#mode [data-mode=play]', '#menu', nth('#sScene', 2), nth('#amb', 1), '#more', nth('#sEnd', 2), '#done', '#eye']) await r.click(s); } },
  // ---- the sheet ----
  { name: 'sheet: the button opens it, done closes it', go: async r => { await openSheet(r); await r.tap('#done'); } },
  { name: 'sheet: a tap on the scrim closes it', go: async r => { await openSheet(r); await r.at([195, 30]); } },
  { name: 'sheet: a tap where its button is closes it, by the scrim', go: async r => { const at = await r.place('#menu'); await openSheet(r); await r.at(at); await r.at(at); } },
  { name: 'sheet: Escape closes it, one time', go: async r => { await openSheet(r); await r.key('Escape'); await r.key('Escape'); } },
  { name: 'sheet: Escape with the focus on a chip, a range, More', go: async r => { for (const s of [nth('#sScene', 2), '#rate', '#more']) { await openSheet(r); await r.focus(s); await r.key('Escape'); } } },
  { name: 'sheet: closed while it opens, opened while it closes', go: async r => { await r.tap('#menu', undefined, 100); await r.key('Escape', 100); await r.tap('#menu'); } },
  { name: 'sheet: a second tap where done was, a card is under it', go: async r => { await r.tap('#mode [data-mode=breathe]'); await openSheet(r); const at = await r.place('#done'); await r.tap('#done', undefined, 100); await r.at([at[0], at[1] + 20]); await r.at([at[0], at[1] + 90]); } },
  { name: 'sheet: a double tap on the scrim, the settings button and the eye are under it', go: async r => { for (const s of ['#menu', '#eye']) { const at = await r.place(s); await openSheet(r); await r.at(at, 120); await r.at(at); } } },
  { name: 'sheet: a double tap on its button opens it', go: async r => { const at = await r.place('#menu'); await r.tap('#menu', undefined, 120); await r.at(at); } },
  { name: 'sheet: a card is tapped right after the scrim', go: async r => { await r.tap('#mode [data-mode=breathe]'); await openSheet(r); await r.tap('#done'); await openSheet(r); await r.at([195, 20], 100); await r.at([342, 202]); } },
  { name: 'sheet: a tap on the play button while it closes', go: async r => { await openSheet(r); await r.tap('#done', undefined, 100); await r.tap('#go'); } },
  { name: 'sheet: a press in it that ends on the scrim', go: async r => { await openSheet(r); await r.drag('#sheetTitle', [[0.5, 0.5], [0.5, -4]]); await r.up(); } },
  { name: 'sheet: a press on the scrim that ends in it', go: async r => { await openSheet(r); await r.drag('#sheetTitle', [[0.5, -4], [0.5, 0.5]]); await r.up(); } },
  { name: 'sheet: a finger that moves up on a chip scrolls and chooses nothing', go: async r => { await openMore(r); await r.drag(nth('#sEnd', 3), [[0.5, 0.5], [0.5, 0], [0.5, -1], [0.5, -2], [0.5, -4]]); await r.up(); } },
  { name: 'sheet: More stays open and the place stays when it opens again', go: async r => { await openMore(r); await r.tap('#done'); await openSheet(r); } },
  { name: 'sheet: the place in it after Escape and a new opening', go: async r => { await openMore(r); await r.scroll(300); await r.key('Escape'); await openSheet(r); } },
  { name: 'sheet: a finger that moves up on the words scrolls', go: async r => { await openMore(r); await r.scroll(0); await r.drag('#sheet h3', [[0.5, 0.5], [0.5, -1], [0.5, -3], [0.5, -6]]); await r.up(); } },
  { name: 'sheet: the wheel of a mouse', screen: 'desk', go: async r => { await openMore(r); await r.scroll(0); await r.wheel('#sheetTitle', 200); } },
  { name: 'sheet: a phone that turns while it is open', go: async r => { await openSheet(r); await r.turn(844, 390); await r.tap('#done'); await r.turn(390, 844); } },
  { name: 'sheet: opened three times, then each kind of control', go: async r => { for (let i = 0; i < 3; i++) { await openSheet(r); await r.key('Escape'); } await openSheet(r); await r.tap(nth('#sScene', 2)); await r.tap(nth('#amb', 1)); await r.tap('#bg', [0.3, 0.5]); await r.tap('#more'); await r.tap(nth('#sEnd', 2)); await r.tap('#done'); await r.tap(nth('#moods', 2)); await r.tap('#mode [data-mode=play]'); await r.tree(); } },
  { name: 'sheet: the other buttons of a mouse', screen: 'desk', go: async r => { await openSheet(r); for (const k of ['middle', 'right']) await r.button(nth('#sScene', 2), k); } },
  { name: 'sheet: Tab from the last control', go: async r => { await openSheet(r); await r.focus('#more'); await tabs(4)(r); } },
  { name: 'sheet: Shift+Tab from the first control', go: async r => { await openSheet(r); await tabs(3, 'Shift+Tab')(r); } },
  { name: 'sheet: Enter on a control behind it', go: async r => { await openSheet(r); await tabs(1, 'Shift+Tab')(r); await r.leaves(() => r.key('Enter')); } },
  { name: 'sheet: the privacy policy, a tap, the music plays on', go: async r => { await r.tap('#go'); await openSheet(r); await r.leaves(() => r.tap('#privacy')); } },
  { name: 'sheet: the privacy policy, held', go: async r => { await openSheet(r); await r.down('#privacy'); await r.cancel(); } },
  // ---- the chips of the sheet: one tap on each value ----
  { name: 'chips: sounds, each off and on', go: async r => { await openSheet(r); for (const n of [1, 1, 2, 3, 4, 5, 6]) await r.tap(nth('#amb', n)); } },
  { name: 'chips: sounds while the music plays', go: async r => { await r.tap('#go'); await openSheet(r); await r.tap(nth('#amb', 1)); await r.tap(nth('#amb', 3)); } },
  { name: 'chips: colour', go: each('#sColour', 10) }, { name: 'chips: scene', go: each('#sScene', 7) }, { name: 'chips: pad', go: each('#sPad', 2) },
  { name: 'chips: haptics', go: each('#sHaptics', 3) }, { name: 'chips: stop after', go: each('#sEnd', 5) }, { name: 'chips: play starts', go: each('#sStart', 3) },
  { name: 'chips: motion', go: each('#sMotion', 2) }, { name: 'chips: auto-hide', go: each('#sHide', 2) },
  { name: 'chips: a second tap on the chosen one', go: async r => { await openMore(r); await r.tap(nth('#sEnd', 2)); await r.tap(nth('#sEnd', 2)); } },
  { name: 'chips: one that is off (disabled)', go: async r => { await openMore(r); await r.off(nth('#sEnd', 3)); await r.tap(nth('#sEnd', 3)); await r.tap(nth('#sEnd', 4)); } },
  { name: 'chips: a hold, then the finger leaves it', go: async r => { await openMore(r); await r.down(nth('#sScene', 6)); await r.drag(nth('#sScene', 6), [[0.5, 0.5], [2.5, 0.5]], true); await r.up(); } },
  { name: 'chips: a hold of 0.7 s with a finger, then the release', go: async r => { await openMore(r); await r.press(nth('#sEnd', 3), 700); } },
  { name: 'chips: a tap in the gap between two', go: async r => { await openSheet(r); await r.tap(nth('#sScene', 2), [1.03, 0.5]); } },
  { name: 'chips: a hold of 2 s with a mouse, then the release', screen: 'desk', go: async r => { await openMore(r); await r.down(nth('#sEnd', 3), 2000); await r.up(); } },
  // ---- the keys (a desk, or a phone with a keyboard) ----
  { name: 'keys: Tab over the home screen', screen: 'desk', go: tabs(21) },
  { name: 'keys: Tab over the sheet, More open', screen: 'desk', go: async r => { await openMore(r); await r.focus('#done'); await tabs(46)(r); } },
  { name: 'keys: arrows on a row of chips', screen: 'desk', go: async r => { await openSheet(r); await r.focus(nth('#sScene', 1)); for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'End', 'Home']) await r.key(k); } },
  { name: 'keys: arrows on the moods', screen: 'desk', go: async r => { await r.focus(nth('#moods', 1)); for (const k of ['ArrowRight', 'ArrowDown', 'End']) await r.key(k); } },
  { name: 'keys: arrows on the mode bar', screen: 'desk', go: async r => { await r.focus('#mode [data-mode=listen]'); for (const k of ['ArrowRight', 'ArrowLeft', 'End']) await r.key(k); } },
  { name: 'keys: Enter and Space on a chip, a sound, a mode', screen: 'desk', go: async r => { await r.focus('#mode [data-mode=play]'); await r.key('Enter'); await openSheet(r); await r.focus(nth('#sScene', 3)); await r.key('Enter'); await r.focus(nth('#sScene', 4)); await r.key('Space'); await r.focus(nth('#amb', 2)); await r.key('Space'); } },
  { name: 'keys: Enter and Space on More, the button of the sheet and done', screen: 'desk', go: async r => { await r.focus('#menu'); await r.key('Enter'); await r.focus('#more'); await r.key('Enter'); await r.key('Space'); await r.focus('#done'); await r.key('Space'); } },
  { name: 'keys: Enter on a tone field', screen: 'desk', go: async r => { await r.focus('#ding'); await r.key('Enter'); await r.key('Space'); } },
  // ---- More ----
  { name: 'more: a tap opens it, a tap closes it', go: async r => { await openSheet(r); await r.tap('#more'); await r.tap('#more'); } },
  { name: 'more: opened again while it closes', go: async r => { await openMore(r); await r.tap('#more', undefined, 100); await r.tap('#more'); } },
  { name: 'more: a double tap, a chip comes under the finger', go: async r => { await openMore(r); await r.tap('#more'); await r.scroll(0); const at = await r.place('#more'); await r.at(at, 260); await r.at(at); } },
  { name: 'more: a double tap when it is open, a slider comes under the finger', screen: 'p390', saved: { bg: 90 }, go: async r => { for (const [gap, hold] of [[260, 0], [140, 100]]) { await openMore(r); await r.scroll(326); const at = await r.place('#more'); await r.at(at, gap); await r.down(at, hold); await r.up(); await r.tap('#done'); await r.tap('#menu'); await r.tap('#done'); } } },
  { name: 'sheet: done, then at once the eye, on its side', screen: 'land', go: async r => { await openSheet(r); await r.tap('#done', undefined, 150); await r.tap('#eye'); } },
  { name: 'more: opened again while it closes, then closed', go: async r => { await openMore(r); await r.tap('#more', undefined, 100); await r.tap('#more', undefined, 100); await r.tap('#more'); await r.wait(1000); } },
  // ---- the size of a target, and what lies on what ----
  { name: 'targets: the home screen', go: r => r.targets(['#menu', '#eye', '#moods button', '#mode button', '#go']) },
  { name: 'targets: the home screen on its side', screen: 'land', go: r => r.targets(['#menu', '#eye', '#moods button', '#mode button', '#go']) },
  { name: 'targets: the sheet', go: async r => { await openMore(r); await r.targets(['#done', '#amb button', '#next', '#sColour button', '#sScene button', '#more', '#sPad button', '#sHaptics button', '#sEnd button', '#sStart button', '#sMotion button', '#sHide button', '#privacy']); } },
  { name: 'targets: again', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tap('#needs [data-need=panic]'); await r.wait(5 * 60000 + 1000); await r.targets(['#again']); } },
  { name: 'targets: a tap 5 px beside done, next and a chip', go: async r => { await openSheet(r); for (const [s, y] of [[nth('#sScene', 2), -5], [nth('#amb', 3), 4], ['#next', -5], ['#done', -5]]) { const [x, mid] = await r.place(s), h = await r.high(s); await r.at([x, mid + Math.sign(y) * h / 2 + y]); } } },
  ...['p390', 'p320', 'land'].map(screen => ({ name: `breathe: the four cards apart, ${screen}`, screen, go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.apart(); } })),
  { name: 'breathe: the four cards apart, a low phone on its side', screen: 'land', go: async r => { await r.turn(915, 332); await r.tap('#mode [data-mode=breathe]'); await r.apart(); await r.turn(568, 320); await r.apart(); await r.tap('#needs [data-need=sleep]'); } },
  // ---- the sliders ----
  { name: 'slider: a tap on the track', go: async r => { await openSheet(r); await r.tap('#bg', [0.15, 0.5]); await r.tap('#rate', [0.8, 0.5]); } },
  { name: 'slider: a drag from end to end and back', go: async r => { await openSheet(r); await r.drag('#bg', [0.7, 0.8, 0.9, 1.2, 0.5, 0.2, -0.2, 0.02].map(x => [x, 0.5])); await r.up(); } },
  { name: 'slider: a drag inside one tenth', go: async r => { await openSheet(r); await r.drag('#rate', [0.32, 0.34, 0.36, 0.33].map(x => [x, 0.5])); await r.up(); } },
  { name: 'slider: a hold with no move', go: async r => { await openSheet(r); await r.down('#bg', 1000, [0.7, 0.5]); await r.up(); } },
  { name: 'slider: a drag while the music plays', go: async r => { await r.tap('#go'); await openSheet(r); await r.drag('#bg', [0.7, 0.4].map(x => [x, 0.5])); await r.up(); await r.drag('#rate', [0.3, 0.9].map(x => [x, 0.5])); await r.up(); } },
  { name: 'slider: the finger is taken away by the system', go: async r => { await openSheet(r); await r.drag('#bg', [0.7, 0.6].map(x => [x, 0.5])); await r.cancel(); } },
  { name: 'slider: the keys', screen: 'desk', go: async r => { await openSheet(r); await r.focus('#rate'); for (const k of ['ArrowRight', 'ArrowUp', 'ArrowLeft', 'PageUp', 'PageDown', 'End', 'Home', 'ArrowLeft']) await r.key(k); for (let i = 0; i < 11; i++) await r.key('ArrowRight', 0); } },
  { name: 'slider: a drag with a mouse, then a key', screen: 'desk', go: async r => { await openSheet(r); await r.drag('#rate', [0.3, 0.5].map(x => [x, 0.5])); await r.up(); await r.key('ArrowRight'); } },
  { name: 'slider: the word at each value', go: async r => { await openSheet(r); await r.words('#bg', '#bgWord'); await r.words('#rate', '#rateWord'); } },
  { name: 'slider: the browser puts old values back before the script', script: back('readystatechange'), go: async r => { await openSheet(r); await r.wait(0); } },
  { name: 'slider: the browser puts old values back after the script', script: back('DOMContentLoaded'), go: async r => { await openSheet(r); await r.wait(0); } },
  { name: 'next: a tap, silent and with music', go: async r => { await openSheet(r); await r.tap('#next'); await r.tap('#done'); await r.tap('#go'); await openSheet(r); await r.tap('#next'); await r.wait(10000); } },
  // ---- what a setting does later ----
  { name: 'later: haptics light, then off, on each kind of control', go: async r => { for (const n of [2, 1]) { await openMore(r); await r.tap(nth('#sHaptics', n)); await r.tap('#more'); await r.tap(nth('#amb', 2)); await r.tap('#bg', [0.2 * n, 0.5]); await r.tap('#done'); await r.tap('#go'); await r.tap('#go'); await r.tap('#mode [data-mode=play]'); await r.tap('#ding'); await r.tap('#pan [data-n="2"]'); await r.tap('#mode [data-mode=listen]'); } } },
  { name: 'later: play starts Breathe', saved: { start: 'breathe' }, go: r => r.tap('#go') }, { name: 'later: play starts See', saved: { start: 'see' }, go: r => r.tap('#go') },
  { name: 'later: stop after 10 min', saved: { end: 10 }, go: async r => { await r.tap('#go'); await r.wait(585000); await r.wait(20000); } },
  { name: 'later: stop after, chosen while the music plays', go: async r => { await r.tap('#go'); await openMore(r); await r.tap(nth('#sEnd', 2)); await r.wait(595000); await r.tap(nth('#sEnd', 1)); await r.wait(30000); } },
  { name: 'later: auto-hide off', saved: { autohide: false }, go: async r => { await r.tap('#eye'); await r.at([5, 300]); await r.wait(5100); } },
  { name: 'later: the settings after a reload', go: async r => { await openMore(r); for (const s of [nth('#sColour', 4), nth('#sScene', 3), nth('#sHaptics', 2), nth('#sEnd', 4), nth('#sPad', 2), nth('#amb', 2)]) await r.tap(s); await r.tap('#bg', [0.4, 0.5]); await r.reload(); } },
  { name: 'later: old and wrong values in the storage', saved: { scene: 'dunes', colour: 'pink', bg: 300, end: '10' }, go: async r => { await r.wait(0); await openMore(r); await r.tap(nth('#sEnd', 3)); } },
  { name: 'later: motion low, notes and See', saved: { motion: 'low' }, go: async r => { await r.tap('#go'); await r.tap('#eye'); await r.wait(3000); } },
  { name: 'low motion: the sheet, More, a chip, a mode', low: true, go: async r => { await r.tap('#mode [data-mode=play]'); await openMore(r); await r.tap(nth('#sEnd', 2)); await r.tap('#more'); await r.tap('#done'); } },
  // ---- what a screen reader is told ----
  { name: 'names: the home screen', go: r => r.tree() },
  { name: 'names: the tone fields in each mood', go: async r => { for (let n = 1; n <= 6; n++) { await r.tap(nth('#moods', n)); await r.names('#pan button'); } } },
  { name: 'names: the sheet', go: async r => { await openMore(r); await r.tree(); } },
  { name: 'names: the cards and the ring', go: async r => { await r.tap('#mode [data-mode=breathe]'); await r.tree(); await r.tap('#needs [data-need=panic]'); await r.tree(); } },
];

// The effects that main.js runs by hand, by name. One that is not exactly this one is written in full.
// Runs in the page: what is wrong with the desktop layout as it stands now
function grid() {
  const $ = s => document.querySelector(s), box = x => x.getBoundingClientRect(), seen = x => x.checkVisibility({ visibilityProperty: true, opacityProperty: true }), sheet = $('#sheet'), open = sheet.open, faults = [], near = (p, q) => Math.abs(p - q) <= 0.5;
  const say = (ok, text) => { if (!ok) faults.push(text); }, name = x => x.id || x.ariaLabel || x.textContent.trim();
  const texts = [], walk = document.createTreeWalker(open ? sheet : document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.data.trim() && seen(n.parentElement) && !n.parentElement.closest('script')) texts.push(n);
  for (const n of texts) { const x = n.parentElement, r = document.createRange(); r.selectNodeContents(n); const w = r.getBoundingClientRect(), own = box(x.closest('button') ?? x);
    say(parseFloat(getComputedStyle(x).fontSize) >= 14, `"${n.data.trim()}" is ${getComputedStyle(x).fontSize}`); say(w.left >= own.left - 0.5 && w.right <= own.right + 0.5, `"${n.data.trim()}" is wider than its place`);
    if (x.closest('.chips, .seg')) say(r.getClientRects().length === 1 || !x.closest('button').querySelector(':scope > .sw') && new Set([...r.getClientRects()].map(c => c.top)).size === 1, `"${n.data.trim()}" stands on two lines`); }
  const edges = open ? [box(sheet), sheet, '#sheet > .row, #sheet > .chips, #sheet > .slider, #sheet > .more, #sheet > .more-box'] : [box($('main')), $('main'), '#stage'];
  const [out, el, inner] = edges, css = getComputedStyle(el), left = out.left + parseFloat(css.paddingLeft) + parseFloat(css.borderLeftWidth), right = out.right - parseFloat(css.paddingRight) - parseFloat(css.borderRightWidth);
  say(near(left, innerWidth - right), `${left} px on the left and ${innerWidth - right} on the right`);
  for (const x of document.querySelectorAll(inner)) if (seen(x)) say(near(box(x).left, left) && near(box(x).right, right), `${name(x)} is not on the two edges`);
  if (open) return { faults, size: `, the sheet is ${Math.round(out.width)} px wide` };
  say(['.wm', '#title', '#sub', '#moods'].every(s => near(box($(s)).left, left)), 'the left edge is not one line'); say(['#eye', '#go'].every(s => near(box($(s)).right, right)), 'the right edge is not one line');
  say(near(box($('#moods')).width, box($('footer')).width) && near(box($('#moods')).height, box($('#mode')).height), 'the two halves of the controls are not equal');
  const round = [$('#pan'), $('#gring')].find(seen); let size = '';
  if (round) { const { left: x, width: w } = box(round), full = round.id === 'pan' ? w : round.offsetWidth, o = box($('#stage')), cx = o.left + o.width / 2, cy = o.top + o.height / 2; size = `, ${round.id === 'pan' ? 'the pan' : 'the ring'} is ${Math.round(full)} px`;
    say(near(x + w / 2, innerWidth / 2) && near(cx, innerWidth / 2), 'the pan is not in the middle'); say(full >= (innerWidth >= 1024 && innerHeight >= 768 ? 500 : 396), `the pan is ${full} px`);
    for (const n of texts.filter(m => m.parentElement.closest('#title, #sub, header'))) { const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); say(Math.hypot(Math.max(0, cx - b.right), Math.max(0, cy - b.bottom)) > full / 2, `"${n.data.trim()}" lies on the pan`); } }
  const buttons = [...document.querySelectorAll('main button')].filter(seen);
  for (const x of buttons) { const b = box(x), at = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); say(at?.closest('button') === x, `the pointer does not reach ${name(x)}`); say(b.top >= 0 && b.bottom <= innerHeight, `${name(x)} is out of the window`); say(b.height >= 40, `${name(x)} is ${b.height} px high`); }
  return { faults, size };
}
const EFFECTS = { sweep: '0:opacity 0,transform translateX(-100%) > 0.3:opacity 1 > 1:opacity 0,transform translateX(170%) 400ms ease-in-out', ring: '0:opacity 0.75,transform none > 1:opacity 0,transform scale(1.5) 320ms ease-out',
  'title in': '0:opacity 0,transform translateY(14px) > 1:opacity 1,transform none 300ms ease-out', unfold: '0:opacity 0,transform translateY(-10px) > 1:opacity 1,transform none 320ms ease-out', fold: '0:opacity 1,transform none > 1:opacity 0,transform translateY(-10px) 200ms ease-in' };
const shorter = moves => { // one place with one time is one entry: "#go opacity+transform 220ms ease"
  const by = new Map();
  for (const m of moves) { const cut = m.indexOf(' '), where = m.slice(0, cut), rest = m.slice(cut + 1), known = Object.keys(EFFECTS).find(k => EFFECTS[k] === rest), i = rest.search(/ [\d.]+ms/), what = known ?? (rest.includes(':') ? rest : rest.slice(0, i));
    const key = `${where}\n${known || rest.includes(':') ? '' : rest.slice(i)}`; by.set(key, [...(by.get(key) ?? []), what]); }
  return [...by].map(([k, w]) => { const [where, time] = k.split('\n'); return `${where} ${w.join('+')}${time}`; }); };

async function play(b, url, { name, fault, go, ...how }, names) {
  const a = await open(b, url, how.screen ?? 'p390', { ...how, names }), out = [`## ${name}${how.low ? ' (reduced motion)' : ''}${how.screen === 'desk' ? ' (desk, mouse)' : ''}`];
  let was = await a.state(), kept = null;
  if (fault) out.push(`TODAY: FAULT: ${fault}`);
  if (how.saved || how.low || how.script || name.startsWith('names: the home')) out.push(`begins: ${Object.entries(was).map(([k, v]) => `${k} ${v}`).join(', ')}`);
  for (const l of a.loaded) out.push(`at the start: ${l.join(' ')}`);
  const after = async (text, ms) => {
    out.push(`- ${text}`);
    const begun = await a.log(); await a.run(ms); const log = [...begun, ...await a.log()], of = k => log.filter(l => l[0] === k).map(l => l[1]), now = await a.state();
    const buzz = of('buzz'), sound = of('audio'), hits = l => / hit 1400ms|scale\((?:[\d.]+, )?2\.4\)|0:opacity 0\.9 > 1:opacity 0 700ms/.test(l), moves = [...new Set(of('motion'))];
    if (buzz.length) out.push(`    vibrates ${buzz.length > 1 ? `${buzz.length} times: ` : ''}${buzz.every(x => x === buzz[0]) ? buzz[0] : buzz.join(', ')}${buzz.length === 1 && sound.length ? (log.findIndex(l => l[0] === 'audio') < log.findIndex(l => l[0] === 'buzz') ? ' after the sound' : ' before the sound') : ''}`);
    for (const s of of('stored')) { const next = JSON.parse(s.slice(4)), diff = kept ? Object.keys(next).filter(k => next[k] !== kept[k]).map(k => `${k} ${next[k]}`).join(', ') || 'the same again' : s; out.push(`    stores ${diff}`); kept = next; }
    for (const k of Object.keys(now)) if (now[k] !== was[k]) out.push(`    ${k}: ${was[k]} -> ${now[k]}`);
    if (how.sleep) for (const s of sound) if (/^(resume|suspend)$/.test(s)) out.push(`    the audio ${s === 'resume' ? 'wakes' : 'sleeps'}`);
    const quiet = shorter(moves.filter(m => !hits(m)).sort()); if (quiet.length) out.push(`    moves ${quiet.join(' · ')}`);
    if (moves.some(hits)) out.push(`    notes light up ${moves.filter(hits).length} places${moves.some(m => /0:opacity 0\.9 > 1:opacity 0 700ms/.test(m)) ? ', with no growing ring' : ''}`);
    for (const k of ['scroll', 'wake', 'error']) for (const l of of(k)) out.push(`    ${k} ${l}`);
    if (sound.length) out.push(`    audio ${sound.length} calls, ${createHash('sha256').update(sound.join('\n')).digest('hex').slice(0, 10)}`);
    was = now;
  };
  const nice = s => (Array.isArray(s) ? `at ${s.map(Math.round)}` : s), part = p => (p ? ` at ${p}` : '');
  const r = {
    tap: async (s, p, ms = 400) => { await a.tap(s, p); await after(`tap ${nice(s)}${part(p)}`, ms); }, at: async (xy, ms = 400) => { await a.tap(xy); await after(`tap ${nice(xy)}`, ms); },
    down: async (s, ms = 400, p) => { await a.down(s, p); await after(`press ${nice(s)}`, ms); }, up: async () => { await a.up(); await after('let go', 400); },
    drag: async (s, points, on = false) => { for (const [i, p] of points.entries()) { await (i || on ? a.move(s, p) : a.down(s, p)); await after(`${i || on ? 'move to' : 'press'} ${s} at ${p}`, 60); } },
    cancel: async () => { await a.cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }); await a.page.evaluate(() => window.__still.frames()); await after('the system takes the touch', 400); },
    key: async (k, ms = 400) => { await a.key(k); await after(`key ${k}`, ms); }, wait: ms => after(`wait ${ms / 1000} s`, ms),
    focus: async s => { await a.page.focus(s); await a.run(0); await after(`focus ${s}`, 0); }, off: async s => { await a.page.evaluate(q => { document.querySelector(q).disabled = true; }, s); await after(`disable ${s}`, 400); },
    click: async s => { await a.page.evaluate(q => document.querySelector(q).click(), s); await a.page.evaluate(() => window.__still.frames()); await a.run(0); await after(`click ${s}`, 400); },
    scroll: async y => { await a.page.evaluate(v => { document.querySelector('#sheet').scrollTop = v; }, y); await after(`the sheet at ${y}`, 0); },
    // the browser scrolls on its own time, late on a loaded machine: the case waits for the scroll. The limit only ends a sheet that never scrolls, and then the record says so
    wheel: async (s, y) => { await a.move(s); await a.page.mouse.wheel(0, y); await a.page.waitForFunction(() => document.querySelector('#sheet').scrollTop > 0, undefined, { polling: 50, timeout: 30000 }).catch(() => {}); await after(`wheel ${y > 0 ? 'down' : 'up'}`, 0); },
    turn: async (width, height) => { await a.page.setViewportSize({ width, height }); await a.page.evaluate(() => window.__still.frames()); await after(`the screen is ${width} x ${height}`, 400); },
    taken: async () => { await a.page.evaluate(() => window.__take()); await after('a phone call takes the audio', 400); },
    seen: async () => { await a.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await after('the page is in view again', 400); },
    two: async (s, t) => { const at = await Promise.all([s, t].map(r.place)), points = at.map(([x, y], id) => ({ x, y, id })); await a.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points.slice(0, 1) }); await a.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points }); await a.page.evaluate(() => window.__still.frames()); await after(`two fingers on ${s} and ${t}`, 400);
      await a.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await a.page.evaluate(() => window.__still.frames()); await after('let go', 400); },
    // the browser itself measures a long press, on real time
    press: async (s, ms) => { await a.down(s); await new Promise(done => { setTimeout(done, ms); }); await a.up(); await after(`press ${s} for ${ms / 1000} s and let go`, 400); },
    button: async (s, button) => { await a.move(s); await a.page.mouse.down({ button }); await a.page.mouse.up({ button }); await a.page.evaluate(() => window.__still.frames()); await after(`${button} button on ${s}`, 400); },
    words: async (s, w) => { const seen = await a.page.evaluate(([q, o]) => { const i = document.querySelector(q), list = []; let told = true; for (let v = 0; v <= 100; v++) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); const x = document.querySelector(o).textContent; told &&= i.getAttribute('aria-valuetext') === x; if (!list.length || !list.at(-1).endsWith(` ${x}`)) list.push(`${v} ${x}`); } if (told) list.push('a screen reader is told the same words'); return list; }, [s, w]); await a.log(); await after(`${s} from 0 to 100: ${seen.join(', ')}`, 0); },
    place: s => a.page.evaluate(q => { const x = document.querySelector(q).getBoundingClientRect(); return [x.x + x.width / 2, x.y + x.height / 2]; }, s),
    high: s => a.page.evaluate(q => document.querySelector(q).getBoundingClientRect().height, s),
    // how far up and down from its middle a control still gets the touch, and how high it is drawn; one line for each row of equal ones
    targets: async list => { const seen = await a.page.evaluate(rows => rows.map(s => { const all = [...document.querySelectorAll(s)].map(el => { el.scrollIntoView({ block: 'center', behavior: 'instant' }); const b = el.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2;
      const far = way => { let d = 0; while (d < 60 && document.elementFromPoint(x, y + way * (d + 0.25))?.closest('button, a') === el) d += 0.25; return d; }; return `${far(-1) + far(1)} px, drawn ${+b.height.toFixed(1)}`; }); return `${s}: ${[...new Set(all)].join(' / ')}`; }), list); out.push(...seen.map(l => `    target ${l}`)); },
    names: async s => { out.push(`    names ${await a.page.evaluate(q => [...document.querySelectorAll(q)].map(x => x.ariaLabel ?? x.textContent.trim()).map(x => x || 'none').join(', '), s)}`); },
    // the cards of Breathe: each one free of the others, its words in it, and each one can be reached
    apart: async () => { out.push(...await a.page.evaluate(() => { const box = document.querySelector('#needs'), cards = [...box.children], r = x => x.getBoundingClientRect(), hits = (p, q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 0.5 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 0.5;
      const on = cards.flatMap((c, i) => cards.slice(i + 1).flatMap(d => ([c, ...c.children].some(x => [d, ...d.children].some(y => hits(r(x), r(y)))) ? [`${c.dataset.need} and ${d.dataset.need}`] : [])));
      const wide = cards.filter(c => [...c.children].some(x => r(x).top < r(c).top || r(x).bottom > r(c).bottom || x.scrollWidth > x.clientWidth + 1 && x.clientWidth)).map(c => c.dataset.need);
      const lost = cards.filter(c => { c.scrollIntoView({ block: 'nearest', behavior: 'instant' }); const b = r(c); return document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('button') !== c; }).map(c => c.dataset.need); box.scrollTop = 0;
      return [`    on each other: ${on.join(', ') || 'none'}`, `    words out of their card: ${wide.join(', ') || 'none'}`, `    cannot be touched: ${lost.join(', ') || 'none'}`, `    under the row of moods: ${cards.some(c => hits(r(c), r(document.querySelector('#moods'))) && getComputedStyle(box).overflowY === 'visible') ? 'yes' : 'no'}`, `    the cards scroll: ${box.scrollHeight > box.clientHeight + 1 ? 'yes' : 'no'}`]; })); },
    // the desktop layout (SPEC §11.7). A fault stops the run: it cannot come into the record. The line says how large the pan or the ring is
    grid: async what => { const { faults, size } = await a.page.evaluate(grid); if (faults.length) throw new Error(`${what}: ${faults.join('; ')}`); out.push(`    ${what}: the grid holds${size}`); },
    layout: async () => { out.push(`    ${await a.page.evaluate(() => `${getComputedStyle(document.querySelector('main')).display === 'grid' ? 'the desktop layout' : 'the column of the phone'}, the pan is ${Math.round(document.querySelector('#pan').getBoundingClientRect().width)} px`)}`); },
    // a link that leaves the app: the page opens in a tab of its own and the app stays. The net is not asked: the answer is empty
    leaves: async act => { const context = a.page.context(); await context.route('https://**', x => x.fulfill({ contentType: 'text/html', body: '' })); const next = context.waitForEvent('page', { timeout: 10000 }); next.catch(() => {}); // the act can fail first
      await act(); const p = await next; await p.waitForURL(/^https:/); out.push(`    opens ${p.url()} in a new page, the app is ${a.page.url().endsWith('/esc/index.html') ? 'still there' : 'gone'}`); await p.close(); },
    reload: async () => { await a.reload(); await after('reload', 0); }, tree: async () => { out.push(...(await a.page.locator('body').ariaSnapshot()).split('\n').map(l => `    ${l}`)); // the tree prints the number of a slider and not its words
      out.push(...await a.page.evaluate(() => [...document.querySelectorAll('[aria-valuetext]')].filter(x => x.checkVisibility({ visibilityProperty: true })).map(x => `    ${x.ariaLabel} is told as "${x.getAttribute('aria-valuetext')}"`))); } };
  try { await go(r); return out.join('\n'); } catch (e) { throw new Error(`case "${name}": ${e.message}`); } finally { await a.close(); }
}
/** The behaviour of the app as text. only: the cases whose name begins with one of these. */
export async function behaviour(b, url, workers, names, only) {
  const list = CASES.filter(c => !only || only.some(n => c.name.startsWith(n)));
  return (await pool(list, workers, c => play(b, url, c, names))).join('\n\n') + '\n';
}
