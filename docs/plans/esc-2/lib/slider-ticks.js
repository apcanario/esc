// Slider with ticks: more for a slider (slider.js). A slider that says data-ticks="10" sends partchange with { tick, from, value } each time its value comes
// into another of that many equal steps, and each slider has data-held while a finger is on its range. The library makes no sound and no vibration:
// the app does, in its listener. The range stays native.
// How it is comes from esc (github.com/apcanario/esc at 070c8f4, engine/main.js, bind()): one short vibration for each tenth that is crossed, a glow while it is held.
//   import './slider.js'; import './slider-ticks.js'; import { mount } from './core.js'; mount(document);
//   part.addEventListener('partchange', e => { if ('tick' in e.detail) vibrate(5); });
import { define, named, partOf, send, set, within } from './core.js';

const last = new WeakMap(), held = new Set(); // range -> the step that its value was in; the sliders with a finger on them
// the step of the value now: 0 to data-ticks. Only the highest value is in the last one
function stepOf(part, range) {
  const min = +(range.min || 0), max = +(range.max || 100), n = +part.dataset.ticks;
  return max > min && n > 0 ? Math.floor((range.value - min) * n / (max - min)) : 0;
}
// the range of a slider, when the event is on it
const rangeOf = e => { const part = partOf(e, 'slider'), range = part && named(part, 'input'); return range && range === e.target ? range : null; };
// before a finger or a key moves it the value is read again: the app or the browser can have written another one since the last move
const read = e => { const range = rangeOf(e), part = range && partOf(e, 'slider'); if (part?.hasAttribute('data-ticks')) last.set(range, stepOf(part, range)); return range; };
const letGo = () => { for (const part of held) part.removeAttribute('data-held'); held.clear(); };

define('slider-ticks', {
  // the first time that a slider is seen: where its value stands. Later syncs change nothing here: the one of slider.js runs in each input event, before the listener below
  opens(el) { for (const part of within(el, '[data-part="slider"][data-ticks]')) { const range = named(part, 'input'); if (range && !last.has(range)) last.set(range, stepOf(part, range)); } },
  on: {
    pointerdown(e) { if (read(e)) { const part = partOf(e, 'slider'); held.add(part); set(part, 'data-held', ''); } },
    // any finger that leaves: a range can lose its own with no event when the browser takes the touch for a scroll
    pointerup: letGo,
    pointercancel: letGo,
    keydown(e) { read(e); },
    input(e) {
      const range = rangeOf(e), part = range && partOf(e, 'slider');
      if (!part?.hasAttribute('data-ticks')) return;
      const from = last.get(range), tick = stepOf(part, range);
      last.set(range, tick);
      // a value that no finger and no key gave (a screen reader) counts from the last one that was seen here
      if (from !== undefined && tick !== from) send(part, { tick, from, value: range.value });
    },
  },
});
