# What the fresh reader found (2026-12-24, row ESC-2)

A fresh agent that did not build the change read the diff of `07414e6` against `070c8f4` and tried to break it in a real browser on real time, old beside new. Its scripts were in a scratch folder and are not kept; this is its report, made short, and what was done.

## Found and repaired
1. **Slide view: a second note when the finger lifts.** A finger that came down near the edge of a band, rolled into the gap and lifted after 0.66 s or more: the band sounded again. Cause: `bands.js` had a click for a screen reader, and the click after such a touch came later than its guard knew. A mouse that went out and came back to the same band did the same. Repaired: the click plays a button only (the bands of esc are no buttons), and the guard is set for the field that the finger came down on, at the lift.
2. **Slide view: a click with no touch played a note.** The same cause; the same repair.
3. **An old page and an old script from a cache with the new `style.css`:** the bands were 0 px high and the breath ring 4 px wide, because their layout had moved to two files that an old page does not link. Repaired: `style.css` imports the two layouts, as it imports `tokens.css`; the halo has its old class beside the new attribute.
4. **Keys of the machine brought the controls back in See** (F11 for a full screen, the volume keys). Repaired: function keys and the keys of volume and media are left alone.

## Found, and it stays
- In See, with the controls away: Enter or Space on a control that still has the focus (the ring of Breathe; the eye in the first 0.32 s) only brings the controls back now. Before, it pressed that control. It is the repair of the keys: a key that brings them back does nothing else.
- After the browser's Back, the first step of a slider gives no wrong vibration now. A small repair, named in the changelog.
- A page that is old while the server still gives the old page after two tries runs with a dead eye. One stamp for all files (`tools/build.mjs`) keeps that from the site.

## Faults that are equal in old and new (not changed)
- In See, a tap that brings the controls back also presses the control under it when it lands where one is (play; the ring of a card).
- A finger on play and a second finger on a free place: the controls go under the first finger.
- After Back the thumb of the pace shows the old value and the pace is the standard one.
- A bokeh that throws after it set a value of the canvas leaves that value for the scene.
- The right button of a mouse plays a band.

## Tried and equal
Ten presses of play in a second, also in a card and in See; a tab that was frozen for 12 s and one with no frames for 9 s; the times of the auto-hide (5.0 s; with the sheet open; after the eye was off and on); the slide view with one and two fingers in ten ways, also six times slower; a mouse on the bands; the ticks of the sliders and the glow with a second finger; reduced motion and Motion Low; a scene that throws, the fade of the colours over 16 frames, `?capture=1` over 24 frames (the same pixels); the build (43 requests, each new file there and stamped). `npm test` 101 of 101; the long runs equal.

## Not tested by the reader
A real phone (a long press, TalkBack, the volume keys in the APK), the back cache of a browser, a tab that is truly in the background, Firefox and Safari.
