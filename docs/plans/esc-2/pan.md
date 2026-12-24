# The pan of esc on the handpan of the library: for Pedro's yes or no

**Pedro said yes on 24 December 2026.** The change is in `main` with row ESC-3, and the record was written again from its commit. What follows is the note as it was written before the yes.

2026-12-24, restructure row ESC-2. This branch (`restructure/ESC-2-pan`) is `restructure/ESC-2` and one commit more. It has no pull request. Nothing of it is on the live page.

The round pan runs on `lib/instruments/handpan.js` of `apcanario/toolkit` (with the lock, toolkit `10a9068`), and its fields stand where `handpan.css` puts them. The sound, the vibration, the light of a note and its ring are esc's, as before.

## What a hand feels

| | Today | On this branch |
|---|---|---|
| 1. A finger slides from one field into the next | only the field that it came down on plays | the next field plays too, a little softer (.75; a touch is .8), and not one field two times in a row |
| 2. A finger comes down on the shell, between the fields, and slides into a field | nothing plays | the field plays |
| 3. A finger is on a tone field | the field sinks a little (to .96) and springs back | the field does not sink: the library lets no field change its size. The ding still changes its shadow. The light and the ring of the note are as today |
| 4. Keys | Tab stops at each of the nine fields, and no key plays | Tab stops one time at the pan; the arrows go to the next note, Home and End to the lowest and the highest; Enter and Space play |
| 5. A screen reader, a switch | a tap that they send plays nothing | it plays. The pan is a group now. The eight tone fields still have no name |
| 6. A mouse, a pen | each button of a mouse plays | the first button of a mouse plays; a pen plays as hard as it presses |

Also, not for a hand: after a tap the field has the focus (no mark shows for a finger). Each field stands up to half a pixel elsewhere, because the layout of the part gives it a place and the browser rounds that, where esc moved it with a transform.

Not changed: a touch is .8; the vibration, and that it comes after the sound; two fingers; the slide view; the notes of the app.

## The proof

- **The long runs are equal:** 14 runs, 4,078 notes, each with its time, pitch, level and side, the vibrations and the frames (`npm run front -- --only run`).
- **`npm run front` is red on this branch, and that is meant.** `pan/front.txt` is its whole answer:
  - 10 of 91 cases differ, all on the pan: no sinking field, the focus after a tap, the group, one tab stop, and two faults of today that are repaired (`keys: Enter on a tone field`; Enter and Space on the ding in `see: a keyboard gets out`).
  - The nine fields have other values for `left`, `top`, `transform`, `scale`, `z-index` and `aspect-ratio`, and a box that differs by 1/64 px. No other element differs.
  - 168 of 388 pictures differ, at the rims of the fields alone: 0.7 % of the pixels of the home screen by more than 8 of 255.
- **`pan/feel-new.txt` and `pan/feel-old.txt`:** the same touches and keys on this branch and on `restructure/ESC-2`, with frozen time: which vibrations, how many tones, which fields light up.
- `npm test`: 101 of 101.

## After a yes
1. Merge `restructure/ESC-2` first, then this branch.
2. Write the record again from the new `main` (`node test/front/front.mjs write <commit>` and `write-run <commit>`), and take the word `fault` from the case `keys: Enter on a tone field`.
3. Listen on the phone: a slide over three fields, two fingers, a fast roll.

## After a no
Delete the branch. `restructure/ESC-2` does not need it.

## What esc says to the layout of the library
`handpan.css` keeps 20 px at the sides and 52 px at the top free, for a tile of the toolkit's board with the name of the scale. In esc the pan fills its stage, so `style.css` gives `--pan`, `--x` and `--y` its own values. The places of the fields on the pan are those of the library. The conductor may want a form of the layout with no room round it.
