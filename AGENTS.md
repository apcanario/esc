## How work runs here (router, from the vault system/pipeline/router.md)
1. Read `.agent/profile.toml`, then `docs/NEXT.md`. Pedro's `Notes:` line and carried items come first.
2. Before you start, say in one line where the task should run (`system/pipeline/places.md` in the vault). If it can run cheaper with the same quality, say so and give the line to paste there.
3. Class the request: type `code`, `text` or `data` (default: the profile's `type`); size `trivial`, `row`, `bundle` or `product`.
4. Say in one line which stages will run. The list is in the vault's `system/pipeline/manifest.toml`: the type's stages, less the ones its size drops.
5. Open a stage file (`system/pipeline/stages/<stage>.md` in the vault) only when that stage starts. Do not read them all.
6. Ask one question only when the type is unclear. Otherwise decide and write one `Ruling:` line.
7. No "done" without fresh output of the profile's commands. Agents never run `commands.full`.
8. End each session: write `docs/NEXT.md` in the hand-off shape of `stages/record.md`. Every hand-off names the next step, its place and its model.
9. All text for Pedro follows the Minto Pyramid Principle: the main point first, then at most three points that do not overlap, then the proof under each.

The process is defined in `apcanario/personal-assistant-vault`, `system/pipeline/`. This repo holds only what is special to it.

# esc

esc, from "escape". An instant anxiety relief source for Pedro's phone: a generative handpan over ambient recordings, a pad to fidget on, guided breathing, and calm visuals. A web page, later wrapped in an APK. Made by one person, for everybody to use (Pedro's rule for every app of his, 20 Dec 2026). "Everything I'm making is supposed to be released for free." Free: no price, no ads, no purchases, no account, no data leaving the phone.

## Read first
- `docs/SPEC.md` is what the app is and how v1 must work. Decisions there are settled; do not reopen them.
- `docs/RUN.md` is how a chat works a bundle of rows. Follow it.
- `backlog/` is the queue, one file per row; `docs/BACKLOG.md` is made from it (`python3 .agent/board.py view`), never edited. `docs/CHANGELOG.md` is the record. `docs/HISTORY.md` is the story for the case study. `portfolio/notes.md` holds dated notes for the case study.

## Stack
Plain JavaScript modules and the Web Audio API. Canvas 2D for the visuals. No framework, no runtime dependency, no build step. Adding any dependency needs a changelog line that says why.

## Commands
- `npm test` runs the checks of the pure modules, of the engines, and the loose type check, and plays the step of `apk.yml` that publishes the APK against a stand-in for GitHub (`test/latest.test.mjs`). It must pass before any commit.
- `npm run gate` runs `npm test` only when a changed file can break it (`.agent/gate.toml`); a change of `fastlane/` alone runs `npm test` and the listing check, no part of the front. `sh scripts/guard/verify.sh` is what the check `gate` runs on a pull request: changelog, guard files, board, secrets, workflows, gate.
- `npm run front` proves that a change of the front end changes nothing that a person sees or feels: each state of `test/front/states.mjs` and each case of `test/front/cases.mjs` against `test/front/record/` (about 5 min; Chromium), long runs with fixed seeds, note for note and frame for frame (`test/front/run.mjs`), and a tap after a quick stroke on each place where a finger draws (`test/front/strokes.mjs`). `npm run front -- --only sheet` for a part of it, `-- --only run` for the long runs (25 s), `-- --what cases` for the behaviour alone, `-- --what strokes` for the strokes (40 s), `-- plant` to see that it finds planted faults. On more than one machine: `npm run front:looks-1`, `front:looks-2` and `front:rest` together are all of it (`test/look.test.mjs`). A difference that is meant goes in `test/front/known.json` with its reason. Never `write` the record to make a red check green. How: `docs/plans/2026-12-23-library.md`.
- `python3 .agent/board.py next` shows what waits for Pedro; `next --agent` gives the row an agent works.
- `python3 scripts/release/release.py open --bump minor --dry-run` shows the next release; without `--dry-run` it opens its pull request, and Pedro's merge of that releases it. Settings: `[release]` in `.agent/profile.toml`.
- `npm test` needs `npm ci` first, for the type check (`tsconfig.check.json`; the rest is Node alone, and the deploy of the site runs without it). `npm run gate` and `verify.sh` run `npm run front`, which needs `npm ci` first. `tools/look.py` needs Python Playwright: in a new session run it as `CHROME=/opt/pw-browsers/chromium uvx --from python --with playwright python tools/look.py`. The APK build needs `npm ci` first.
- `npm run tokens` writes `tokens.css` from `design/tokens.json`. Change a design value there, never in `tokens.css`; commit both. A value that repeats, or that the shared kit names, is a token (`design/tokens-report.md`).
- `python3 tools/look.py` serves the repo, loads the page in headless Chrome, presses play, saves a phone screenshot to `/tmp/esc-look.jpg`, prints script errors, the output peak of each mood and the mean draw time of each scene (fails over 12 ms, SPEC §11.6). Needs Python Playwright and Chrome.

