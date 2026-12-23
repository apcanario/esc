# esc on the behaviour library: the result of step G11

2026-12-23, three sessions. For Pedro, and for the next app (rdr). The map: `2026-12-23-library.md`. Each number has its source in brackets.

## What esc gained
- **For a finger: nothing.** That was the rule. 388 screens and 90 cases of taps, drags and keys are equal (`npm run front`).
- **For a keyboard:** arrow keys in each row of choices, one Tab stop for each row, and the focus stays in the open settings.
- **For a screen reader:** which choice is on, and a slider that says "present" and not "70".
- **For the next change:** a proof that sees 1 px and 1 ms, and the look of the parts in one folder, `front/`.
- **Not gained: less code.**

## Lines (`git diff --shortstat c4c8ef7`)
| | come | go |
|---|---|---|
| The app's own page, script and CSS (the move from `style.css` to `front/` is in both) | 235 | 181 |
| Of these, script and page alone | 82 | 57 |
| The library in `lib/`: 13.5 kB, 5.1 kB compressed | 224 | 0 |
| Markup and names of the look, not shipped | 46 | 0 |
| The proof, `test/front/`, without its record | 665 | 0 |
| Other tests and tools | 58 | 8 |

## Minutes (commit and pull request times on GitHub; the start of session 1 is not recorded)
Session 1, the proof and the map: 56 from its first commit to its last, more in fact. Session 2, choice and sheet: 52 at most. Session 3: about 49, with the pull request. The proof itself takes 4 to 5 min here for one full run by hand; session 1 measured 2 to 3 min for the gate.

## What the library has to change
Nothing in it had to change for esc. Still to do in the toolkit:
1. `slider`: take an output outside the part (`<output for="id">`). esc has the word in a heading above and writes `aria-valuetext` itself.
2. `core.js`: a write of a word anywhere in a sheet makes it look again at each part in the sheet. esc now writes only new words. An app that draws often will feel this first.
3. `disclosure`: no way to close late, after a fold. So esc did not take it.
4. The board, to read `front/` of an app: more than one CSS file with the names of `app.toml`; the reset and `button{font:inherit}` under it; states from an ancestor (`body.sheet`, `.playing`) and from the class `on`, where the library has ARIA; a look with fewer than twelve parts and one mode.
5. `ui/take.py` (its row S13). Until then each app copies `tools/lib.mjs`.

## What another app can take from `test/front/`
- **As they are:** `front.mjs` (record, compare, pictures, plants), the clock, chance, storage, vibration, motion and `look()` in `still.js`, the shape of `known.json`.
- **With small edits:** `app.mjs` (the address `/esc/`, `#sheet` in the scroll, the key `esc` of the storage).
- **Only for esc:** `states.mjs`, `cases.mjs` (its engine at the end is general), `plants.mjs`, `state()` in `still.js`, the stand-in audio if the app has no sound, `record/`.

## Five things that the next session must know
1. **Proof first, from a commit of main, and plant faults in it.** It had blind spots in each session: the thumb of a range, the event `close`, `aria-valuetext`.
2. **Frozen time does not see real time.** Measure drags and fast taps on a slowed machine, old beside new; have a fresh agent look for a felt difference.
3. **Write to the page only what is new.** The library hears each write; a `render()` that writes all of it on each step doubled the cost of a slider.
4. **Take a part only when it repairs something.** Choice and sheet did, slider a little, disclosure not. rdr has tabs, choices and a slider: a throwaway copy with the part in it tells it with numbers.
5. **Old pages meet new files** for ten minutes after a deploy. One stamp on all addresses, and a page that asks for itself again. When an id becomes a class, check chosen and pressed together: an id is stronger.
