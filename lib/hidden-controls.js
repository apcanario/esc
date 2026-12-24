// Hidden controls: a surface whose controls go away, so that a person sees what is under them, and come back at a touch.
// The app turns it on and off (data-armed on the part). While it is on: a touch brings the controls back and does nothing else; a touch on a free
// place sends them away; and after data-after seconds with no touch they go by themselves. The part writes data-hidden; a look fades the controls on it.
// How it is comes from esc (github.com/apcanario/esc at 070c8f4, engine/main.js: arm(), see(), and the listener of pointerdown in init()).
//   import './hidden-controls.js'; import { mount } from './core.js'; mount(document);
//   part.addEventListener('partchange', e => { if (e.detail.by === 'time' && busy) e.preventDefault(); });   stay(part): count the seconds again from now
import { define, partOf, send } from './core.js';

const PART = 'hidden-controls';
// what a touch is for: on these it never sends the controls away. data-keep: a place of the app that is played or read (an instrument, a sheet)
const KEEPS = 'a[href], button, input, select, textarea, summary, [data-keep]';
const timers = new WeakMap();
const armed = part => part.hasAttribute('data-armed'), hidden = part => part.hasAttribute('data-hidden');

// asks the app, then writes. Gives back true when the controls are now as `to` says, whoever wrote it
function ask(part, to, by) {
  if (send(part, { hidden: to, by })) part.toggleAttribute('data-hidden', to);
  return hidden(part) === to;
}
/** The seconds of data-after begin again now. The app calls it when something of its own ends that held the controls (a sheet that closes). */
export function stay(part) {
  clearTimeout(timers.get(part));
  const seconds = +part.dataset.after;
  if (!armed(part) || hidden(part) || !(seconds > 0)) return;
  // an app that says no (a sheet is open) is asked again after the same time
  timers.set(part, setTimeout(() => { if (armed(part) && !hidden(part) && !ask(part, true, 'time')) stay(part); }, seconds * 1000));
}

define(PART, {
  on: {
    pointerdown(e) {
      const part = partOf(e, PART);
      if (!part || !armed(part)) return;
      // the touch that brings them back does nothing else: no focus, no mouse event after it
      if (hidden(part)) { if (ask(part, false, 'touch')) e.preventDefault(); }
      else if (!e.target.closest(KEEPS)) ask(part, true, 'touch');
      stay(part);
    },
  },
});