## Rules
- `lib/` is a copy (`lib/lock.json`). Never edit it here: change it in `apcanario/toolkit`, then `python3 <toolkit>/ui/take.py --into lib`. A part of it takes `data-part` and `data-el`; the state is in ARIA, and the app listens to `partchange`. A file of `lib/` that the lock does not name was made here, until the toolkit has it: change `docs/plans/esc-2/lib/<the same path>` (the part with its contract, bare markup and guide), copy it, and run `node docs/plans/esc-2/check.mjs`. `test/lib.test.mjs` finds a copy that differs.
- `engines/` holds copies too, with no look and no word of esc, all from `apcanario/toolkit` (`engines/lock.json`). Change one there, then `python3 <toolkit>/ui/take.py --into engines`. `test/taken.mjs`, a copy of the toolkit's `gate/adopt/taken.mjs`, finds a file that was edited here.
- A new file that the page loads must be under a name in the list of `tools/build.mjs`.
- One app, two themes: the site of esc, and escape in `apcanario/hikite` (`create/escape/`). A look is a theme and never an `if` for one of them in the app: what a theme needs beside its sheets is a named place or a value in `engine/look.js`, with the answer of esc there, and `npm run front` stays equal.
- `front/parts.css` is the look of the parts, `style.css` that of the page. No rule in `front/` names an id. A new class of a part goes in `front/markup/` too (`test/look.test.mjs`).
- Lean is the point. rdr's rule applies: a new number in an existing formula goes in; a new formula is a new module, or it waits.
- A place where a finger draws is a part of the library that calls `noThrow()` of `lib/strokes.js` (the pan and the slide view do), or the app calls it for a place of its own; and it has a line in `test/front/strokes.mjs`. Without it a quick stroke takes the next tap away, on any button.
- One breath clock (`engine/breath.js`) drives the melody, the ambient swell, the visuals and the guide. Nothing keeps its own timer for a breath.
- Pure modules (`gen.js`, `breath.js`, each scene's maths) have no audio, no DOM and no clock. Random choices in them come from the seed, never `Math.random()`.
- A scene that fails must not stop the sound. The sound never waits for a frame.
- Tests prove the maths. They cannot judge how it sounds or looks. Only Pedro's ears and eyes do that, so never claim a sound or a scene is good.
- Breathing content follows `docs/SPEC.md` and its sources. No health claim that is not there. esc is not a medical device.
- Recordings are CC0 only, each with a row in `audio/README.md`: file, source address, author, licence, date.
- Feel: every control follows `docs/SPEC.md` §8 (motion, light, haptics). A control with no haptic and no press motion is not finished.
- Look: lagoon glass with soft relief. The palette's gradient over its own base (`engine/theme.js`, SPEC §11.5), translucent raised and pressed surfaces, white text, Inter with Instrument Serif for details. No backdrop blur, no blur filters on the canvas.
- The app's name is written lowercase: esc. Only the installed name differs: "ks esc", also lowercase, under the icon and as the title in the store (Pedro, 26 Dec 2026; KS is Kuro Suite; `test/name.test.mjs`).
- Work on a branch and open a pull request: the checks `gate` and `guard` run there. A merge to `main` deploys to GitHub Pages (https://apcanario.github.io/esc/) and builds the APK, unless it changes only docs, records and the store listing (`paths-ignore` in `pages.yml` and `apk.yml`).
- Record everything in the repo. Every session and every change gets a `docs/CHANGELOG.md` entry in the same commit: what was done, decided, rejected and why, and the models that actually ran. Every artifact a chat produces (specs, mockups, plans, reviews, prompts, earlier versions) is saved dated under `docs/archive/` as `YYYY-MM-DD-what`, never edited or deleted afterwards. Nothing lives only in a chat.
- Each row also adds dated lines to `portfolio/notes.md`: who said what, what was cut, what went wrong and who caught it.
- Backlog: nothing is worked that is not a row, and no done row stays open: `board.py done <id>`, then `view`. Pedro adds the rows. What a user notices also gets one plain line under `[Unreleased]`, at the top of the changelog: the release notes are made from it.
- `README.md` says what the app is and does. A row that changes what the app does updates it in the same commit.
- Tone: direct. No flattery, no filler.

## Replaced on 22 Dec 2026 by Pedro's word
The shared process above replaces these two rules. They are kept as a record and do not apply.

- No proposals. A chat does the rows and stops. It never adds rows, ideas or next steps to the backlog.
- No outside process. This file and `docs/RUN.md` are the whole process.
