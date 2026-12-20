# esc

esc, from "escape". An instant anxiety relief source for Pedro's phone: a generative handpan over ambient recordings, a pad to fidget on, guided breathing, and calm visuals. A web page, later wrapped in an APK. Made by one person, for everybody to use (Pedro's rule for every app of his, 20 Dec 2026). "Everything I'm making is supposed to be released for free." Free: no price, no ads, no purchases, no account, no data leaving the phone.

## Read first
- `docs/SPEC.md` is what the app is and how v1 must work. Decisions there are settled; do not reopen them.
- `docs/RUN.md` is how a chat works a bundle of rows. Follow it.
- `docs/BACKLOG.md` is the queue. `docs/CHANGELOG.md` is the record. `docs/HISTORY.md` is the story for the case study. `portfolio/notes.md` holds dated notes for the case study.

## Stack
Plain JavaScript modules and the Web Audio API. Canvas 2D for the visuals. No framework, no runtime dependency, no build step. Adding any dependency needs a changelog line that says why.

## Commands
- `npm test` runs the pure modules' checks with Node alone. It must pass before any commit.
- `python3 tools/look.py` serves the repo, loads the page in headless Chrome, presses play, saves a phone screenshot to `/tmp/esc-look.jpg`, prints script errors, the output peak of each mood and the mean draw time of each scene (fails over 12 ms, SPEC §11.6). Needs Python Playwright and Chrome.

## Rules
- Lean is the point. rdr's rule applies: a new number in an existing formula goes in; a new formula is a new module, or it waits.
- One breath clock (`engine/breath.js`) drives the melody, the ambient swell, the visuals and the guide. Nothing keeps its own timer for a breath.
- Pure modules (`gen.js`, `breath.js`, each scene's maths) have no audio, no DOM and no clock. Random choices in them come from the seed, never `Math.random()`.
- A scene that fails must not stop the sound. The sound never waits for a frame.
- Tests prove the maths. They cannot judge how it sounds or looks. Only Pedro's ears and eyes do that, so never claim a sound or a scene is good.
- Breathing content follows `docs/SPEC.md` and its sources. No health claim that is not there. esc is not a medical device.
- Recordings are CC0 only, each with a row in `audio/README.md`: file, source address, author, licence, date.
- Feel: every control follows `docs/SPEC.md` §8 (motion, light, haptics). A control with no haptic and no press motion is not finished.
- Look: lagoon glass with soft relief. The palette's gradient over its own base (`engine/theme.js`, SPEC §11.5), translucent raised and pressed surfaces, white text, Inter with Instrument Serif for details. No backdrop blur, no blur filters on the canvas.
- The app's name is written lowercase: esc.
- Work on `main`. A push to `main` runs `npm test` and deploys to GitHub Pages: https://apcanario.github.io/esc/
- Record everything in the repo. Every session and every change gets a `docs/CHANGELOG.md` entry in the same commit: what was done, decided, rejected and why, and the models that actually ran. Every artifact a chat produces (specs, mockups, plans, reviews, prompts, earlier versions) is saved dated under `docs/archive/` as `YYYY-MM-DD-what`, never edited or deleted afterwards. Nothing lives only in a chat.
- Each row also adds dated lines to `portfolio/notes.md`: who said what, what was cut, what went wrong and who caught it.
- Backlog: nothing is worked that is not a row, and no done row stays in the queue. Pedro adds the rows.
- No proposals. A chat does the rows and stops. It never adds rows, ideas or next steps to the backlog.
- No outside process. This file and `docs/RUN.md` are the whole process.
- `README.md` says what the app is and does. A row that changes what the app does updates it in the same commit.
- Tone: direct. No flattery, no filler.
