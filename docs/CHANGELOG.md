# Changelog

## [Unreleased]

- esc has a new icon: the word "esc" in white and one circle, on a dark ground.
- The name under the icon after installing is "ks esc". Inside the app it is still esc.
- The settings have a link to the privacy policy, at the end.
- On Android, your settings are no longer copied into the backup of your Google account.
- The shared library is the newest one (toolkit `1b80b05`). When you come back to the page with Back, each control shows its real value.
- With a keyboard, the arrow keys move in each row of choices, and Tab goes from row to row.
- A screen reader says which mood, mode and setting is chosen.
- With a keyboard, the focus stays in the open settings.
- With a keyboard, a key brings the controls back in See, and the focus is on the eye again. Before, no key did.
- On the pan, a finger that slides from one tone field into the next plays it.
- With a keyboard, the pan plays: the arrows choose a note, Enter and Space play it.
- A screen reader says the word of each slider ("present", "unhurried"), not a bare number.
- A tap right after the settings close is heard: on the settings button, on play, on the pan.
- More opens again when it is tapped while it closes.
- A note on the pan right after pause sounds in full and rings to its end.
- In See, the tap that brings the controls back does nothing else. It no longer stops the music or a breathing card.
- On a phone on its side, the four Breathe cards stand side by side and no longer lie on each other.
- The small buttons are easier to hit. They look the same.
- A screen reader says the note of each tone field.
- After a reload, the pace slider shows the pace that plays.
- Pause fades to its end, also when it comes right after another pause.
- After a phone call, one tap on play brings the music back.
- A screen reader says "Play" or "Pause" on the play button, for what a tap does.
- After a quick stroke on the pan or on the slide view, the next tap is heard. Before, it could do nothing.
- On a slow connection the page is ready for a tap sooner.
- On a computer, the controls in See go away by themselves also after a right click.
- The real rain and waves play now. At play the drawn ones start at once, and the recordings fade in over 10 seconds and stay.
- The recordings loop with no dip in loudness at the seam.
- Less to load at play, and less memory: leaves, birds and river load when you open the settings.
- A lit note is lighter work for the phone.
- Project template updated to v0.27.0-799-g29442dac.
- The privacy policy now promises that your data is never gathered, and that the app is never used to train AI.
- The privacy policy has a copyright notice: the work may not be used to train AI, and not be mined for text and data.
- On a computer, esc uses the window: the pan is larger, the controls stand in one row, and the text is larger. The phone looks the same.
- With a keyboard, the slide view plays too: the arrows choose a note, Enter and Space play it.

## 2027-01-01 · a smaller download for hikite

- The archive of the repo leaves `docs` and `fastlane` out (`.gitattributes`). hikite takes the app as an archive and needs neither. A clone has all as before, and nothing in the app changes.

## 2027-01-01 · the records brought up to the truth

Records only; no file of the app. One worker session, no reader.
- **Closed:** row 21 (the last five checks that ran all shares took under 5 minutes). Dropped: 09 and 11, notes and no work.
- **Put right:** row 13 waits with Google Play, by Pedro's word; row 31 says what the base of armory has now. `docs/NEXT.md` names row 30.
- **New:** row 32, the privacy page does not name Background. Its text is Pedro's, so it is not changed here.

## 2026-12-30 · the Minto Pyramid Principle (row MP-1)

MP-1 · 2026-12-30 · 13:29 to 14:07 UTC · 3 min, and 35 min parked

`AGENTS.md` has one rule more: all text for Pedro follows the Minto Pyramid Principle.

## 2026-12-30 · one app, two themes (row HK-42.5 of hikite)

HK-42.7 · 2026-12-30 · 10:18 to 10:59 UTC · 41 min

Pedro, 29 December 2026: "I update the app and both the standalone and hikite get the ui updated". A person who uses esc sees no change.
- **`engine/look.js` says all that a theme can say,** and has the answer of esc for each thing. `front/theme.js` is the theme of esc and is empty. Another home of the app puts its own sheets and its own `front/theme.js` there, and copies no line of the app.
- **Named places in `index.html`** (`data-slot`: `bar-start`, `bar-end`, `play`, `opening`, `sounds`), hidden until a theme fills them.
- **`engine/rows.js`:** the settings as rows with what is chosen, for a theme that asks for it.
- **`tools/build.mjs --theme <folder> --out <folder> --name <name>`** builds the app with another theme, from any folder. Without these words it builds the site of esc as before.
- **The settings of people:** the key `esc` is as before. A theme can have a key of its own; it reads the first settings from `esc` and never writes there.
- **Proof:** `npm run front`: 407 pictures, 142 cases, 14 long runs with 4,078 notes and 7 strokes are equal. The new names in `test/front/known.json` are for the hidden places alone. `test/look-theme.test.mjs` is new.
- **Rejected:** a copy of the page in hikite (two pages to keep), and a switch of the look in the page (each visitor would load both).
- **Left:** the parts of esc on the base of armory, a row of its own in the backlog.

## 2026-12-27 · the desktop layout (row DT-4)

DT-4 · 2026-12-27 · 20:03 to 20:25 UTC · 22 min

Model: in the commit trailer. A worker session, by the conductor's order. Pedro, 27 December: "add desktop layouts for each app to the plan". The rule is `docs/SPEC.md` §11.7.

- **Where it begins:** a window of 900 px by 560 px. The height is a ruling: a phone on its side can be 915 px wide, and there a desktop layout does not fit. Cost if wrong: a very low window on a computer keeps the column of the phone.
- **The page:** two equal halves, 1200 px at most, the same space on the left and on the right. The moods are the left half of one row, the mode bar and play the right half. The stage has the whole height above that row. The pan was 396 px; now it is 560 px at 1024 x 768, 738 px at 1440 x 900 and 800 px at 1920 x 1080. The four cards stand two by two, and the slide view takes the width.
- **The settings:** the same sheet, 880 px wide; the ten colours in one row, the seven scenes too. No text is under 14 px. The new values are the set `desktop` of `design/tokens.json`; the sheet has a width of its own, `sheet-width`.
- **The keys:** the slide view had none, because its nine bands were no buttons. That was left open on 24 December ("One decision with the pan"), and the pan has its keys since then. The row asks for keys, so the bands are buttons now, with the name of their note. This is on the phone too, where a screen reader gains from it and the eye sees no change.
- **Rejected:** the title over the pan in a row of its own (it takes 130 px from the pan); the settings in two columns (the order would not be plain); cards of a fixed height (an empty half of the window at 1920 x 1080).
- **The phone is the same.** Against the record of before, all 356 pictures below 900 px are equal, each pixel. The only values that differ are those of a button in place of a `div`, on the bands and the ring of light in them. Of the 132 cases of behaviour 4 differ, all on the desk: how far the wider settings scroll.
- **The tests:** 10 new cases and 19 new states. A case walks each view at 1024, 1440, 1920 and 1280 px and stops when a text is under 14 px, a word is cut, the two edges are not equal, the title lies on the pan, or the pointer does not reach a button. A mouse plays the pan and the slide view with its button down, and drags a slider. Eight planted faults more, all found.
- **The record** of the looks and of the behaviour is written again from the commit of the layout, after the whole difference was read: a meant difference that is too wide for `known.json`, as in ESC-3, ESC-4 and PL-8. The record of the long runs is not written again, and is equal.
- **Review:** a fresh agent: 0 errors, 3 should-fix, 2 minor, all done. A slider showed no focus mark: it has the browser's own on the desktop layout. The right button of a mouse played the slide view: the app stops it, because `lib/` is a copy (the fault of the part is row 30). The longest scale line touched the pan in windows of 900 to 960 px: it is 14 px there, and the case walks all six moods at four small windows. The ring of a note crossed the whole page from a wide band: it grows as far to the sides as up and down now. The pictures were not in the commit yet.
- **Pictures:** `docs/archive/2026-12-27-dt-4/`, before and after, desktop and phone.
- **Not proved:** no real computer with a real mouse and no other browser than Chromium. If it looks right is for Pedro's eye.

## 2026-12-27 · the promise on the privacy page (row PV-5)

PV-5 · 2026-12-27 · 19:26 to 19:44 UTC · 18 min

Model: in the commit trailer. A worker session, by the conductor's order. Pedro, 27 December, through the conductor: "the app developer will never gather user data nor use the app to train AI and LLMS. This is for everything i publish".

- **The page.** The two texts that he approved are in `privacy.html`, word for word: the first under "What the app collects", after the paragraph there; the second under a new heading "Changes", before "Contact". The date is 27 December 2026. `store/privacy.md`, the source of the page, has the same two texts, without the heading, because it has none.
- **The places.** The row was blocked first: the order named the headings "What I collect" and "Changes", and the page had neither. The conductor then gave the places above.
- **The check: no user data leaves the app.** No account, analytics, crash report or advertising. The only request code is in `engine/ambient.js` (lines 35 and 37), and it reads the app's own recordings. In Chromium, with play and each of the 72 controls used two times: no request to another origin, no cookie, no database; one key in `localStorage`. In the APK the files are inside, the libraries are Capacitor and androidx, and the plugin for Google services is off because its file is not there. The link "Privacy policy" opens a page when a person taps it.
- **Found, not changed:** the page lists the saved settings and says "Nothing else is saved", but the level of Background (`bg`, `engine/store.js` line 16) is saved too and is not in the list. It stays on the phone. "esc makes no network request" is true of the APK; the web version loads its own files from GitHub Pages.
- **Copyright.** Added by Pedro's order, through the conductor: a paragraph under a new heading "Copyright", after "Changes" and before "Contact", in his approved words, and in `store/privacy.md` without the heading. Both published pages, `index.html` and `privacy.html`, have the tag `tdm-reservation` in the head (TDMRep, the signal for machines). It was blocked for a time: `lib/LICENSE` is the MIT licence in his own name, and the first text excepted only parts made by others. His answer: "yes, use the new sentence everywhere". The new last sentence is "Parts that come with their own licence keep it.", so the MIT parts stay MIT.
- **Review:** a fresh agent tried to prove the finding wrong: it holds. One detail repaired: on the live site the link stays on the same origin; only from the APK does it go to the net. A second one compared the promise with the approved words, byte for byte: no error. A third one did the same for the copyright text and the tag, also in the build: no error in the pages, two lines of these records repaired.
- **Not proved:** no APK was built or listened to on a phone; what the Android System WebView itself sends to Google was not measured, and the manifest does not opt out of it.

## 2026-12-27 · the download link and the store checks (row ES-9)

ES-9 · 2026-12-27 · 11:13 to 11:21 UTC · 8 min

Model: in the commit trailer. A worker session, led by Conductor 16. The guarded lines are a proposal; authorization reported by Conductor 16.

- **The gate.** A change of `fastlane/` alone now runs `npm test` and the listing check, and no part of the front. `test` is a part of the gate, and `unit.full` is gone, so an app change still runs `npm test` one time, and the typecheck still runs with it. Rejected: `unit.full` kept next to the new part, which runs `npm test` twice on each app change.
- **The workflows.** `apk.yml` and `pages.yml` ignore `fastlane/**`: a merge of the listing alone builds no APK and deploys nothing.
- **The download.** The step "Publish release latest" deleted the release and its tag and made both again. Now the release stays: its tag moves, its file is replaced, and the step is red when the download does not answer 200 or the release is a draft. The lines are those of rdr (pull request 36), with the names of esc. That the delete made the draft in groovebox is likely, not proved; the release of esc was no draft on 27 December, and its download answered 200.
- **Test.** `test/latest.test.mjs`, in `npm test`: it runs the step as it stands in `apk.yml` with a stand-in for `gh` and `curl`, in 17 cases. Red with the old lines (at least 11 of 17; the number changes with the timing of two runs at once), green with the new ones. Node and bash only, because the deploy of the site installs no package.
- **Review:** a fresh agent: 0 errors, 0 should-fix, 1 minor, done (the number of red cases in this entry).
- **Left:** while the new file goes up, or after an upload that fails, the release has no file: `--clobber` deletes the old one first. The run is then red, and the next one repairs it.
- **Proof of the gate:** a wrong name in `title.txt` alone was green with the old lines and is red with the new ones.
- **Not proved:** the step at GitHub itself. Only a real run of `apk.yml` shows it; the merge of this row starts one.

## 2026-12-26 · the new icon and the store pictures (rows ICON, STORE)

ICON, STORE · 2026-12-26 · 22:40 to 22:59 UTC · 19 min

Model: in the commit trailer. A worker session of the pipeline, by the conductor's order. Pedro, 26 December: "I wanted a plain font with the circles. Go back to the first ones you drew. Those are the ones." and "Maximize the space of the circles so that they have the same spacing on the left and right."

- **One source:** `design/icon.svg`, the drawing that he chose, byte for byte. `tools/make_icon.py` makes each icon file from it; before, it drew the pan. It now needs Playwright and Chrome too, because the browser draws the SVG. Tools only, nothing of it is in the app.
- **Android:** the adaptive icon, its one-colour layer, and the old square and round files, in the five densities. The background is the colour `#1c1d1f`; the five background pictures of the gradient are gone.
- **The size in the adaptive icon:** the 96 units of the drawing take 88 of 108 dp, the same in each app of the family. Only the middle circle of 66 dp is never cut; the drawing ends 32.4 dp from the centre, inside the 33.
- **Store icon:** `icon.png`, 512 x 512, 32 bit, as Play asks (it was 24 bit).
- **Not added:** a favicon, a web manifest or an apple-touch-icon. The site had none, and the row adds no new kind of file.
- **The launch screen keeps its colour** (`#0B3558`); on Android 12 and later it shows the new icon on it.
- **Test:** `test/icon.test.mjs`, red before the change: the drawing by its sha256, each file in its size, the layers, the ground.
- **Proof:** `docs/archive/2026-12-26-icon/before-after.png`, at 48 px and larger, in a round and a squircle mask. The script of before is next to it.
- **Not proved:** no APK was built here, and nobody saw the icon on a phone.
- **Review of ICON:** a fresh agent, no error and four minor. Three are applied (a number, the line to run the script, the test asks for a clear ground). The fourth was the old pan in the feature graphic, which STORE replaces.

STORE. Pedro, 26 December, through the conductor: "redo all of the Play Store icon sets and showcase images for all of the apps, take new screenshots, update the everything that's needed to match the fonts and colors". The frame is the same in each app of the family.

- **Feature graphic:** the letters of the icon and one circle on `#1c1d1f`. The pan, the gradient and the line "handpan, breath, calm light" are gone, and so is the code that drew them.
- **Screenshots:** new ones from the app as it is: five for a phone (1080 x 1920), three for a 7-inch tablet (1296 x 2304), three for a 10-inch tablet (1620 x 2880). Each has the ground of the icon, a caption in DM Sans, one circle, and the app's own screen, not changed and not scaled.
- **Captions:** each stands word for word in the present listing; only the first letter is large now. "A slow handpan melody", "The pan grows", "What do you need?", "A slow scene", "Yours to set".
- **The 10-inch pictures are upright now;** they were 2560 x 1440. In a wide picture the frame leaves the app a strip more than four times as wide as it is high.
- **One command:** `npm run store` makes all pictures, in under a minute.
- **Dependency (why):** `@fontsource/dm-sans` 6.0.0 (OFL), for development only: the font of the captions. The scripts no longer need numpy. Nothing of it is in the app or the APK.
- **Listing text:** not changed. The title changes only its letters, see the name below; no line names the old look.
- **Test:** `test/icon.test.mjs` proves the limits of Google (sizes, 32 bit, no alpha, how many, at most 2 to 1) and that each caption stands in the listing.
- **Proof:** `docs/archive/2026-12-26-store/before-after.jpg`. The script of before is next to it.
- **Not proved:** nothing was uploaded to the Play Console.
- **Review of STORE:** a fresh agent, no error and two minor, both applied: the test asks for 8 bits a channel, and for the exact size of each screenshot.

The name. Pedro, 26 December, through the conductor: "And it's all lowercase. It's always been lowercase."

- **The installed name is "ks esc"**, not "KS ESC" as KS-NAME made it an hour before: the two labels of the Android app, `appName`, the two name tags of the page and the store title. `test/name.test.mjs` holds all of them to one constant, `NAME`; it was red on three of four before the change. KS stands in no icon, picture or caption, and on no screen of the app.

## 2026-12-26 · the installed name is "KS ESC" (row KS-NAME)

KS-NAME · 2026-12-26 · 22:03 to 22:10 UTC · 7 min

Model: in the commit trailer. A worker session of the pipeline, by the conductor's order. Pedro, 26 December: "All app names now carry KS before the name when installed standalone". KS is Kuro Suite.

- **Android:** `app_name` and `title_activity_main` in `strings.xml` (the second is the label of the icon in the launcher), and `appName` in `capacitor.config.json`.
- **Web:** esc has no web manifest, so the title of the page was the only source of an installed name. The page now has `application-name` and `apple-mobile-web-app-title`, both "KS ESC". The title of the tab stays "esc".
- **Store:** `title.txt` was "esc" and is "KS ESC". The other texts of the listing are Pedro's and did not change.
- **The same app as before:** package name, address, storage key, icons and the name inside the page did not change. Chromium gave the same id, start address and scope for the page before and after the change.
- **Test:** `test/name.test.mjs`, red on three of four before the change (the fourth guards what must stay).
- **Rejected: a web manifest.** A new one could make the browser see a new app, and the row asks only for the name.
- **Proof:** `npm test` 115 of 115; `npm run front` equal, the record is not touched; `cap sync` leaves the label alone.
- **Not proved:** no APK was built here and nothing was installed on a phone. An icon that is already on a home screen from the browser can keep its old name until it is added again.
- **Review:** a fresh agent, no error and two minor. One is applied (the line on old icons in `docs/INSTALL.md`). The other is a limit: `.agent/gate.toml` counts `fastlane/**` as docs, so a pull request that changes only `title.txt` does not run the new test in the gate.

## 2026-12-26 · three rows that waited for Pedro are closed (row ES-3)

ES-3 · 2026-12-26 · 18:49 to 18:50 UTC · 1 min

Model: in the commit trailer. A worker session of the pipeline, by the conductor's order. Records only; the app is unchanged.

- **Closed: 01, 02, 07.** Each row has its reason and date. 01 is overtaken: 0.4 is long gone. 02 and 07 have his answer: "Melody sounds great" of 20 December, after 0.26, and his approval of esc on 24 December, through the conductor, after the list of what to try on the phone. No fault is recorded with it. That approval is of the app; he said no word on the haptics, the thump, the twang or the tail one by one.
- **Row 04 stays open for one part.** The settings button is answered: he used the sheet on 20 December. The note pulse is not: no answer of his names it. The row now asks only that, 1 minute.
- **Rejected: to close 04 with the approval too.** The row asks if a thing is seen, and an approval does not say so.
- Rows 03, 05, 06 and 08 were closed on 25 December with "All good". Nothing to do.

## 2026-12-26 · a link to the privacy policy, and no Android backup (rows PL-8 and PL-21)

PL-8, PL-21 · 2026-12-26 · 17:36 to 17:56 UTC · 20 min

Model: in the commit trailer. A worker session of the pipeline, by the conductor's order.

- **PL-8.** The last line of the settings ends with one link, "Privacy policy", to https://apcanario.github.io/esc/privacy.html (it answers 200). Google asks for a way to the page inside the app. On the web it opens in a new tab, so the music plays on. In the Android app, Capacitor gives an address of another host to the phone's browser (`launchIntent` in its `Bridge.java`, read, not run on a phone). It has the vibration and the press motion of the other controls, a target 44 px high, and the keyboard reaches it after More.
- **PL-21.** `android:allowBackup` is `false`: Android no longer copies the settings into the account of the person. `store/forms.md` and `store/README.md` say so.
- **Rejected: the link on a line of its own.** It lifted the whole sheet by 33 px. In the last line nothing else moves; on a phone 360 px wide or less it takes a second line there, 17 px.
- **The proof of the front end.** The record of the looks and of the behaviour is written again from the commit of the link: a meant difference that is too wide for `known.json`, as in ESC-3 and ESC-4. The record of the long runs is not written again. The whole difference of the behaviour was read first: the Tab order has one stop more, the tree of names has the link, and "Enter on a control behind it" now lands on the link. For the looks, the app with the link hidden was compared with the old record, all 388 states and pictures: the two new places (the link and its target) are the only difference (`docs/archive/2026-12-26-pl-8/link-hidden.txt`). So the link alone makes each other difference.
- New: two tests in `test/look.test.mjs`, two cases (a tap while the music plays, a press), a line for the link in the case of the targets, two planted faults.
- Not verified: a phone, the APK, and with it the real Android backup.

## 2026-12-26 · the kit for Google Play (restructure run)

- **Done.** Store pictures of 0.29 in place of 0.22: five for phones, two for 7 inch and three for 10 inch tablets (`tools/make_store.py`). `store/forms.md`: the answers for each form, with the health form and the proof from the code. `store/README.md`: what is missing, and the steps. The app is unchanged.
- **Changed.** The feature graphic has no line about the price any more: Google advises against it, and the text was small.
- **Found.** `android:allowBackup` is `true`, so Android can copy the settings into the account of the person, and the privacy page says that they stay on the phone. It should be `false` before the first bundle. Not changed here.

## 2026-12-25 · the proof of the front end on several machines (row 21)
- `.agent/gate.toml`: `front:looks-1`, `front:looks-2` and `front:rest` in place of `front`, with their seconds. Pedro said yes to these lines. The same states and cases; `test/look.test.mjs` holds that the shares leave nothing out.
- Not measured on GitHub yet: a change of this file alone starts no test. By calculation about 4 minutes, before 7 to 8. Row 21 stays open for the measure.

## 2026-12-25 · the real rain and waves fade in (restructure row ESC-7, second part)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order. Row 20, and the answers to rows 03, 05, 06 and 08.

**Pedro's answers**, on question cards, 25 December 2026, 21:49 UTC, through the conductor. "Is esc clean when you use it for 5 minutes?" (See, the Breathe cards, the background slider): "All good". "Should esc play the real rain and wave recordings?": "Fade in the real ones". Nothing else in this entry is his word.

- **The recordings fade in** (`engine/ambient.js`). The drawn rain and waves start at once, as before. When a recording is there, it comes in over 10 s while the drawn sound goes, with equal power, and it stays; then the drawn sound stops. With no net the drawn sounds stay. The drawn sound is not moved to another wire, for that can click: a second way with the gain 0 to -1 takes it away.
- **Measured** (`docs/archive/2026-12-25-esc-7-answers/fade.mjs`, its answer in `fade.txt`: the app's own module, rendered offline). The level of each second is within 0.2 dB of what the two sounds give with the weights of the fade, so the fade adds no dip and no jump of its own. In loudness the two are near each other without a new number: rain -35.8 LUFS drawn and -34.7 recorded, waves -29.9 and -29.6 (`loudness.mjs`). The colour goes over step by step: the share of the waves above 1 kHz is 8 % drawn and about 35 % recorded. No click: the largest bend of the wave in the fade is not above that of the recording alone. After the fade it is the recording alone.
- **A change in the middle** (the same script; and `page.mjs`, the page in Chromium with real audio, eight cases): a mood, See and back, rain off and on, pause and play. The levels follow the change and the fade alike, within 0.3 dB. The fade is before the gain of the layer, so nothing can cut it.
- **The recorded waves move more than the drawn ones, and not with the breath.** Real waves arrive: up to 11 dB from one second to the next, the drawn ones 6 dB. The drawn waves swell with the breath clock; the recording has its own pace. That was so whenever it played (portfolio notes, 20 December), and now it is what one hears after the first seconds. `docs/SPEC.md` §3 and §14.3 say it.
- **The loop of a recording has no timer any more.** Its last 2 s are laid over its first 2 s with equal power, and the browser loops it. Before, two linear ramps crossed, which for two sounds that are not alike is a dip of 3 dB in the middle (by calculation), and a timer had to be on time. Rain is 43 s long, so its seam comes each 41 s. Measured now: the seam of rain is as level as the rest, and so are the other four.
- **Decided by the run, not by Pedro, easy to undo: leaves, birds and river load when the settings open** the first time. At play 2.7 MB are loaded and not 8. The page after play takes 164 MB, before 215 MB (one run each, after a forced collection). After the settings were open it is 275 MB, before 254 MB: the recordings of rain and waves are in use now. One that is chosen before its recording is there starts drawn and fades over; row 20 said it would come in later. This way no choice is silent, and there is one rule for all. A drawn river or drawn leaves are 7 to 9 LU quieter than the recording, so there the fade also gets louder.
- **Decided by the run, not by Pedro, easy to undo: the lighter drawing of a lit note** (`opacity:1` in `@keyframes hit`, style.css). While the music plays the browser draws 0.14 s in each second, before 0.41 s (`docs/archive/2026-12-25-esc-6/frames.mjs`, one run each). At rest each pixel is equal. **Row 20 said at most 50 pixels by at most 10 of 255; that was too low.** Over all the screens it is at most 146 pixels by at most 32 (a tablet), and on a phone 56 by at most 16, all on the edges of lit fields.
- **The proof has a rule for these pictures** (`pictures` in `test/front/known.json`): four states on four screens, at most 200 pixels, by at most 40. Every other picture is held as before, and a rule for a whole picture with no limit is refused now. A lit field that is a tenth less bright was tried: found in each of 12 pictures (3,711 to 10,631 pixels).
- **Proof:** `npm run front` is EQUAL: 388 states and pictures (17 of them drawn again, inside the limits), 130 cases, 14 long runs, 7 of 7 strokes. `tools/look.py`: no script error, the largest peak 0.66, no click. No record written. `test/ambient.test.mjs` is new: six tests of the fade, the change in the middle, no net, a broken file, and what is loaded when.
- Ruling: a recording that the net did not bring is asked for again when the settings open; a missing or broken one is not. Cost if wrong: a request.
- Not verified: a phone, the APK, Safari, Firefox, and how it sounds. Only Pedro's ears say that.
- **A fresh agent tried to break it** (`docs/archive/2026-12-25-esc-7-answers/reader.md`): the fade held, sample by sample, and so did the seams of all five recordings. It found two faults, both repaired: one call that a WebView from before 2023 does not have would have stopped the whole app there, and a file that is missing or broken was loaded again each time the settings opened.

## 2026-12-25 · the repaired library, and esc's own copies of the repairs go (restructure row ESC-7)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order. Row 18.

- **`lib/` is of the toolkit at `da3b95a`, with the lock:** `hidden-controls.js` is in the lock now, with its contract and its guide, so each file of `lib/` is. `take.py --check lib` has no line.
- **`draws()` of `engine/main.js` is gone.** `noThrow()` of `lib/core.js` does it now: it keeps a finger that comes back, it takes the shell of the pan, and it runs for the slide view, which the app draws (`data-controlled`). The source of esc's own `hidden-controls.js` in `docs/plans/esc-2/lib/` is gone too.
- **What came with the lock and does nothing here:** the shared code of `field` and `select` in `core.js`, one line for a search field in `lib.css`, words in guides and contracts. esc shows no radar, no bloom and no sphere, and takes none.
- **Proof:** `npm run front` is EQUAL: 388 pictures, 130 cases, 14 long runs, 7 of 7 strokes. No record written, nothing new in `test/front/known.json`.
- **The two cases are red on the old library** (81103dd, without `draws()`; `docs/archive/2026-12-25-esc-7/proof.md`): five of the seven strokes lose 8 of 8 taps, and "see: the touch that brings the controls back presses nothing" and "see: with a card" are DIFFERENT. They are the cases of ESC-4 and ESC-5; no new one was needed. The four planted faults of the strokes named `draws()`; they plant the same faults in `lib/core.js` now, and all are found.
- **Two differences that the proof does not see**, found by a fresh agent (`docs/archive/2026-12-25-esc-7/reader.md`), both from the library. Two fingers that start slowly on the pan and then draw: the next tap was lost 4 of 4, now 0 of 4. On a computer in See: after a right click whose release the browser's menu keeps, the controls stayed; now they go after 5 s.
- Known, old and new: when a second finger, outside the pan, ends a stroke of two fingers, the next tap can be lost (3 of 3). The page does not listen there.
- Ruling: the row said that the two tests of `test/lib.test.mjs` for a part made here go. They stay: the way to make a part here stays in `AGENTS.md`, and no test is removed. Cost if wrong: two tests with nothing to look at.
- Ruling: the contract, guide and bare markup of hidden-controls in `docs/plans/esc-2/lib/parts/` stay, as those of the other parts did: `docs/plans/esc-2/check.mjs` plays them (8 checks passed).
- Not verified: a phone, the APK, Safari, Firefox, a real menu of a browser.

## 2026-12-25 · sooner ready, less memory, a shorter proof (restructure row ESC-6)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order. Nothing that a person sees, hears or feels under the finger changes. All numbers: before and after on the same machine (4 cores), the scripts in `docs/archive/2026-12-25-esc-6/`.

- **First load** (`measure.mjs`: the built site over HTTP/2 with gzip, a phone on slow 4G, a processor 4 times slower; the median of 7): ready for a tap after 1.32 s, before 1.53 s; the last font after 1.69 s, before 1.80 s; the first picture the same (0.60 s), 51 requests and 201 KB the same. The browser found the scripts step by step, in four turns. `tools/build.mjs` writes one small script into the page that asks for all 37 when the styles are there.
- **Memory while it plays:** the page takes 279 MB, before 325 MB (the mean of minutes 1 to 10). A layer that plays its synthesised stand-in never changes to its recording, but the recordings of rain and of waves stood decoded in the memory all the same (51 MB). Now they are let go (`engine/ambient.js`). They are loaded and decoded as before, so the same sources start at the same time, also on the next visit, which has them from the cache.
- **Ten minutes of use** (`memory.mjs`: notes, settings, moods, See): from 255 to 317 MB, before from 304 to 340 MB. Right after play the two are the same, until the browser collects by itself. In both the page grows from minute 5 to minute 10 (257 to 317, before 306 to 338) and the JavaScript heap does not (3 to 4 MB). If that goes on in an hour was not measured.
- **Frames** (`frames.mjs`): not changed. What it found is question 2 of row 20.
- **The proof of the front end** takes about 330 s, before 365 s, on one machine. The picture comes from the browser itself and not from `page.screenshot()`, and the layout in another size before it is not drawn any more. All 388 pictures are equal to the record, which is not touched. **The check on GitHub gains nothing from it:** 445 s for this proof in pull request #23, 435 s in #22. It draws only 26 of the pictures there. Only the shares bring that check under 5 minutes.
- **The proof can be shared over machines** (`--part 1/2`; `npm run front:looks-1`, `front:looks-2`, `front:rest`): 109 s for each half of the looks, 108 to 124 s for the rest. A test holds that the shares leave nothing out. The check of a pull request took 7 min 52 s, 7 min 15 s of them this proof on one machine; the lines that start the shares are in a guarded file, so they are not in this change (row 21).
- **Row 19, the wheel of a mouse:** the case waits for the scroll, and a limit of 30 s only ends a sheet that never scrolls. With 32 pages at once the scroll came in 96 of 96, the last one after 1.4 s: it is late and never lost. A planted fault, a sheet that does not scroll, is found.
- **Row 14** is done to the end: no case of the record has "TODAY: FAULT" any more.
- **A fresh agent tried to break it** (`docs/archive/2026-12-25-esc-6/reader.md`) and did. The first version did not fetch the recordings that nobody would hear: 2.6 MB less at play. But then they are not in the cache either, and on the next visit the synthesised waves played in place of the recording. That version is out.
- **A picture that was red by chance:** in forced colours the browser takes the mark of the pointer from the settings button behind the open sheet on its own time. 1 of 24 pictures had it before, 9 of 24 with the faster picture. The picture waits for that state now: 48 of 48 equal. The built page has a test too (`test/engines.test.mjs`).
- **Tried and not taken.** To ask for the scripts in the head: ready after 1.07 s, but the first picture 0.4 s later. To ask for the fonts early as well: ready and the first picture both later than that. A new page in a kept browser context for each state of the proof: 10 to 20 % of the opening, for less isolation. `will-change` on the tone fields: a third of the drawing, but the fields stand up to half a pixel elsewhere (`transform`), or their edges differ by more than the proof forgives (`opacity`); the proof was not made softer.
- **For Pedro, row 20:** three questions. The largest: when play is the first touch, the rain and the waves that one hears are the synthesised ones, always. On 20 December this was written down as "may"; it is each time, also when the files are there at once.
- Row 18 has its steps prepared. The toolkit has not the two repairs yet (`5acf253`).
- Known: the numbers of the load are of a simulated line, which shares itself evenly between all files. A real line, and the live site, were not measured.

## 2026-12-24 · the parts come from the toolkit with the lock, and a quick stroke takes no tap away (restructure row ESC-5)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order.

- **The lost tap.** Chromium takes a finger that leaves the glass while it still moves for a throw, also where nothing scrolls. The next tap, on any button, then only ends the throw and gives no click. In esc, a quick stroke and then a tap on a mood: the tap did nothing in 8 of 8, from a tone field, from the ding, from the shell of the pan, over the bands and from the edge of the slide view. Now 0 of 8 for each: a place where a finger draws takes the moves of the finger for itself.
- **esc does it itself for both places** (`draws()` in `engine/main.js`), because `noThrow()` of the library does less than esc needs, in three ways. It measures how far the finger is from its start now: a finger that goes out and comes back is let go, and the next tap was lost in 8 of 8. The handpan says it for its fields, and in esc a stroke can begin on the shell too. The bands say it in `sync`, and `core.js` does not call that for a part with `data-controlled`, which the slide view is: with the library alone it lost 8 of 8 as before. All three are told to the conductor for the toolkit; row 18 of the backlog takes `draws()` out again.
- **A fresh agent played the app** with quick strokes and taps, old beside new (`docs/archive/2026-12-24-esc-5/reader.md`). It found the finger that comes back, which the author's strokes did not have. Its other strokes lost nothing in the new app: 0 of 60 on the pan (old: 30 of 60) and 0 of 30 on the slide view (old: 15 of 30). Notes, vibrations and scrolling are the same. Its report is of the version before `draws()`; the strokes that come back were run again on the last version, 0 of 42 lost, and 36 of 42 in the old app.
- **The two sliders** are native ranges. The toolkit found the same fault there, and a page can do nothing about it. In esc it was not seen, not in the old app either: 0 lost taps of 48 (`docs/archive/2026-12-24-esc-5/measure.mjs`) and 0 of 76 by the fresh agent. No code goes round it.
- **`lib/` is of the toolkit at `81103dd`, with the lock:** button, choice, sheet, slider, handpan, bands, breath-ring, scenes. `slider-ticks.js` is gone: the tenths are `data-ticks` of `slider.js`. Each part has its contract and its guide beside it now, and `lib/` has its licence.
- **`hidden-controls.js` is not taken.** The file of the toolkit does not have the two repairs of ESC-4; with it, the touch that ends See would press what is under it again. esc keeps its own, with its source in `docs/plans/esc-2/lib/`, by the conductor's word. So `take.py --check lib` has one line, "hidden-controls.js: not in the lock", until row 18 of the backlog.
- **The pan has `data-room="none"`**: the library places it in its whole box, and the line of `style.css` that did it is gone. All pictures and boxes are equal; one computed value is another one, `container-type` of `#pan`, and stands in `test/front/known.json`.
- **The proof has a fourth part, the strokes** (`test/front/strokes.mjs`): real time, a busy page, seven strokes, each one eight times with a tap after it. The touches carry their own time, 12 ms apart, so that a slow machine sees the same stroke; without that the old code lost 0 to 3 of 8, by chance. Four planted faults, all found.
- Known: the case "sheet: the wheel of a mouse" can be red by chance on a loaded machine. It was red one time here with other browsers beside it, and the app of `main` misses it too (3 of 126). The test is not changed; row 19 of the backlog.
- Ruling: the strokes run last and alone in `npm run front`, for time is real there. Cost if wrong: 40 s.

## 2026-12-24 · three answers of Pedro: the fade, the phone call, the name of the play button (restructure row ESC-4)

Model: in the commit trailer. The same worker session, after pull request #20 was merged (`e259f78`). It ends rows 16 and 17 of the backlog. Pedro answered through the conductor, 24 December.

- **Row 17, question 1, Pedro: a.** Pause, play and pause again within 1.5 s: the timer of the first pause put the audio to sleep in the middle of the second fade. Each pause clears that timer now and has its whole fade.
- **Row 17, question 3, Pedro: a.** When the system took the audio while the music plays, the first tap on play paused and only the second played. Now the first tap brings the music back, and the next one pauses. Checked on real audio with a call that is simulated (`docs/archive/2026-12-24-esc-4/call.mjs`).
- **Row 16, Pedro: a.** The play button is called "Play" or "Pause" for a screen reader, for what a tap does. It was "Play or pause". Nothing on the screen changes. `aria-pressed` is not used: a name that changes and a state that changes would say it two times.
- **Row 17, questions 2 and 4: left as they are**, by the conductor's decision and not by Pedro's: two of the four cards on a low phone on its side need a scroll; a very fast tap can hit a setting that comes by.
- **The proof:** three new cases, each red in the app of before, and three planted faults. The 14 long runs are equal. In the record of the behaviour only the name of the button changes in the old cases; the record of the looks is not written again.
- Known: while a call has the audio, the button still shows the two bars and is called "Pause".

## 2026-12-24 · taps that were lost, a note that was cut (restructure row ESC-4)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order. Row 14 of the backlog.

- **A tap while the settings leave** (0.32 s). Before: the settings button, and all else on the page, did not hear it. Worse, and not in row 14: the leaving sheet still heard it, so a tap on play turned the sound Brown on. Now the scrim takes no touch, and the sheet takes none from the moment it closes: the tap is for what the person sees.
- **More, tapped while it closes:** before, a second "close" vibration and it stayed closed. Now it opens, from where it is.
- **The tone fields have names** for a screen reader: "A 3", "B flat 3", "F sharp 4". They follow the mood. The ding keeps its "D". Nothing on the screen changes.
- **A note after a pause.** Before: a note on the pan up to 1.5 s after pause went down with the music, and was cut when the audio slept. Now it has a bus of its own and rings to its end; the music goes on fading on the old bus. Measured on real audio in Chromium (`docs/archive/2026-12-24-esc-4/hear.mjs`, three times), a note 0.5 s after pause: peak level 0.016 to 0.018 before and 0.074 to 0.088 now; 2.4 s later 0 before, and it still rings now. A note at 3 s was right before and is now.
- **Breathe on a phone on its side:** before, the four cards lay on each other. Now they stand two by two over the width of the screen (844 x 390). On a lower screen (915 x 332, a browser with its bar) they scroll. A portrait phone has the cards as before.
- **Targets of 44 px:** chips (35 and 41 px), done (31), next (29), and with the same rule the mode bar (38), the settings button and the eye (40) and "again" (43). An element that is not drawn (`.reach`) is the target; no control is drawn larger. In the two rows of scenes a target ends at the middle of the gap and grows to the other side.
- **The pace after a reload:** a browser that puts an old value back (Firefox does it; here it is simulated, before the script and after it) showed a thumb at 80 while the pace was 30. The app writes its own values now, for Background too.
- **See: the touch that brings the controls back presses nothing.** Not in row 14; it was in the reader's report of ESC-2 as a fault that stays. Before, that touch stopped the music when play was under it, and stopped a running card of Breathe when it was on the ring. SPEC §7 says that a tap brings them back, and no more. The repair is in the part (`docs/plans/esc-2/lib/hidden-controls.js`, its contract and its check).
- **A long session of a fresh agent** by touch emulation, on real time and real audio, old beside new (`docs/archive/2026-12-24-esc-4/reader.md`). It found these faults, and all are repaired:
  - The first touch of a page on the pan made no sound, and the second touch played both notes. A browser lets the audio begin when a finger lifts, and nobody asked it then. The note sounds at the lift now. Of notes that waited long, those of the last 0.25 s sound (a chord, a roll), and not all in one heap.
  - A tap on the pan in the 0.32 s after Breathe started a card that was fading out. A view that fades out takes no touch now (the cards, the ring, the slide view).
  - A slide that began on the shell between two fields died: the browser took the finger. `#pan` has `touch-action:none` now.
  - In See, the pan went away under a finger that slid for more than 5 s. The seconds begin when the finger leaves now.
  - The slide view was not there for 0.32 s after Play: it heard nothing, and then stood there at once. It fades in now, as SPEC §8 asks ("Circle and Slide cross-fade"). This is the one motion of this row that an eye can see.
  - A double tap on a card started it and stopped it; one on More changed a chip or moved Background from 90 to 50; one on `done` or on the scrim acted on what is under it, which the first repair of this row had made. One rule for all: when a tap moved something, a second tap at that place (20 px) within 0.35 s does not go to another control. The same control hears each tap.
- **The proof.** 34 new cases (127 now) and 29 more planted faults: 83 of 83 are found. The app of before (`3494495`) is red in 39 cases, and each of them is a repair of this row. The 14 long runs with 4,078 notes are equal, without an exception, and their record is not written again: no run has a note of the hand after a pause. The record of the looks and of the behaviour is written again from `23d8d51`, after its whole difference was read on all 388 states: `pointer-events` and `touch-action`; the new `.reach`, which is not drawn, and the scroll height that it gives to its button; the end of a delay in the slide view; the four cards on the phone on its side, the one picture that is another one. 30 pictures in the middle of a motion differ in 2 to 15 colour values by at most 8 of 255; nobody sees that.
- `front.mjs` has `--what looks,cases,runs`, so that one part can run alone.
- Not taken from the board: 09 (the pages of the makers with an Akebono layout are not reachable from here; a search found no second source with its notes), 10 and 11 (they need other recordings), 12 (Pedro's ears), 01 to 08, 13 and 16 (they wait for Pedro).
- Ruling: a bus of its own for the note, and not the old bus with its level up again. Up again brings the end of the music back, just after a person pressed pause. Cost if wrong: one more bus for 2 s.
- Left as it is, and known: the first note after a pause is softer in its first 0.1 s (about 5 dB), as the first note of a page always was, because a new limiter opens in 0.3 s (measured). A tap in the first 0.3 s after the settings button can hit a setting that comes by. A finger that scrolls the settings and begins on a slider moves the slider. When the system takes the audio while music plays, play needs two taps. Pause, play and pause again within 1.5 s cuts the second fade; a repair changes what is heard, so it is a question for Pedro.
- Ruling: the sheet lets a touch through as soon as it closes, and not when its motion ends. Cost if wrong: a fast second tap beside `done` acts on the page.

## 2026-12-24 · the pan on the handpan of the library, the gate, the guides, the case folder (restructure row ESC-3)

Model: in the commit trailer. A worker session of the restructure run, by the conductor's order after pull request #18 was merged. No row of its own; it ends row 15 of the backlog. One commit for each point.

- **The pan: Pedro said yes** (through the conductor, 24 December). The round pan is `data-part="handpan"`: `lib/instruments/handpan.js`, `handpan.css`, `frames.js` and `instruments.css` come with the lock (toolkit `10a9068`; the newest toolkit, `dfc03b6`, has the same bytes). esc makes the sound and the vibration in the listener of `partchange`, and shows a hit at the time of its sound.
- **Equal:** a tap, the notes, the strength .8, the light and the ring of a note, the vibration and that it comes after the sound, two fingers, the slide view. The 14 long runs with 4,078 notes are equal to the record of before the pan.
- **New, for a hand:** a finger that slides from one field into the next plays the next one, at .75, and not one field two times in a row; a finger that comes down on the shell and slides into a field plays it. A tone field does not sink under the finger (the library lets no field change its size).
- **New, for a keyboard and a screen reader:** Tab stops one time at the pan; the arrows go to the next note, Home and End to the lowest and the highest; Enter and Space play. A click with no touch plays. The pan is a group. This repairs a fault that the proof named ("keys: Enter on a tone field"). The eight tone fields still have no name.
- **New, for a mouse and a pen:** only the first button plays; a pen plays as hard as it presses.
- Each field stands up to half a pixel elsewhere: the layout of the part gives it a place and the browser rounds that, where esc moved it with a transform.
- **The proof.** Before the yes, `npm run front` against the record of `main` was red in exactly this: 10 of 91 cases and 168 of 388 pictures, all on the pan (`docs/plans/esc-2/pan/front.txt`; what a hand feels: `docs/plans/esc-2/pan.md`). After the yes the record of the looks and of the behaviour is written again from the commit of the pan (`a05fed8`), which is the rule for a difference that is meant and too wide for `known.json`; the record of the long runs is not written again, and is equal. Two new cases: a slide from field to field and from the shell, and the keys. 93 cases, 388 states, 54 of 54 planted faults. Cost, processor six times slower, in See while notes play: a frame 4.29 ms before and 4.31 ms with the part, a tick 0.30 ms and 0.30 ms.
- `style.css` gives the layout of the library its own `--pan`, `--x` and `--y`, so that the pan fills its stage as before (the layout keeps room for a tile of the toolkit's board). A page from a cache that is older than the part keeps the old places of its fields.
- Not verified: a phone; a screen reader.

- **`.agent/gate.toml`, allowed by Pedro** (through the conductor): `"engines/**"`, `"lib/**"`, `"docs/plans/esc-2/lib/**"` and `"tsconfig.check.json"` in `force`, and `typecheck = "npx --no-install tsc -p tsconfig.check.json"` under `[unit]`. Nothing else in that file. The check `guard` is red for it until the conductor sets its label.

- **The guides in the final form** of the toolkit (`ui/guide.schema.json`, `ui/guide.md`, `ui/guide-check.mjs` at `dfc03b6`). Each of the five guides has examples that are whole pages now (`<part>.<name>.html`: the styles, the markup, a script that mounts it from `./lib/`): eleven files, the first of each a good one; the example of the bands makes a tone, that of the ring runs a breath, that of the scenes draws two pictures. `status.since` is the commit of esc in which the part came; the conductor writes the toolkit's. The bare markup of the halo is `halo.html`. `guide-check.mjs` on a scratch copy of the toolkit's `ui/lib/` with these files in it: 7 guides, 0 faults. `docs/plans/esc-2/check.mjs` mounts each example as the toolkit's rule 5 does: its part, each element that its contract does not call optional, no error.
- **One part does not fit the form:** `slider-ticks` is more for `slider`, on the same element, so it has no `data-part` of its own, and rule 5 asks for one. It is right as 20 lines in `slider.js` of the toolkit (`data-ticks`, `data-held`), with its lines in the guide of the slider. The conductor decides.

- **The case folder**, approved by Pedro (through the conductor): `portfolio/case.toml`, `case.md` and `diagrams/loop.json` are those of `docs/plans/pf9b/esc/` of `apcanario/portfolio` at `c4f70db`, byte for byte, with three exceptions that the order names: the key `next` of `[outcome]` is out (it named an app store; no other line does); the count of tests is 101 and not 100, with its source (`npm test` at `2bb4dfb`: 101 of 101); nothing else. `portfolio/facts-allow.txt` is new, with the lines of its `facts-allow-new.txt`. The portfolio's `tools/check.py` on a scratch copy: 0 errors, 2 warnings (`learned` has 64 words; no ledger). **The ledger of `restructure/PF2` is not taken:** with it the check has 1 error, the number 101, which no row of the ledger holds. With one more line in `facts-allow.txt` (101) it passes; that file is Pedro's, so the line waits.

## 2026-12-24 · esc on the shared library (restructure row ESC-2)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. One commit for each point, so that one can be taken back alone.

- **Base:** `npm test` 100 of 100 and `npm run front` equal on `main` (`070c8f4`) before any change: 388 states, 90 cases, 14 long runs with 4,078 notes.
- **The six engines have the lock.** `take.py --engines clock sound-start stage haptics pitch wake-lock --into engines` at toolkit `10a9068`: each file is byte for byte the one that esc had, and `engines/lock.json` names all eight files. The source of the six (`docs/plans/esc-1/engines/`) is in `docs/archive/2026-12-24-esc-1-engines/` now: the toolkit has the modules and their interface tests. `test/taken.mjs`, a copy of the toolkit's `gate/adopt/taken.mjs`, holds `engines/` to the lock in `npm test`; the test that compared copy and source is gone. The proof with rdr's numbers (`docs/plans/esc-1/rdr.test.mjs`) stays and reads `engines/`.

- **Parts that the library lacks** are written here in its form: the source in `docs/plans/esc-2/lib/` (behaviour, contract, bare markup, guide), a plain copy in `lib/`, and `test/lib.test.mjs` finds a copy that differs or a part with no contract. The conductor brings them into the toolkit; then `take.py` gives them the lock.
- **`slider-ticks`** (more for `slider`): `data-ticks="10"` on a slider sends `partchange` with `{ tick, from, value }` when the value comes into another step; `data-held` while a finger is on the range. In esc: the vibration of a tenth is one line in the listener of the sheet, and the glow reads `data-held` (it was the class `held`). The step is read again when a finger or a key comes down, so a value that the browser put back after Back gives no wrong first vibration (a small repair). Sliders, sheet and chips: 141 states and 60 cases equal.

- **`hidden-controls`**: a surface whose controls go away and come back. The app writes `data-armed` (See is on) and `data-after` (5, or none); the part hears the touches, counts the seconds, asks with `partchange` `{ hidden, by }` and writes `data-hidden`; `stay(part)` counts again. `data-keep` marks a place that is played or read. In esc the body is the part; `arm()`, its timer and the listener of all touches are gone from `engine/main.js`; the look still reads the classes `see` and `hush`, which `render()` writes. A no to `time` while the sheet is open. See, the sheet, the pan: equal, and the 14 long runs.

- **`breath-ring`** (`lib/instruments/`): the app gives a clock, `follow(part, read)`; the part asks it in each frame while the breath runs, writes `--at` on the ring, the word and the line only when they are new, and sends `partchange` at each new phase. Its layout is a file of the part (`breath-ring.css`, loaded by the page): the place and the size of the ring, the word and the line went there out of `style.css`, which keeps the look. The **halo** is its small form (`data-form="halo"`, `phase(part, kind)`): the class `in` or `out` is the attribute `data-phase` now. In esc `guide()` and its own animation frame are gone; `breath()` says where the breath is; the vibration of a phase is a listener. `--at` goes in steps of 0.0002, so that the ring has the same scale with four places as before. The maths (`engine/breath.js`), the words, the cards and the vibration stay in esc. Breathe, See and the home screen: 67 states and 23 cases equal, and the 14 long runs.

- **`bands`** (`lib/instruments/`): the slide view. A strip of fields, the lowest at the foot and one and a half times as high (`bands.css`, the layout of the part). A finger hits the field that it comes down on and each field that it comes into, at .75, never one field two times in a row, each finger on its own: the gestures of esc, as they were. `partchange` `{ value, strength, by, item }`; `play(part, value)` for a note of the app; `wear(part, { hit })` for the drawing of a look. In the form of the library it has keys and a click for a screen reader too; esc does not get them yet, because its bands are no buttons (`data-controlled`: no role, no tab stop). In esc the four listeners of the slide view are gone; `flash()` lights the tone field itself and the band through the part. The whole proof equal: 388 states, 90 cases, 14 long runs.

- **`scenes`** (`lib/instruments/`): one canvas that shows one of many drawings. `scenes(canvas, { stage, read, drawings, under, fade, failed })` asks the app in each frame, fades each colour from the old to the new, draws what lies under each scene and then the scene, and drops one that throws; it gives back `{ run, draw, cut, stats, failed }`. The engine `stage` is an argument: a part imports no engine. In esc `engine/visual.js` keeps the list of the six scenes, `sceneFor` and a `Visual` of twelve lines that says what `look()` gives; `run`, the fade and `draw` are in the part. `engine/capture.js` calls `cut()` for colours with no fade; `tools/look.py` empties the counters and does not replace them. The frames of the long runs are equal: how many, when, and the sum of each call to the canvas.

- **`button` of the library**, with the lock (`take.py button choice sheet slider --into lib`, toolkit `10a9068`; the other files did not change): the eye is one, and the library turns its `aria-pressed` and says `partchange`. **The play button stays out as a part of its own:** its two states are `aria-pressed` of this same `button`, and esc cannot write that without a new word for a screen reader ("pressed"); it is marked `data-part="button"` and waits for Pedro's yes.

- **A repair: a keyboard gets out of See.** Before, Enter on the eye took the controls and the focus away, and no key brought them back (`test/front/cases.mjs`, "see: a keyboard gets out", marked as a fault). The part `hidden-controls` repairs it: a key brings the controls back, the focus goes back to the control that had it, and Enter, Space, Escape and Tab do nothing else then; a key while the controls show counts the five seconds again; a key with Control, Alt or Meta is left alone. The block of that case in `test/front/record/behaviour.txt` is the new answer of the app (made from the working tree, two times equal, that block alone), the word `fault` is gone from the case, and one new case shows the whole way: a key, the wait of five seconds, Enter on the eye. A finger feels no difference. This is the one difference of the row that a person can notice.
- **Eleven more planted faults** (`test/front/plants.mjs`), all found, and a twelfth for the keys of See: in each of the five parts, in the script and in the layout. Three of my first plants were not found, because they aimed at a case that does not go that way; the plants were wrong, not the proof.

- **The parts alone, in a real browser** (`node docs/plans/esc-2/check.mjs`, not a part of `npm test`: it needs Chromium): each of the five with its bare markup, on real time. Seven checks: the keys, the click of a screen reader, the roles and the hit that a part shows itself, which esc does not use; two fingers; a mouse that leaves the strip; a drawing that throws. It found one fault: a key with no focus did not reach a surface that is not the body.
- **Cost**, processor six times slower, old beside new in turns (`docs/archive/2026-12-24-esc-2/cost.txt`): a frame of a scene 4.85 ms and 4.66 ms, a frame of the breath ring 0.16 ms and 0.17 ms, a tick of the clock 0.34 ms and 0.33 ms (mean). `tools/look.py`: no script error, each scene under 1.6 ms a frame.
- **A fresh agent** that had not built it tried to break it in a real browser, old beside new (`docs/archive/2026-12-24-esc-2/reader.md`). It found four things, all repaired: on the slide view a band sounded again when a finger lifted late near its edge, and a click with no touch played a note (the click of the part is for a button only now); an old page from a cache with the new `style.css` had no bands and a ring of 4 px (`style.css` imports the two layouts; the halo keeps its old class too); F11 and the volume keys brought the controls back in See (left alone now). It stays: in See, Enter on a control that still has the focus only brings the controls back. Equal: fast presses of play, a frozen tab, the auto-hide to 0.1 s, two fingers, reduced motion, a scene that throws, `?capture=1`.
- **The pan waits for Pedro.** The handpan of the library slides from field to field and answers to keys; that changes what a finger does. It is the last commit of a second branch, `restructure/ESC-2-pan`, with no pull request: `docs/plans/esc-2/pan.md` there has what a hand feels and the proof. Rows 15 and 16 of the backlog ask Pedro.
- **What in esc does not run on the library or an engine, and why:**
  1. The round pan: it waits for Pedro (the branch).
  2. The play button's two states: `aria-pressed` is a new word for a screen reader (row 16). The diff: `aria-pressed="false"` on `#go` in `index.html`, and in `render()` of `engine/main.js` the line `set($('#go'), 'aria-pressed', S.playing);`.
  3. More: `disclosure` of the library is a native `details`. That is another element and other words for a screen reader, and More would lose its fold of 0.2 s unless the app holds it.
  4. The press (the class `down`): the library says that a press is `:active` in the CSS of a look. esc sets a class in the task of the touch and takes it away when the finger leaves, so that the motion begins at once on a phone.
  5. The light of a chosen chip, the ring of light of the play button, the title that comes in, the fold of More, the ring of a note: one-shot effects of the look, written as script. No behaviour: nothing to share.
  6. The slide view has no keys and no name for a screen reader, though its part has both: its fields are no buttons. One decision with the pan.
  7. The halo moves in 4 s and 6 s, written in `style.css`, whatever the pattern is. It shows only with Settle, where these are right. The part can take a length later.
  8. The cards of Breathe: `card` of the library is a contract with no code, and they follow it; nothing to take.
  9. The sound (`engine/pan.js`, `ambient.js`), the melody (`gen.js`, `moods.js`), the breath maths (`breath.js`), the palettes (`theme.js`), the scenes' drawings, the vibration patterns and levels (`haptic.js`): esc's own data and sound. The storage (`store.js`, 35 lines): no engine has it, and one app is not enough for an engine.
- Ruling: `--at` of the breath ring goes in steps of 0.0002 and not of 0.0001, so that esc has the same scale with four places as before. Cost if wrong: another look that wants finer steps on a ring of more than 5,000 px.
- Ruling: the five parts are in the form of an instrument (`breath-ring`, `bands`, `scenes`: one app is enough there) or of a standard part (`slider-ticks`, `hidden-controls`: the entry rule asks for two apps or a WAI-ARIA pattern, and they have neither). Cost if wrong: the conductor keeps the two out of the toolkit, and they stay as plain copies in esc.
- Ruling: `bands` is a part of its own and not a second layout of `handpan`, because its gestures are those of esc today and not those of the handpan (a finger that comes down in the gap plays nothing; .75 for the first touch). Cost if wrong: after Pedro's word on the pan, `bands.js` goes and `bands.css` becomes a form of the handpan.
- Ruling: esc says the look of a hit itself (`wear(part, { hit })`) and shows it at the time of its sound (`data-controlled`), so the light begins with the note as before and not 5 ms earlier. Cost if wrong: none for a person; one attribute.
- Ruling: the play button gets no part of its own. Cost if wrong: the conductor writes one in the toolkit (its plan has a play button in batch 4), and esc takes it.
- Ruling: the body keeps the classes `see` and `hush` beside the attributes of the part, because the look and the proof read them. Cost if wrong: two names for one state.
- Ruling: `tools/lib.mjs` stays, as in ESC-1, though its list of files is old. Cost if wrong: 16 lines that nobody runs.
- **For Pedro's yes**, because a worker does not change the gate (the same as after ESC-1, still open): in `.agent/gate.toml`, `"engines/**", "lib/**"` in `force`, and `typecheck = "npx --no-install tsc -p tsconfig.check.json"` under `[unit]`. Without them the checks still run: a file in no list starts all of them.

## 2026-12-24 · seven engines come out of esc (restructure row ESC-1)

Model: in the commit trailer. A worker session of the restructure run. No row of the backlog: the run's direct instruction. The app looks, sounds and feels as before.

- **The proof first** (`test/front/run.mjs`, a part of `npm run front`): 14 long runs with 4,078 notes, each with its time, pitch, level, side and a sum of its audio calls; the vibrations, the screen lock, and the frames of the canvas (how many, when, size, still or live, a sum of what is drawn). Six moods, six scenes, three seeds, the four cards, the pan, a tab in the background, a phone call, on and off fast. The record is of `67dcc9d`, two times equal. Nine planted faults, all found. 20 s more.
- **`lib/` again**, with `take.py`, at `f3472af`: `core.js`, `sheet.js`, `slider.js` are newer; the look, the cases and the runs are equal.
- **The loose type check** is a part of `npm test` (`test/types.test.mjs`, `tsconfig.check.json`, new package for development: `typescript` 7.1.2, not shipped, because the check needs it). 24 errors in the app, all repaired with no change of behaviour, none silenced; the 25th was in `lib/` and went with the new copy.
- **`engines/`**, new: small modules that rdr can take too. `random` is a copy from the toolkit with its lock (`f3472af`); the melody has the same numbers. `test/engines.test.mjs` holds each file to the lock or to its source, runs the interface tests, and follows each file that the page loads from `index.html` to the list of `tools/build.mjs` (the site and the APK).
- `pitch` out of `engine/pan.js`: `hz(midi)`.
- `haptics` out of `engine/haptic.js`: `buzz(pattern, gap?)`. The patterns and the three levels stay in esc: no other app has levels.
- `wake-lock` out of `engine/main.js`: `awake(on, plugin?)`, and a native file that calls the app's own plugin (`EscScreen`). It hears the page come back into view itself. **Two differences, both repairs:** a pause before the browser has given the lock now gives it back (before, the screen stayed on), and the page shows "playing" without a wait for the lock (some ms).
- `sound-start` out of `engine/main.js`: `openSound(hint)` gives `{ ctx, wake, sleep }`. The chain of the sound stays in `engine/pan.js`. When the browser refuses to wake the sound, a press of play still does nothing, but without an error in the console. A browser that has only the old name of Safari gets the sound too.
- `clock` out of `engine/main.js`: `clock(ctx, { ahead, every }, tick)` gives windows of audio time; esc puts the steps of the breath's cycle into them. New against the plan: `fill()`, the next window at once, for the first notes after a touch; and `start(at)` while it runs moves the next window, for a new breath pattern. **A repair:** two presses of play before the browser has woken the sound started two timers, and one of them never stopped; there is one now.
- `stage` out of `engine/visual.js`: `stage(canvas, { draw, scale?, fps?, box? })` gives `{ start, stop, poke, size }`. The scenes, the fade of the colours and the change of the window stay in esc.
- **The second app, as a proof** (`docs/plans/esc-1/rdr.mjs`): it puts the six into a throwaway clone of rdr (`a0b1fd7`), and rdr's own proof runs on it: 249 screens and all but one of 96 cases are equal, each sum of audio calls too. The one: the screen lock is asked for again when the page comes back, which rdr does not do today.
- **Cost**, processor six times slower, old beside new in turns: a tick 0.46 ms and 0.44 ms, a frame 5.44 ms and 5.49 ms (mean; `docs/archive/2026-12-24-esc-1/`).
- **A fresh agent** that had not built it tried to break it, old beside new: late timers, a call, fast presses, a slow or refused start of the sound, no vibration, no screen lock, low motion, turns of the phone, old pages with new files. Notes, vibrations and frames equal. It found two things, both repaired: after the browser's Back the fill of a slider stayed away from its thumb (the newer `lib/` looks at fewer parts; esc now asks for it on `pageshow`), and the native screen lock could keep the browser's lock when the plugin refused. Two contracts say more now: a stage needs a size from CSS, and an app does not wait for a lock.
- Found, not changed: after Back the thumb of the pace shows the old value and the pace itself is the standard one. It is so in the live version too.
- **The map** of esc's own parts for the next session: `docs/plans/esc-1/map.md`.
- **For Pedro's yes**, because a worker does not change the gate: in `.agent/gate.toml`, `"engines/**", "lib/**"` in `force`, and `typecheck = "npx --no-install tsc -p tsconfig.check.json"` under `[unit]`. Without them the checks still run: a file in no list starts all of them, and `npm test` has the type check.
- Ruling: `npm test` is red without `npm ci`, but for the deploy of the site, which installs no package; there the type check says that it is left out, because the check `gate` ran it before the merge. Cost if wrong: a type error on `main` that no test names.
- Ruling: the vibration engine has no `level` (only esc has levels) and has a `gap` (rdr and 4rk4d3 have one). Cost if wrong: one argument that can be left out.
- Ruling: the stage has no fixed width in whole pixels and no `toLogical`, which only 4rk4d3 needs. Cost if wrong: one option more when 4rk4d3 comes; esc and rdr do not change.
- Ruling: `tools/lib.mjs` stays, though `take.py` does its work now: a worker does not delete it. Cost if wrong: 16 lines.

## 2026-12-23 · the record brought up to date (restructure row CL, no app change)

Model: in the commit trailer. A worker session of the restructure run, no agents. No row: the run's direct instruction. No file that the app ships was changed, and a merge of this starts no deploy.

- **Compared:** each merged pull request (#1 to #15) and each commit of `main` since 20 December against this file. Missing: #11, #13, #14 and #15, the entry below. Pull request #12 was a test of the guard and was closed; #7 is open.
- **False lines repaired:** `README.md` (the version, where the store kit is, the release key, what starts a build, how the work of 22 and 23 December ran; new: 0.29 and the library), `docs/INSTALL.md` (what starts a build, the icon), `docs/SPEC.md` §10 (`lib/` and `front/` were not in the list of files), `AGENTS.md` (a merge of docs alone deploys nothing), `store/README.md` (the address of the privacy page, the key), `docs/NEXT.md`.
- **Case folder:** new notes in `portfolio/notes.md`, and the date in `updated` of `case.toml`. No text of the case changes.
- Ruling: the number 73 (tests) stays on the page, though `npm test` has 93 now. Its label says "of the maths", and the new tests are not, so the number cannot change without the text. Cost if wrong: one number.
- Ruling: §2 of the spec stays, because its title says "version 0.4". Cost if wrong: one heading.
- Check: `npm test` 93 of 93; `dist/` equal before and after, 43 files.

## 2026-12-23 · guard v0.27.0, v0.28.0, v0.28.1 and the project template (pull requests #11, #13, #14, #15; no app change)

Written afterwards, from the pull requests and the changelog of `apcanario/toolkit`. Made by its scripts, nothing by hand; no check was dropped.

- **v0.27.0** (#11, `945d386`): a test that fails because a package is missing says so; the start of a session names the missing packages.
- **Template** (#13, `93614ef`): `.copier-answers.yml` names the newest commit of the template. One line.
- **v0.28.0** (#14, `232adbf`): the check `gate` can run its steps on several machines at the same time, when that saves more than 2 minutes.
- **v0.28.1** (#15, `167b026`): a slow download of the browser's packages is stopped and goes on from another server.
- Changed: `.agent/gate.py`, `.agent/guard.lock`, `gate.yml`, `scripts/guard/guard.py`, `scripts/guard/tools.sh`, `.copier-answers.yml`. None of them starts a deploy; the live site is the one of `475ccd8` (#10).

## 2026-12-23 · the look of the parts moves to `front/` (restructure step G11, session 3 of 3, commit C)

Model: Claude Opus 5.6, the same session as commits A and B. A move only: the app looks as before, with its faults.

- **`front/parts.css`**: the rules of the parts, out of `style.css`: 85 of 140 rules, 47 of them on an id. Each id is a class now. `style.css` keeps the page, the pan, the breath guide and See. The page loads both.
- **`front/markup/`** (six parts), `roles.json`, `app.toml`: for the board of the toolkit and for a reader; the site does not get them. `test/look.test.mjs` holds them to the app: no id in `parts.css`, no class that the app does not have, no class with no place.
- **No `front/gallery.css`.** The board needs a change that cannot be tested from here: it reads one `components.css`, the tokens on `:host`, and all twelve parts in two modes.
- Proof: `npm run front` equal at the first run, 388 states, 388 pictures, 90 cases, no new rule in `known.json`. An id is stronger than a class, so eight forced states of each button were compared too (chosen, pressed, off): 8,480 styles, 0 differ. Two selectors have `button` in front for this: without it a chosen round button is lighter while it is pressed. No state of the proof holds that one.
- **An update from the live version** works in each of the ten ways that were tried, offline too: `docs/archive/2026-12-23-g11-session-3/update.txt`. The one stamp covers `front/parts.css`.
- **A page that is older than the script** would have lost its whole look, not a part of it. It asks for itself again, and when the server's own cache still gives the old one, it asks one time with `?new`, and takes that word out of the address.
- **A fresh agent** of the same model looked for a difference that a person can feel, in real time and in 60 states made by chance (about 64,000 comparisons): none in normal use, so no repair. Two edges: a browser that puts back an old value of the pace slider now shows the fill at the thumb (before: at 30), and the word is wrong in both, a fault of today that was simulated and not seen in Chromium; and the first paint waits for one more CSS file, which shows only when that file alone is slow.
- Ruling: one case stays open. When only `style.css` is gone from a browser's cache, in the ten minutes in which the old page and the old script are in it, the old page has no look until the next load. Cost if wrong: a broken page for ten minutes after a deploy, for few people.
- Ruling: `.sheet` is written `dialog.sheet`, because `body.sheet` says that it is open. Cost if wrong: a rename.
- Not verified: Pages itself (it cannot be reached from here); the APK; a phone.

## 2026-12-23 · More stays as it is: `disclosure` tried and dropped (restructure step G11, session 3 of 3, commit B)

Model: Claude Opus 5.6, the same session as commit A. No file of the app changed.

- **Tried in a throwaway copy, then dropped.** 22 lines go, 25 come, and 16 of the library. A part of the proof (30 states, 32 cases): each state differs, 20,796 values, and 13 cases of behaviour. None of them repairs a fault.
- **Why it gives nothing here:** More folds in 0.2 s before it closes. So the app must refuse the change of the library and write `open` itself. What is left of the part is one event, where a `click` is today.
- **What it costs:** the closed box has a size that nobody sees, so `known.json` needs one rule for all that is in it, and the proof is blind there in each state. `summary` is no button: seven rules of the press, two lists in the script, the text and the forced colours must name it.
- **A trap that the map did not name:** `partchange` goes up from More to the sheet, whose own listener expects an item. It stopped with an error.
- The patch and the output: `docs/archive/2026-12-23-g11-session-3/disclosure-trial.*`.
- Ruling: More stays a button and a box. Cost if wrong: about an hour; the patch is there.

## 2026-12-23 · the two sliders on the behaviour library (restructure step G11, session 3 of 3, commit A)

Model: Claude Opus 5.6, a worker session of the restructure run. No row: the run's direct instruction. Nothing that a person sees or feels changes, but for the fault that the library repairs.

- **`slider`**: Background and pace of change. `lib/slider.js` writes the place of a slider, `--at` from 0 to 1, in place of `--p`. The app keeps the vibration at each tenth, the glow and the two words. `lib/` is taken at 0f12ff4; the three files that were there did not change.
- **Repaired by it:** a screen reader says the word of a slider. The app writes `aria-valuetext` itself, one line: the library reads the word only from an element inside the part, and esc has it in the heading above. A wrapper would have moved the names of ten places in the proof.
- **The double work of a slider is gone.** Session 2 left it: each step wrote the title, the line under it and both words again, the library heard each write, and looked at the nine rows of choices in the settings. Now only a word that is new is written. One step: 0.16 ms before the library, 0.26 ms on main, 0.13 ms now. One slow drag: 486 to 495 looks at a row before, 36 now. Frames, the fill under the finger and the calls to the sound (one for each step of Background, none for pace) are as before or better: `docs/archive/2026-12-23-g11-session-3/slide.txt`.
- Proof: `npm run front` equal, 388 states, 388 pictures, 90 cases, no new rule in `known.json`. `behaviour.txt`, by hand: two lines changed, two are new, and the block of the names lost its FAULT. The proof was blind for this repair, because the browser's tree prints the number and not the word: it asks for the word now. Three new planted faults, all found.
- A page that is older than the script asks for itself again: the check looks for the parts of the sliders now.
- Ruling: the title is written only when the mood or the question changes. Cost if wrong: one condition.
- Not verified: a phone; a real screen reader; Safari and Firefox.

## 2026-12-23 · the settings sheet on the behaviour library (restructure step G11, session 2 of 3, commit B)

Model: Claude Opus 5.6, the same session as commit A; one fresh agent of the same model looked for a difference that a person can feel. No row: the run's direct instruction.

- **`sheet`**: the settings are a native `dialog`. `lib/sheet.js` opens it, closes it from done and from the scrim, holds the focus and gives it back. The vibrations and the motion begin in the tap itself, and not in the later event `close`. `#scrim` stays the scrim, because a native one cannot fade out in each browser.
- **Repaired by it:** Tab and Shift+Tab stay in the open sheet; nothing behind it can be used with the keys. The three blocks lost their word FAULT.
- **The place in the sheet stays.** The browser goes to the top of a dialog that it opens; the last listener of the same tap puts the place back.
- **The back button of Android** does what it did: it leaves the app. A native dialog takes it to close itself, in Chromium through its close watcher. `closedby="none"` turns that off (read in Chromium's `close_watcher.cc`; tried here: with it a browser that does not hear esc's own listener keeps the sheet open on Escape, without it the sheet closes). Escape is then esc's line, as it was. The wrap has no code for back, in esc or in Capacitor's core. A Chrome from 126 to 133 does not know `closedby`: there back may close the sheet first. A test holds the attribute.
- Proof: `npm run front` equal, 388 states, 388 pictures, 90 cases. `known.json` has four more rules, each with its reason: the tag and the isolation of the words, the top layer, the empty backdrop, the border of the settings button in forced colours. The proof itself had a blind spot: its step `click` did not wait for an event of the browser, so it missed `close`; it waits now. Seven planted faults named old lines and name the new ones; two are new. 31 of 31 found.
- An update was tried with the cache headers of Pages, ten ways, with and without a network: each time the app works and the settings stay. The control with no stamp gives the new page with the old script. The scripts, their output and a picture: `docs/archive/2026-12-23-g11-session-2/`.
- **The fresh agent found four differences and one risk**, all where the proof is blind (real time). Repaired in one round, and measured again (`felt.txt`): a ring of the browser round the whole sheet after a tap on an empty place in it and a key; the place in the sheet lost when it was closed while it still scrolled to More; the sheet 2 to 3 frames behind the scrim when it was closed while it opened; twice the work for each step of a slider, because `aria-checked` was written also when it was the same; and on an iPhone a tap beside the sheet could give no click, because only the document listened. The last one is from its memory of Safari, and is not tested.
- Left: from a fully open sheet the way down begins one frame later (33 ms after the tap, before 16) on this machine, because the browser makes the layers again.
- Went wrong, and the proof found it: the place in the sheet was read before the settings button got its chosen look, which began one more transition with a mouse.
- Ruling: back leaves the app, because that is today's behaviour. Cost if wrong: one attribute and one line.
- Ruling: `aria-hidden` stays on the sheet: for 0.32 s after a close it still slides, and it should not be read then. Cost if wrong: one attribute.
- Not verified: a phone; the APK and its back button; a screen reader; Safari and Firefox.

## 2026-12-23 · the rows of choices on the behaviour library (restructure step G11, session 2 of 3, commit A)

Model: Claude Opus 5.6, a worker session of the restructure run. No row: the run's direct instruction. Nothing that a person sees or feels changes, but for the faults that the library repairs.

- **`lib/`**: `core.js`, `choice.js`, `lib.css` of `apcanario/toolkit` at 30c9205, byte for byte. `lib/lock.json` has the commit and each sha256, `test/lib.test.mjs` holds the copy to it, `tools/lib.mjs` takes it. A dependency in the shipped app? No: 6 kB of our own code, no package.
- **`choice`**: the moods, the six sounds (`data-many`), eight settings and the mode bar. The app listens to `partchange` in place of `click`. The rows are `div` and not `nav`: a `nav` may not have the role of a radio group.
- **Repaired by it:** arrow keys, Home and End in a row; one Tab stop for each row of one choice; "chosen" and "pressed" told to a screen reader. The mode bar has a name, "Mode".
- **A second tap on the chosen one** vibrates 10 ms, as before. It no longer stores the same settings again, and a second tap on the chosen mood no longer gives the audio the values that it has.
- **An update.** There is no service worker and there was no version in the addresses. Pages lets a browser keep each file for 10 minutes, so after a reload the new page could meet the old script; until now the page and the script did not depend on each other so much. `tools/build.mjs` now gives each address of a script and a style in `dist/` one stamp, made from all of them. A page that is older than the script asks for itself again, one time.
- Proof: `npm run front` equal, 388 states and 388 pictures. `known.json` has one rule (the tag of the ten rows). `behaviour.txt`: the blocks of the arrow keys, of Tab, of the names and of the first tap on a chosen chip, each read before it went in.
- Ruling: the class `on` stays beside `aria-checked`. Cost if wrong: one word in one function.
- Ruling: the stamp is made at the copy, not in the source, so nobody has to raise a number. Cost if wrong: four lines of `tools/build.mjs`.
- Ruling: `code_lines` in the profile goes up by the lines of the copy, its tool and its test. Cost if wrong: one number.

## 2026-12-23 · proof before the move to the behaviour library (restructure step G11, session 1 of 3)

Model: Claude Opus 5.6, a worker session of the restructure run; one fresh agent of the same model tried to break the proof. No row: the run's direct instruction. No file that the app ships was changed.

- **The proof**, `test/front/`: `npm run front` compares the app with a record of itself at `c4c8ef7`. 388 states on seven screens: each computed value of each element, boxes, words, a picture. 90 cases of behaviour: taps, holds, drags, keys; each vibration, what is stored, what moves and for how long, each call to the audio. The clock, chance, the audio, the storage and the vibration are replaced in the page, so two runs are equal: 0 differences in 388 states, 388 pictures and 90 cases.
- **29 planted faults are found** (`npm run front -- plant`), among them a chip 1 px higher, a vibration of 14 ms in place of 15, a sheet in 330 ms in place of 320.
- **A fresh reader tried to break it** and got 35 changes and nine holes past it. Repaired in one round: screens for a small phone and a phone on its side, each control pressed, focused and under a pointer, 21 more cases (fast taps, two fingers, a turn of the phone, a pause of half a second, the tree of names after a close), errors at the start, the site not at the root of its host, a state that was taken out of the list, `known.json` rules that were too wide. Left open: Firefox and Safari, the recordings, a hover that stays after a touch.
- **The gate** runs it for each change that is not docs: 2 min 10 s here, 3 min 7 s for the whole job on GitHub. There 26 states have a picture. `package.json` gets one development tool, `playwright-core` 1.63.0; the app ships nothing new. Not `playwright`: with that name the workflow installs system packages, which took 9 min 43 s in the first run.
- **The map** for the next two sessions: `docs/plans/2026-12-23-library.md`. Its numbers come from a trial with the four parts put in; the trial is not in the repo.
- Went wrong: the first repeat was not equal (transitions that begin while the page loads); one letter on the pan stood on another half pixel by chance; the browser gives the style of the input when it is asked for the thumb of a slider, with no error, so the first proof did not see the thumb (the check of 2026-12-22 for the tokens asked in the same way, and had only its pictures for it); GitHub has Chromium 153 and this machine 159, which write five properties in other words.
- Ruling: the record is made only from a commit of main, and the check draws a picture that differs again from that commit on the same machine. Cost if wrong: a second drawing of 26 pictures.
- Ruling: a picture may differ by 2 of 255. Cost if wrong: a change that no eye sees.
- Ruling: `design/` of the toolkit has a check of screens; it is not used, because it holds no motion and no vibration. Cost if wrong: one more tool of 700 lines here.
- Ruling: `code_lines` in the profile goes up by the 629 lines of the proof. Cost if wrong: one number.
- Ruling: files that no front end change can touch (`audio/**`, `android/**`) start the proof too, because the gate knows one rule for all of them. Cost if wrong: 3 min for each such pull request.
- Faults of today found on the way: in the record (`TODAY: FAULT`), and those that the library does not repair in backlog row 14.
- Pictures of the app before the move: `docs/archive/2026-12-23-g11-before/` (12).
- Not verified: a phone; a screen reader; Safari; the APK.

## 2026-12-22 · the shared pipeline (restructure step P12)

Model: Claude Sonnet 5.6, a worker session of the restructure run, no agents. No row: the run's direct instruction. The app looks and sounds the same. No new dependency.

- **Template, guard, board, gate.** `template/adopt.py` of `apcanario/toolkit` 7fe836b (v0.26.1): `scripts/guard/`, `scripts/release/`, `gate.yml`, `guard.yml`, `release.yml`, `dependabot.yml`, `.agent/`, `.copier-answers.yml`, `marketing/product.md`, `design/README.md`, `docs/decisions/`, `.gitleaks.toml`. It replaces `.claude/hooks/print-next.sh`. The copied files are changed in the toolkit, not here. `tools/tokens.mjs` was already equal byte for byte.
- **Board.** `docs/BACKLOG.md` is now made from `backlog/`, one file per row; `adopt.py`: 25 lines in, lines lost 0. The 8 rows under "For Pedro" are `waiting`, each with their own words and six action lines. The 4 carried lines are `inbox`. One new row: the signing secrets (13). The text that is no row is in `backlog/README.md`; in its starter prompt, "the first bundle in the Queue" became `board.py next --agent`. The file as it was: `docs/archive/2026-12-22-v29-before-pipeline/BACKLOG.md`.
- **Gate.** `npm test` (2 s, Node alone) is the whole check; a docs-only change runs nothing. The gate part `release` checks the store listing. No nightly run.
- **Workflows.** Each action in `apk.yml` and `pages.yml` is pinned by commit. Checkout keeps no token. In `pages.yml` only the deploy job may write.
- **Release.** `[release]` in the profile, `code_base = 1000` (the highest run of `apk.yml` was 26). `versionName` is now `package.json`'s version alone: it held the run number, which `release.py` refuses. The installer still sees an update by `versionCode`. `engine/main.js` logs `release: page ready` after the first draw. The changelog has `[Unreleased]`.
- **Listing.** The store text and pictures moved from `store/` to `fastlane/metadata/android/en-US/`, the only place `release.py` reads. `make_store.py` and `make_icon.py` write there.
- **Rules.** `AGENTS.md`, `docs/RUN.md`, `README.md`: work on a branch and a pull request; the board commands; how a new session runs `tools/look.py`.
- **Archived** first: `docs/archive/2026-12-22-v29-before-pipeline/`.
- **Ruling:** the four carried lines stay `inbox`: they are notes, not work. Cost if wrong: four words.
- **Ruling:** the six older "For Pedro" rows stay `waiting`, though later versions may have answered them: only Pedro can say. Cost if wrong: six files to close.
- **Ruling:** `apk.yml` keeps reading the `ESC_*` secrets: it works or skips as before, and row 13 is Pedro's. Cost if wrong: four names.
- **Ruling:** `tools/look.py` is not a gate step: it needs a browser, and `npm test` is the rule here. Cost if wrong: one smoke part.
- **Not done.** The shared component kit. The ruleset on `main` (a script that Pedro runs on the laptop).
- **Deploy.** The merge starts Pages and the APK build.

## 0.29 — 2026-12-22 — G4 design values come from one token file (nothing visible changes)
A Claude Code session (claude-opus-5-6), step G4 of the restructure run, no agents. No row in the backlog: the step comes from the run. On a branch with a pull request.

- `design/tokens.json`: 63 tokens in place of 11, named after the shared component kit (`ui/` of `apcanario/toolkit`) where the meaning is equal. `tokens.css` is built from it and committed. `style.css` reads it. The table of names, and the 79 values that stay literal (143 before), are in `design/tokens-report.md`.
- `tools/tokens.mjs`: a copy of `tokens/check.mjs` of `apcanario/toolkit` at 5ca5644. `npm run tokens` writes `tokens.css`; `npm test` ends with the check. No dependency.
- `index.html` links `tokens.css` before `style.css`; `tools/build.mjs` copies it, so Pages and the APK have it. There is no service worker.
- `style.css` also imports `tokens.css`. Pages lets a browser keep a file for 10 minutes, so an old page can meet the new `style.css`; without the import that page loses its look (tried, the control in `cache.mjs`).
- `test/tokens.test.mjs`, eight tests: the link in each page, the import, the build list, no `var()` without a value and no unread token, the six palette slots equal in three places, the cross-fade time equal on the canvas and the page, no inheritance of the slots.
- No JS of the app reads a custom property, so there is no empty string to guard.
- Rejected: the palettes in the token file (data: the user picks them, the scenes draw with them); one token for near values (alpha .4 and .45, opacity .82 and .85); a token for each of the 143 values; a colour `muted`, because esc quiets text with opacity.
- Ruling: the token names have no `--ks-` prefix. The app's CSS does not depend on the kit, and the kit's file maps them in one line each. Cost if wrong: a rename.
- Ruling: a value used once is a token only when the kit names it. Cost if wrong: 14 names.
- Ruling: `--n` and `--i` leave the token file; they are the state of the mode bar. Cost if wrong: two lines.
- Ruling: `code_lines` in the profile goes up by the 260 lines of the copied tool. Cost if wrong: one number.
- A palette fade is now cheaper than before. The first version of this step made it slower (style work up by half); this session measured that and only reported it. A review session found the cause and a repair: the six slots were inherited, so each frame gave each element a new style, and each element then worked out its tokens again. Now the slots and the two gradients are not inherited; body and the sheet alone read them. On a processor slowed 6 times: 5 to 6 ms of style work a frame on the page, 21 to 27 on main, 41 before the review. With the sheet open: 6 to 8, 25 to 35, 35 to 42. The colours at 0, 0.6, 1.25 and 2.4 s of the fade are equal to main.
- Rejected from the review: the two gradients written in `style.css` again. As tokens that are not inherited they cost the same, and the kit needs the name `bg`.
- Check: `npm test` 84 of 84 (eight new) and the token check. `tokens/capture.mjs` of the toolkit, 40 states at 375 and 1280 px, five of them with reduced motion: main against main equal, main against branch equal, 160 files each; the control differs in 16 of 16. An update with a warm cache, six cases: equal to main. `style.css` with the tokens put in: equal as text but for the `@property` rules, one new rule for the sheet, and `border` in place of `border-color` with the same border. All of this was run again after the review (`proof-after-review.txt`). The APK's web folder has `tokens.css` (`cap sync`; no APK built here). `tools/look.py`: no script error, highest peak 0.651, slowest scene 2.41 ms.
- What went wrong in the proof: the first run of main against main differed in 9 of 160 files, the second in 4. Causes: parts of esc that run on real time (audio start, note rings, smooth scroll), a drag that the browser had not handled yet, and edge pixels of tiles drawn again in part. `states.mjs` and `browser.sh` hold them; the capture tool is unchanged. After the last fix only the state `slider-held` was taken again, on both sides.
- Archived: `docs/archive/2026-12-22-v28-before-g4/`; `docs/archive/2026-12-22-g4-tokens/` (brief, the token file and report before, the states and scripts of the proof, the output).
- Not verified: the page and the APK on a phone; that a token of the wrong kind fails a test (only the capture sees it); a browser other than Chromium (the rules for Firefox are equal as text); a scene's look, which only Pedro judges.

## 2026-12-22 — the shared process (no app change)
A Claude Code session (claude-sonnet-5-6), step D2 of the restructure run, no agents. No row in the backlog: the step comes from the run. On a branch with a pull request.

- `AGENTS.md`: the router, word for word from the vault at 519b5c5, then the rules from `CLAUDE.md`. `CLAUDE.md` is `@AGENTS.md`. New: `.agent/` (profile, skills lock, lock check), a `SessionStart` hook that prints `docs/NEXT.md`, and `docs/NEXT.md`. `docs/RUN.md` points to the shared process. `README.md` and `portfolio/case.toml` name `AGENTS.md`.
- Replaced, kept as a record: "No proposals" and "No outside process" (last section of `AGENTS.md`, and the same two points in `docs/RUN.md`). No other rule deleted. Pedro, asked in this session "Do you want me to replace those two esc rules and finish D2?": "Sure".
- Before that answer the conductor of the run had ruled that Pedro's word to the whole run covered esc. The permission check of the session refused the change on that basis, and the conductor withdrew the ruling.
- Not added: a CI job for the lock check, because a change under `.github/` starts a deploy. Skills: none.
- Ruling: `docs/RUN.md` keeps all its steps, because a session on this repo alone cannot read the stage files. Cost if wrong: a few lines said twice.
- Ruling: in the profile, `code_lines` is the 2472 that `docs/lean-report.md` proposes, `full_minutes` is 0 (there is no full run) and `modules` is empty, as in rdr. Cost if wrong: three values.
- Ruling: the intro of `docs/BACKLOG.md` ("a chat never proposes any") is left as it is, as in rdr. Cost if wrong: one line that restates a replaced rule.

## 2026-12-22 — token file, lean report, `design/**` in the deploy filter (no app change)
A Claude Code session (claude-sonnet-5-6), token step and step H2 of the restructure run. No row in the backlog. On a branch with a pull request.

- `design/tokens.json` and `design/tokens-report.md`, from `style.css` with `tokens/extract.py` of `apcanario/toolkit`. The extractor skips `@property`, so the page's six colours, white and mint were added by hand. No semantic name: the CSS names no role. No CSS, JS or HTML changed.
- Contrast: white and mint pass on the base gradient (7.3 to 12.6). Against the three light colours at full strength, 2.0 to 4.2, under 4.5. That is a near worst case on a moving gradient, not a measurement.
- `docs/lean-report.md` from `lean/report.py`: 15 findings. The one of priority 20 (`liveVoices`) is false: `tools/look.py` imports it. No code changed.
- `pages.yml` and `apk.yml`: the push trigger also ignores `design/**`, which nothing builds from.
- The token file went in with two commits before this entry, not with it.
- Check: `npm test` 76 of 76; `dist/` equal before and after (`diff -r`).

## 2026-12-22 — F6 image kit tried, both scripts stay (no app change)
A Claude Code session (claude-sonnet-5-6), step F6 of the restructure run. No row in the backlog: the step comes from the run. On a branch with a pull request.

- `tools/make_icon.py` stays. The media kit of `apcanario/toolkit` (`577c78d` and later) has no drawing: its `icons.py` runs the app's own script and then `@capacitor/assets`, which gives other pixels. Run on a copy: 27 images, every pixel equal to the committed ones (the file bytes differ).
- `tools/make_store.py` stays. Tried: a 30-line `media.toml` with the kit's `shots.py`. 03 Breathe and 05 settings are pixel-equal to the script's. 01, 02 and 04 are not: the sound and the scene run while the picture is taken. The script varies too (01, 02 and 04 differ between two runs); the kit varied in 01 and 04, and its 01 has no lit field.
- What the kit lacks: a timed wait or a hold on the audio clock, so a running screen cannot repeat. With a harness as `apcanario/rdr` has (32 lines), the repo would hold more lines than the 60 of the script.
- No `media.toml` or `media.lock` added: nothing was replaced.
- The committed `store/phone/` pictures are from 0.22 and stay. Old and new side by side: `docs/archive/2026-12-22-f6-store-shots-compare.jpg` (05 lacks the Background slider that the app has now).
- Archived: `docs/archive/2026-12-22-lane2-brief.md`.

## 2026-12-22 — B6 deploy filter (no app change)
A Claude Code session (claude-sonnet-5-6), step B6 of the restructure run. No row in the backlog: the step comes from the run. On a branch with a pull request; the conductor session merges it.

- `pages.yml` and `apk.yml`: the push trigger ignores `docs/**`, `portfolio/**`, `.agent/**`, `.agents/**`, `.claude/**` and `**/*.md`. A push of only these starts no deploy and no APK build. `workflow_dispatch` stays. Same change as `apcanario/rdr`.
- Checked: none of these is read by `tools/build.mjs`, the app, `privacy.html`, the tests or the Android build. `privacy.html` is not ignored.
- A push of only docs no longer moves the release `latest`, so its tag can be behind `main`.
- Check: `dist/` before and after is the same (`diff -r`); `npm test` 76 of 76; both files parse as YAML.
- Rejected: `AGENTS.md`, `.agent/` or another process file (the rule "No outside process"; Pedro has not decided).
- Archived: `docs/archive/2026-12-22-b6-before-deploy-filter/`, `docs/archive/2026-12-22-b6-brief.md`.
- Not verified: that GitHub skips a docs-only push.

## 0.28 — 2026-12-22 — F3 capture hook behind `?capture=1`
A Claude Code session, step F3 of the restructure run (motion of a running app). The model is in the commit trailer. No row in the backlog: the step comes from the run. On a branch with a pull request, not on `main`: the change ships, so Pedro decides the merge.

- `engine/capture.js`, new: `window.__capture = { duration: 600, seek(t) }` for `media/motion.py` of `apcanario/toolkit`. `seek(t)` shows See with the controls hidden, as it is t seconds after play. The time is the caller's, the notes come from `engine/gen.js` with seed 1, and the colours apply at once. No sound.
- `engine/main.js`: `look()` takes the time and the notes as arguments, with the audio clock and the played notes as defaults; one last line loads the hook when the address has `?capture=1`.
- Without the flag: six screens (home, See paused with Calm and with Mystic, Breathe, Play, Settings) have equal pixels before and after, the page asks for the same 25 files, and `window.__capture` does not exist.
- What ships grows by 2,012 bytes: `engine/capture.js` 1,822 (new), `engine/main.js` 190.
- Rejected: the hook inside `main.js` (every visitor would load it); a stand-in for the audio context (`now()` never goes back, so a frame would depend on the order of the calls).
- Check: `npm test` 76 of 76 (three new); `tools/look.py` no script error, highest peak 0.664. Two recordings of 6 s of Relax have the same hash for each of the 180 frames.
- Archived first: `docs/archive/2026-12-22-v27-before-f3/`.
- Not verified: the page on his phone; the APK.

## 2026-12-20, 23:10 — Privacy page for Google Play (no app change)
Chat: Claude Opus 5.5, in the Learning Project, on Pedro's direct order. No row; no agent ran.

- `privacy.html` (from `store/privacy.md`), served by Pages at https://apcanario.github.io/esc/privacy.html. `pages.yml` copies it into `dist/` after the build, so it never reaches the APK.
- Contact on the store and the policy: pedro.canario.92@gmail.com (Pedro, 20 Dec 2026: his secondary address, his name on it). `store/privacy.md` points to it.

## 2026-12-20, 23:05 — Signed Play bundle in CI (no app change)
Chat: Claude Opus 5.5, in the Learning Project, on Pedro's direct order (set up Google Play and get the apps uploaded). No row: his direct instruction. No agent ran.

Done
- `android/app/build.gradle`: a `release` signing config read from the environment (ESC_KEYSTORE_PATH, ESC_KEYSTORE_PASSWORD, ESC_KEY_ALIAS, ESC_KEY_PASSWORD), used only when the keystore path is set. The committed debug key still signs the debug APK only.
- `.github/workflows/apk.yml`: when the four secrets ESC_KEYSTORE_B64, ESC_KEYSTORE_PASSWORD, ESC_KEY_ALIAS, ESC_KEY_PASSWORD exist, the run also builds `bundleRelease`, checks with jarsigner that the bundle is signed by the upload key, and keeps it as the artifact `esc-release-aab`. Without them the run says so and builds the debug APK only. Recipe copied from `apcanario/4rk4d3` (rlx).
- Pedro made one upload key for rlx, esc and rdr on his computer (`pedro-upload`) and set the secrets with a script; no key or password passed through the chat.

Decided
- versionCode stays the run number of this workflow, so every Play upload is higher than the last. Renaming this workflow file resets it.

Not verified: the first CI run of the new step.

## 2026-12-20, 22:04 — Pedro agreed `why` and `use` (no app change)
Chat: Claude Fable 5.2, in the Learning Project. His words: "That's fine. I don't have to hide my anxiety. Shit happens. I just don't want to make that my whole personality." `portfolio/case.toml` and `portfolio/why.md` say so; the line that asked him to read them left the backlog. The reuse of his dictation for the portfolio's home and the other cases is row W1 of `apcanario/portfolio`.

## 2026-12-20, 21:52 — P1 Portfolio folder (no app change)
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order ("Let's get the portfolio page ready for this one"). No agent ran. Contract: `apcanario/portfolio` `docs/CONTRACT.md`, `docs/TONE.md`, `docs/CASE-PROMPT.md`, read at commit `a250448`.

Done
- `portfolio/case.toml`, `portfolio/case.md`, `portfolio/diagrams/loop.json`, six shots in `portfolio/shots/` (720 px wide, from the app as it is at 0.27: Listen, Breathe, See, Play, a card running, Settings).
- `portfolio/why.md`: his two dictated statements of 21:48 and 21:52, word for word, and what the case takes from them.
- `docs/RUN.md`: the run-rule line of the case prompt (a row that changes anything stated in `portfolio/` updates it in the same commit).
- Row P1 left the queue. The queue is empty.

Decided, and against a rule on his order
- The case prompt and the row say no chat writes `why` or `[outcome].use`. He ordered the opposite at 21:48: "how I use it and the why, you can try to extract it from this, right?". Both are his sentences, cut and joined; each changed word is listed in `portfolio/why.md`. Both are marked as not yet approved word for word.
- `use` says what he does in a hard moment (breath work, moving pictures, something to fidget with). It is not a line on weeks of use: the app is one day old.
- Stats: 27 versions on the first day, 62 minutes to a first version, 73 tests, 0 price. Each names where it is recorded.
- The three changes of course: the purpose named late, Breathe made simple, the melody built three times.
- Gemini is named in `[role].ai` (not shown on a page) and as "a second AI" in the text.

Check: `python3 tools/check.py content/esc` in `apcanario/portfolio`: 0 errors, 0 warnings. `npm test` 73 of 73.

Not verified: that the story reads as his. He is the judge of it.

## 0.27 — 2026-12-20 — U1 "done" and "next" are raised buttons
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order. No agent ran. His words: "The done and next button look like they are pressed"; then "Yes correct the buttons".
- `index.html`: `#done` and `#next` have the class `raise` (was `sink`). They now look like the unselected chips and sink only while pressed. The press motion and the haptics are unchanged.
- Cause: `sink` is also the surface of a chosen chip, so two idle buttons read as chosen.
- Check: `npm test` 73 of 73; no script error; the sheet looked at once: `docs/archive/2026-12-20-u1/sheet.jpg`. Archived first: `docs/archive/2026-12-20-v26-before-u1/`.
- Not verified: the look on his phone.

## 2026-12-20, 21:43 — Pedro's verdict on 0.26; rows M1 and M2 archived
Chat: Claude Fable 5.2, in the Learning Project. No app change.
- His words after he heard 0.26 on the phone: "Melody sounds great, m1 and m2 can go to the archive." The two rows are saved as they stood: `docs/archive/2026-12-20-rows-m1-m2.md`. The line that asked him to listen to 0.26 left the backlog.
- He asked why "done" and "next" in the settings sheet look pressed. Cause: both have the class `sink`, the same sunk surface that a chosen chip has. Nothing was changed; he asked only why.

## 0.26 — 2026-12-20 — G2 Three hands, 16th-note grooves (Gemini's second brief)
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order ("Lets go back to esc, bundle 13, coming from gemini, attached"). No agent ran. The brief, as he gave it: `docs/archive/2026-12-20-gemini-groove-brief.md`. Specification: SPEC §15.

Done
- `engine/breath.js` `steps`: groups of 6 and 8; a step is never shorter than 0.12 s (`MIN_STEP`).
- `engine/moods.js`: each mood's steps (48, 48, 64, 64, 48, 32) and formula as the brief lists them: bar, cells, two-hand rates, roll style, speed range, reverb level, tail scale. Gone: `minGap`, `pickupProb`, `swing` (the cells and the roll styles replace them).
- `engine/gen.js`: `makeBase` and `realize` rebuilt as three layers (left hand, melody, two hands and rolls); events carry `decay`; new export `speedFor`. Exports and the A, A', A, B frame kept.
- `engine/pan.js` `strike`: `decay`. `MAX_VOICES`, `liveVoices`, thump, twang and the two-stage tail kept.
- `engine/main.js`: the slider sets the speed; the mood is read once for each cycle; reverb level by mood; decay by mood and step length. `AHEAD`, the 20 ms guard, `C.bg` and the layers at `bus.master` kept.
- Tests: 73 of 73 (were 64). New: polyphony, syncopation, speed and ceiling, mood divergence, Sleep sparse and Mystic uneven, holds at every speed by real time, semitone guard at both speed ends, loudness order, steps with groups 6 and 8.

Decided by the chat, where the brief was open or could not hold
- No separate speed control exists, so the pace slider sets the speed too (the brief's second case). The map is in two straight parts so that the slider's default (30) is speed 1; a straight map would give Relax 42 steps and Happy 56 at the default, not the 48 and 64 the brief lists.
- "Every existing test passes" could not hold for four tests, because the brief itself breaks what they said: the offset limit of 50 ms (a cascade is 285 ms), "at most one event a step", the mood switch "with the same steps" between Calm and Happy (now 48 and 64; the test uses Relax and Mystic), and the semitone test's times (now with the offsets). Each was changed, not removed.
- The semitone guard became a rule (weight 0 while another tone is free). As a weight of 0.02 it let pairs through with three times the notes. The first build had 68 pairs for Mystic in 400 breaths: the second hand was chosen before the cascade and the pickup was not checked against its own target. Order fixed; 0 pairs in every mood at three speeds.
- A note's own small offset (-4 ms) put the first note after a hold 4 ms into the hold. Found by the new hold test; a note is no longer early when the step before it is a hold.
- Mystic: every anchor of its cell is a full ding (with the two-hand rate), or it stayed under "more than half polyphonic". The second bar is made to differ from the first when the seed gives the same.
- Sleep: 2 to 4 sounding steps a breath, the first step and the out-breath anchor counted.
- Taps are let through by `ghostProb` as the brief says: Calm about 0.6 a breath, Happy 3, Energy 6.
- `density` is kept from 0.23 and now sets how much of the bass and melody cells sounds.
- The pad's own notes keep the full tail (decay 1).

Changed backlog, for the record: rows M1 and M2 left the queue. This brief answers M1's pace for Calm, Relax, Happy and Energy (2.0 to 4.9 events a second at the slow end, measured); Sleep (0.7) and Mystic (1.4) are under M1's 2 a second because the brief wants them sparse. M2 waited on his verdict of 0.23 and the phrase engine is rebuilt. The case study bundle is now 14, since he named this one 13.

Rejected: a second slider for speed (one slider is the rule; the brief allows the pace slider); a straight speed map (see above); keeping the guard as a weight.

Check: `npm test` 73 of 73. `tools/look.py`: no script error; 60 s a mood with all layers: peaks 0.44 to 0.65, 0 samples over 0.98, 0 steps over 0.3. Two breaths of each mood as a list, with [DYAD], [ROLL], [TAP]: `docs/archive/2026-12-20-g2-two-cycles.txt` (the script that printed it is not in the repo, as the brief says). Archived first: `docs/archive/2026-12-20-v25-before-g2/`.

Not verified
- How it sounds. No agent can hear. The numbers are the brief's.
- The 16-note limit is reached in five moods (Sleep never). The brief wanted the shorter tails to prevent that; they do not. Computed from the envelopes over 30 breaths (`docs/archive/2026-12-20-g2-voice-limit.txt`): a note that is taken is 39 dB or more under its own peak; Relax is the worst (8 of 10 notes are taken, at -41 dB or lower), Calm at the default loses none. The 60 s check found no click. Not heard on a phone.
- The slider's name is still "Pace of change" though it now sets the speed too.

## 0.25 — 2026-12-20 — X1 Background level, X2 Crackles and pops
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order ("Implement the other rows now since you're at it before we change the melody engine. Don't do apk and portfolio"). No agent ran. Rows M1 and M2 (the melody) were left, as he said.

X1 done (SPEC §14.1)
- `index.html`, `style.css`, `engine/main.js`: the Background slider under the sound chips, with its word; the slider styles are now a class (`.slider`) for both sliders.
- `engine/store.js`: `bg`, 0 to 100, default 70. `engine/ambient.js`: one gain for all layers, `level()`, `bgGain`.
- Changed from the row: the row said 100 = the level of 0.22 and default 60. The layers now go past the limiter (see X2), which takes about 5 dB from them, so 100 is about 5 dB under 0.22 and the default is 70 (about 11 dB under 0.22). More than that would clip the leaves recording.

X2: measured first
- Recordings (ffmpeg, numpy): no clipped sample in any of the five; peaks 0.33 to 0.70. Leaves has the largest step between two samples (0.53) and three blocks with click-like jumps; waves has one.
- Layers through the limiter against past it (offline render, 40 s each): the limiter raised each layer by 4.5 to 5 dB and pressed the peaks (leaves: peak 0.672 against 0.562, level 0.066 against 0.039). The layers drove the limiter that the pan also passes.
- Each mood for 60 s, all layers, Background 100, new voice: peaks 0.376 to 0.552, 0 samples over 0.98, 0 steps over 0.3, at most 11 notes alive (Energy).
- Load (offline render on the build machine, 12 notes at once, 8 s): the bus alone 1.4 % of real time, with 12 notes 5 %, with 12 notes and no reverb 2 %. So the reverb is the largest cost and the notes are cheap. A phone is slower; the number is not a phone's number.
- Not found: a fault in the signal that makes a crackle. No clipping and no click was measured in 0.22's signal either (peaks 0.44 to 0.50).

X2 done (SPEC §14.2), each a guard against a suspect, none proven as the cause
- `engine/main.js`: the layers enter at `bus.master`; notes are scheduled 0.6 s ahead and never before now + 20 ms.
- `engine/ambient.js`: a loop never starts in the past.
- `engine/pan.js`: at most 16 live notes; the oldest fades in 30 ms.
- `tools/look.py`: the peak line is replaced by the 60 s sound check; it fails on clipping or a click.

Rejected: a second limiter after the sum (cost, and it would pump again); a shorter reverb (it changes the sound he has not judged yet); a render-cost number in `look.py` (an offline context keeps every future note alive from the start, so the number was wrong; removed).

Not done, by his order: `store/README.md`, screenshots, any APK or Play Store work, the portfolio. The debug APK workflow still runs by itself on each push.

Check: `npm test` 64 of 64. `tools/look.py --see`: no script error, sound check clean, scenes within budget. The sheet looked at once: `docs/archive/2026-12-20-x1-x2/`. Archived first: `docs/archive/2026-12-20-v24-before-x1/`.

Not verified: that the crackles are gone. Only his phone can say. If they remain, the next facts needed are: which sounds were on, and whether it happens with all sounds off.

## 0.24 — 2026-12-20 — T1 The voice: thump, twang, tail
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order while he tested 0.23. No agent ran. His words: SPEC §13.

Done
- `engine/pan.js` `strike`: the bright click is replaced by a thump (noise under 600 Hz, 60 ms); two inharmonic tones 10 ms later make the twang (0.24 s and 0.15 s); the body tones last 6.5 s (ding 9 s) with a fast first drop and a slow ring; upper tones 3 to 3.6 s. `tap` is now only the ghost tap.
- `docs/SPEC.md` §13, `README.md`, `package.json` 0.24.0.

Decided by the chat: every number. They come from his description, not from a measured note. The twang is kept between 1,800 and 5,200 Hz so that low fields also cut through on a phone speaker.

Rejected: handpan samples (he said the engine's sound is fine; no CC0 set exists); a longer reverb in place of a longer note (the note itself ended early).

Check: `npm test` 63 of 63. `tools/look.py`: no script error, peaks 0.445 to 0.511. Archived first: `docs/archive/2026-12-20-v23-before-t1/`.

Not verified: how it sounds. Known cost: a note now has 7 oscillators (8 for the ding) and lives 6.5 to 9 s, so more of them are live at once. Row X2 (crackles) must measure this, and row M1 (more notes) adds to it.

## 0.23 — 2026-12-20 — G1 A formula for each mood
Chat: Claude Fable 5.2, in the Learning Project, on Pedro's direct order ("I would like you to follow them before we move on to the tasks ... and let's see if this works"). Not a bundle of `docs/RUN.md`; no agent ran. The brief is Gemini's, pasted by Pedro: `docs/archive/2026-12-20-gemini-melody-brief.md`.

Done (SPEC §12)
- `engine/breath.js`: `steps(moodSteps, id, group = 2)`. Group 3 or 4 gives the nearest multiple of the group, at least two groups.
- `engine/moods.js`: a `formula` for each mood, with the brief's numbers. Sleep is 16 steps, density 0.22, span 6.
- `engine/gen.js`: new. A frozen base (Euclidean rhythm turned by whole groups, pickups, ghost taps, seeded numbers) is read by `realize` into one cycle: chord of the cycle, weighted notes (chord, interval, gap fill, contour, semitone guard, cadence), two-hand notes, offsets. `Stream` reads the base as A, A', A, B and resets on a change of mood, scale, density, steps, span or breath. `rng`, `newMotif`, `mutate`, `repeatsFor`, `Stream` are still exported; `exhaleStep` is new.
- `engine/pan.js`: `strike` takes `pan`, `attack`, `tapGain`; a stereo panner for each note; partials 3 and 4 lower from MIDI 67 to 0.55 at 74.
- `engine/main.js`: `mood()` gives the stream the formula, the id and the scale's notes; `tick` uses `e.off`; `hit` gives the side, the attack and the hand noise.
- Tests: 63 of 63 (were 57). New: 8 equal cycles for each mood and seed; the phrase keeps its onsets and A returns; mood switch resets at once; no semitone pair inside the window for Sleep and Mystic (5 seeds, 20 cycles); holds for all six moods with Box and 4-7-8; groups in every pattern.
- `README.md`, `docs/SPEC.md` §3 and §12, `package.json` 0.23.0. Backlog: rows M1 and M2 reworded to the new engine.

Decided by the chat
- The existing test "with settle the melody is the same as before the clock" is retired. It proved equality with v0.6 note for note; the brief replaces the formula, so both cannot hold. The brief's "every existing test passes" is met for the other 56.
- `group` is in `formula` (the brief lists it there) and `main.js` reads `formula.group`.
- The Euclidean pattern is the closed form `(i × k) mod steps < k`, which gives the pattern of Bjorklund's algorithm up to rotation; the rotation is applied after.
- The semitone guard is a weight of 0.02 as the brief says, so it is rare, not impossible. Measured over 200 seeds × 20 cycles: Sleep 0, Mystic 0, Relax 0, Happy 0, Calm 67, Energy 53 (their windows are short and their scales have close pairs).
- Cadence boost × 10 for a stable note on the last note of B; the brief says "strongly".
- The Energy boost for E♭ to F♯ is tied to the `ostinato` contour, which only Energy has.
- `mutate` stays exported and tested but the stream no longer calls it: A' and B come from the base.

Rejected: a second test file; a new module for the formula (the brief names the five files).

Against the repo's rules, by his order: "a new formula is a new module, or it waits" (CLAUDE.md) and "no Fable" (RUN.md). Against an older line of his: "less chord driven, more melody driven". The chords here only weight the notes; no chord is struck.

Check: `npm test` 63 of 63. `tools/look.py`: no script error, peaks 0.428 to 0.507 with all layers on, scenes within the draw budget. Four cycles of each mood printed for his review: `docs/archive/2026-12-20-g1-four-cycles.txt`. Archived first: `docs/archive/2026-12-20-v22-before-g1/`.

Not verified: how it sounds. Not changed: the note pace (0.53 to 1.11 notes a second; Pedro asked for 2 or more, row M1), the background level (X1), the crackles (X2). One more node for each note (the panner) is more load on a phone; X2 must count it.

## 2026-12-20 — Phone test report: bundle 12 written (no version change)
Chat: Claude Fable 5.2, in the Learning Project. No app code changed.

Pedro tested 0.22 on the phone and reported three faults (his words are at the top of bundle 12 in `docs/BACKLOG.md`): the melodies are too slow and not consistent; the ambient sounds are too loud in the mix; crackles and pops.

Found in the code
- Pace: the note grid is the breath cycle / `steps` (0.625 s for Calm, 1.25 s for Sleep) and `density` 0.34 to 0.62, so about one note every 1 to 3 s. No control sets note speed; the slider is pace of change only.
- Consistency: one motif is one breath cycle long (8 to 19 s), onsets are random, and a mutation has a chance of 0.15 + 0.5 x rate in each cycle. The ear gets no short phrase again.
- Mix: recordings play at `LEVEL` x 2 into the pan's compressor; there is no level control.
- Crackle: not found by reading. `tools/look.py` measured peaks of 0.44 to 0.50 in 0.22, so plain clipping with the default layers is not shown. Four suspects are in row X2.

Done
- `docs/BACKLOG.md`: new bundle 12 (M1 note pace, M2 consistent melody, X1 Background slider, X2 crackles); the case study is bundle 13; one line added to "For Pedro".

Decided by the chat, open to his veto
- "Two beats per minute" is read as two notes a second.
- "Not consistent" is read as "the phrase does not repeat and has no steady pulse" (row M2 says so).
- Of his two mix options, both: a lower default and one Background slider. It is the only fader.
- Order: melody first, crackle last, so X2 measures the final note rate and mix.

Rejected: fixing it in this chat (the build stays with Sonnet + Opus, `docs/RUN.md`); a note-speed slider (he did not ask for one).

Not verified: anything by ear.

## 0.22 — 2026-12-20 — A3 Store kit again
Chat: bundle 11 "ship again", main chat Claude Sonnet 5.5 (thin); row A3 by one fresh Claude Opus 5.5 agent.

Done
- `tools/make_store.py`: the five shots now match the simpler app. 01 Listen (Calm on Lagoon), 02 Play (Relax on Reef, the pan grown), 03 Breathe ("What do you need?" and the four cards, Happy on Sunset), 04 See (Energy, Wind, the controls hidden), 05 the settings sheet at its top (sounds, pace of change, colour swatches, scene; Mystic on Aurora). Waits shortened where no scene runs (SPEC §11.4). Run on `dist/` from `npm run build`: five 1080 x 1920 RGB PNGs, no script error.
- `tools/make_icon.py`: the background follows the page as it is since S3: the middle stop of the base is `color-mix(--b1, --b2)` (#0d4852, was #0c4a5c), and the fourth soft field (lower left, `--c4` = Lagoon's first colour) is drawn. Run: 27 images (launcher icons of every density, store icon, feature graphic). The pan, the text and the sizes are unchanged.
- `store/README.md`: the screenshot line; the full description rewritten for the app as it is (Breathe by need with the four cards and their lengths, See only when the eye is pressed, the six denser scenes, nine palettes, sounds and pace in the settings); 1,827 of 4,000 characters, counted in code. The short description (69 of 80) still holds and is unchanged.
- `store/privacy.md`: the list of saved settings is the store's current keys (what play starts, haptics, stop after, colour, scene, motion, auto-hide); the breath pattern and length are no longer saved.
- APK as in row A1: the push runs `.github/workflows/apk.yml`, which builds `esc-debug.apk` with the new launcher icons and puts it on the release `latest`.
- `README.md` (0.22), `package.json` 0.22.0 (the APK's versionName follows it).
- Archived first: `docs/archive/2026-12-20-v21-before-a3/` (0.21 with screenshot). This row's listing, privacy text, screenshot contact sheet, icon before and after with the feature graphic, the check output and the `look.py` home shot: `docs/archive/2026-12-20-a3-store-again/`.

Decided by the agent
- Settings shot at the top of the sheet, not at its foot as in A2: the colour swatches are the sheet's new face, and the medical-device line is in the listing text.
- Listen and Play look alike now that the pattern card is gone from both; both kept, as the row lists them.
- The listing describes the Breathe cards by their own lines and makes no health claim (CLAUDE.md).

Rejected: a sixth screenshot of a running Breathe card (not in the row's list); changing the feature graphic's words (they still hold).

Check: `npm test` 57 of 57. `tools/look.py`: no script error, peaks 0.440 to 0.502, all six scenes within the draw budget. Every store image's size and mode checked in code; the contact sheet and the icon looked at once. Not verified: the APK build with the new icons until the workflow after this push finishes; the icon on a phone's launcher; that the Play Console accepts the kit (nothing uploaded); whether the listing reads right to Pedro.

## 0.21 — 2026-12-20 — V5 Wind, Ink, Drift
Chat: bundle 10 "scenes", main chat Claude Sonnet 5.5 (thin); row V5 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.6, reference `esc-mock-04.jpg`)
- Wind, was Dunes (Energy): `engine/scenes/dunes.js` is now `wind.js`, scene id `wind`, label "Wind". One wind field (a drift to the right and up, bent by three slow sine waves of x, y and time). 240 streaks of 16 segments; each lives 5 to 11 s through `life()`, born at a seeded place; its path is the field's streamline from there, and over its life the streak slides 14 steps along it. Each segment's alpha follows sin along the streak's length, times the life's rise and fall. "size" brightens the streaks and lengthens their steps 15 %. The three dune ridges are gone.
- Ink (Mystic): five lines, one per slot; each lives 40 to 56 s through `life()`, draws itself for the first 60 % of its life, rests to 80 %, then fades out; the slot's next line is born as it ends. Paths are larger loops than before (one to two turns in x and y) with a fainter wobble. Width follows the path's speed (the step's length against the path's mean step, 0.5 to 3.1 px, times 1 to 1.35 with "size"). Each drawing head glows (one radial gradient a head, at most five).
- Drift (Sleep): 150 stars (20 to 60 s lives, fade in and out) and five aurora curtains (70 to 130 s lives, seeded place, width and height). A curtain is 64 thin columns above a wavy lower edge that sways on sine waves of 70 to 165 s; one vertical gradient a curtain, made in a unit column and placed on each column by a transform, so the light follows the edge; columns vary a little in brightness. The dimming with the breath and over the first ten minutes stays. The four colour fields are gone.
- `engine/store.js`: a saved scene `dunes` reads as `wind`. `engine/moods.js`, `engine/visual.js`, `engine/main.js` follow the rename; `tools/make_store.py` comments name Rings and Wind.
- Tests: Wind's 240 × 16 within the budget with the bokeh, fade along the length, fade before rebirth, spread over the screen, no jump between frames except an unseen rebirth, half speed, "size"; Ink's five lines, the draw, rest and fade phases, rebirth from nothing, width rising with the step's length, drawn part still between frames, heads at the line ends, paths on screen; Drift's 150 stars and five curtains, very slow sway, fade before rebirth, edges in place, dimming; the saved `dunes`.
- `README.md` (0.21), `package.json` 0.21.0, the page's search description.
- Archived first: `docs/archive/2026-12-20-v20-before-v5/` (0.20 with screenshot). This row's check `check.py`, its output, See shots of the three scenes on their mood palettes and on another palette each, the `look.py` output, the home screenshot: `docs/archive/2026-12-20-v5-wind-ink-drift/`.

Decided by the agent
- Wind has 240 streaks, not the SPEC's aim of 250: 250 × 16 = 4,000 segments, and the seven bokeh discs count in the same budget. 240 × 16 + 7 = 3,847.
- "Width follows speed" read to the letter: wider where the path runs fast. The speed is the path's own (point spacing), not the pen's easing, so a line keeps its widths after it is drawn.
- Caught in the agent's first screenshot: the see-through lines of Wind and Ink showed beads at every joint (round caps of separate segments overlapping). Wind now uses butt caps; Ink draws runs of nearly equal width (within 0.35 px) as one path. The first Drift curtains had a hard, bright lower edge that read as hills; the unit-column gradient fixed it.
- Draw time on the build machine: Wind 2.09 ms, Ink 0.68, Drift 0.69 (budget 12). In the page with the sound on, 30 frames a second; mean script time a frame 2.3 ms (Wind), 0.8 (Ink), 1.0 (Drift).

Rejected: one gradient per curtain column (320 gradients, budget 80); one polygon with a fixed gradient per curtain (its light could not follow the wavy edge); 250 streaks (over budget with the bokeh); keeping the dune ridges and the colour fields (they never fade; §11.6 says every mark does).

Check: `npm test` 57 of 57. `tools/look.py`: no script error, peaks 0.439 to 0.543, all six scenes within the draw budget. Check script: a saved `dunes` shows Wind selected; Wind, Ink and Drift run at 30 frames a second in See; no script error. Not checked: how the three scenes look and feel on a phone, heat, and whether they are denser in the way the reference means. That is Pedro's.

## 0.20 — 2026-12-20 — V4 Tide, Rings, Light
Chat: bundle 10 "scenes", main chat Claude Sonnet 5.5 (thin); row V4 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.6, reference `esc-mock-04.jpg`)
- `engine/scenes/common.js`: `life(t, i, l0, l1, salt)`, the one rule for "every mark is born, lives and fades": mark i lives l0 to l0 + l1 s of scene time, its lives end to end from a seeded offset; it gives the generation (a new place and shape at each birth through `hash(i, g, …)`) and the share of the life lived. No `Math.random()`, no memory.
- Tide (Calm): 30 wave lines spread over the whole height, each two sine waves of its own, weight 0.6 to 2.2 px, brightness rising and falling over a life of 18 to 34 s; 70 short glints (2 to 5 s each). The set rises 9 % of the height with "size", as before.
- Rings, was Ripples (Relax): `engine/scenes/ripples.js` is now `rings.js`, scene id `rings`, label "Rings". A note is a set of 4 to 7 rings, GAP 2.4 % of the shorter side apart, spreading at 6 % a second (ding 1.3 ×, tap 0.6 ×) and fading over 7 s, with a bright core (one radial gradient) for its first 1.6 s. Seeded drops: a drop slot every 7/8 s; a drop is born when fewer than 6 note sets are alive at that moment. Rings are flatter ellipses as in the reference (0.55, was 0.42). "size" brightens the rings a little; the water's six fixed lines are gone (they never faded).
- Light (Happy): the sun above a horizon at 56 % of the height, swelling with "size"; 56 rays (thin wedges, one shared gradient, each living 10 to 24 s at a seeded angle and turning very slowly); 8 halo rings born at the sun and widening to 5 sun radii as they fade (26 s); below the horizon a dark wash and 230 glints (1.5 to 4 s each) on the sun's path, shorter and closer near the horizon. The five colour bands are gone.
- `engine/store.js`: `RENAMED`, so a saved scene `ripples` reads as `rings` and the user keeps the chosen scene. `engine/moods.js`, `engine/visual.js`, `engine/main.js` follow the rename.
- `tools/look.py` prints the mean draw time of each scene: the canvas loop of `engine/visual.js` on a canvas of the page's size (585x1266 at 390x844 ×3), 150 frames a scene with 24 notes, bokeh included; it exits 1 over 12 ms. `CLAUDE.md` Commands says so.
- Tests: `life`; the budget (at most 4,000 segments and 80 gradients a frame, bokeh included, all six scenes, four times); Tide's 30 lines and 70 glints, full height, varied weight, fade-out before rebirth, no jump between frames, half speed; Rings' 4 to 7 rings a set, core at birth, at least 6 sets alive with no notes and with sparse notes, no drop born under dense notes, drops stable between frames; Light's 56 rays, 8 halo rings, 230 glints all below the horizon, half speed; the saved `ripples`.
- `README.md` (0.20), `package.json` 0.20.0, the page's search description.
- Archived first: `docs/archive/2026-12-20-v19-before-v4/` (0.19 with screenshot). This row's check `check.py`, its output, See shots of the three scenes on their mood palettes and on another palette each, the `look.py` output: `docs/archive/2026-12-20-v4-tide-rings-light/`.

Decided by the agent
- Drops are decided at their birth from the notes then alive, so a drop never pops in or out mid-life. The cost: right after a dense burst of notes ends, fewer than 6 sets can be alive for a few seconds until new drops are born (one slot every 0.875 s). With no notes or sparse notes the test holds at least 6 at every sampled time.
- Ring sets: the reference shows bright cores on a few sets and faint large sets elsewhere; drops are drawn at 55 % of a note's strength.
- Draw time on the build machine: Tide 0.36 ms, Rings 0.11, Light 0.34 (budget 12). In the page with the sound on, 30 frames a second, mean script time 0.5 to 0.8 ms a frame.

Rejected: keeping the fixed water lines in Rings and Light's colour bands (they never fade; §11.6 says every mark does); one gradient per ray in Light (56 gradients for one effect; one shared radial gradient with a per-ray alpha does it); drops that switch on and off with the live note count (they would appear and vanish mid-life).

Check: `npm test` 56 of 56. `tools/look.py`: no script error, peaks 0.441 to 0.513, all six scenes within the draw budget. Check script: a saved `ripples` shows Rings selected; Tide, Rings and Light run at 30 frames a second in See; no script error. Not checked: how the three scenes look and feel on a phone, and whether they are denser in the way the reference means. That is Pedro's.

## 0.19 — 2026-12-20 — S3 Palettes
Chat: bundle 9 "colour", main chat Claude Sonnet 5.5 (thin); row S3 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.5)
- `engine/theme.js`: a palette has three or four colours (`c`) and its own two base colours (`b`). New: Sunset, Reef (four colours each) and Aurora (three), with the SPEC's numbers. The fixed blue base under every palette and the `dim` number that darkened it are gone; Night now has its own near-black base. `slots(c)` gives the page's four colour slots, `c[i % c.length]`.
- Follow mood: Calm Lagoon, Relax Reef, Happy Sunset, Energy Dusk, Mystic Aurora, Sleep Night. Each mood in `engine/moods.js` names its palette; the moods' own three colours (`bg`) are gone. Sleep's card still turns to Night.
- Page: `--c1` to `--c4` (`c[i % c.length]`) and `--b1`, `--b2`, all cross-fading 2.5 s. The body has a fourth soft colour field (lower left) for `--c4`; under the four fields, the palette's base gradient. The settings sheet's darker base mixes the colours with the palette's base, not with the fixed blue. The browser's theme colour follows the base.
- Scenes: every `% 3` is `% f.c.length`; the `c[2]` of Ink's line and Light's sun core is the palette's last colour. `Visual.colours` cross-fades between palettes of different lengths (each colour fades from the old colour of the same slot).
- Colour setting: a grid of swatches, five to a row: a raised cell with the palette's gradient (135°) and its name under it; the selected cell sinks and its swatch gets a white ring. Order and "Mood" swatch from mock-up 03: Mood, Lagoon, Sunset, Reef, Aurora, Dusk, Deep sea, Forest, Sand, Night. Press motion, sweep and haptic (10) as every chip.
- `CLAUDE.md` look rule: "the palette's gradient over its own base". `README.md` (0.19), `package.json` 0.19.0, the page's search description.
- Tests: the nine palettes, the three new ones word for word, three or four colours and two bases each, the mood defaults, four page slots; every scene draws whole colours with a four-colour palette and reaches its fourth colour.
- Archived first: `docs/archive/2026-12-20-v18-before-s3/` (0.18 with screenshot). This row's check `check.py`, its output and shots (each mood on follow mood, Sunset, Reef, Aurora, the sheet, See on Reef), the `look.py` output: `docs/archive/2026-12-20-s3-palettes/`.

Decided by the agent
- Base colours of the six older palettes: the SPEC gives only the new three. Taken from the approved mock-up (`docs/archive/2026-12-20-mock-simplify/mock.html`), so Lagoon keeps its base and the others get a dark base of their own hue. Night keeps its three colours (the mock-up's differ; the SPEC does not change them).
- Three-colour palettes fill the fourth slot with their first colour (`c[3 % 3]`), so Lagoon now shows a little more of its blue at the lower left. The fourth field is smaller than the other three.
- The Mood swatch shows the mock-up's fixed ring of colours, not the current mood's palette as in 0.10. Its label is "Mood", as in the scene row: "Follow mood" (the mock-up) wrapped to two lines at 390 px and made the first row taller.
- `c[2]` becomes the last colour, not `c[2]`, so Sunset's sun core is its gold and Reef's ink its salmon. For three-colour palettes nothing changes.

Rejected: keeping `dim` beside the bases (two ways to darken one thing); the Mood swatch following the current mood (the mock-up shows a fixed ring).

Check: `npm test` 52 of 52. `tools/look.py`: no script error, peaks 0.432 to 0.499. Check script: each mood on follow mood sets its palette (`--c1` to `--c4`, `--b1`, `--b2`, theme colour); each of the nine swatches sets its palette, vibrates 10 and is saved; Night survives a reload; the ten swatches sit in two even rows of 68 px at 390x844; no script error. Not checked: how the new palettes look on a phone, and whether the swatches read at a glance. That is Pedro's.

## 0.18 — 2026-12-20 — B3 Breathe by need
Chat: bundle 8 "breathe", main chat Claude Sonnet 5.5 (thin); row B3 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.3)
- Breathe asks "What do you need?" (the title) and shows four raised cards on the stage, with the SPEC's names, lines and lengths: Panic (`small`, 5 min), Calm down (`sigh`, 5 min), Unwind (`settle`, 5 min), Sleep (`settle`, 10 min). One tap starts a card, and the sound if it was off. No pattern names, no length choice. The cards are data in `engine/breath.js` (`NEEDS`, `NEED_ORDER`), checked word for word by a test; Box and 4-7-8 stay in the clock and its tests, and no control reaches them.
- Running view: the ring, the word of the phase, "<card> · m:ss left"; the title fades out. A tap on the ring stops the card and returns to the cards. At the end the ring rests and shows one button, "again", which restarts the same card; the sound goes on (on Settle).
- Sleep: the colours cross-fade to Night when it starts (whatever the Colour setting); in the last 60 s the master gain ramps linearly to 0, then the sound stops (pause). Night stays until the cards come back.
- `engine/store.js`: the keys `breath`, `len`, `vibrate`, `words` are gone; a saved value of them is ignored (new test). The guide's vibration (15 ms each phase change) goes through `buzz`, so it follows Haptics; the words always show.
- Gone with the old Breathe card: the five pattern chips, the length chips, the sound on/off chip and the count of seconds.
- Feel (§8): cards are raised buttons (press motion, tap 10); the ring sinks to .96 and springs back on press (tap 10); "again" is a raised pill (tap 10). Cards slide up and fade in, 320 ms; the guide fades, 320 ms; reduced motion: fades only. In See the cards and "again" hide with the controls; the ring and the word stay.
- `README.md` (0.18), `package.json` 0.18.0.
- Archived first: `docs/archive/2026-12-20-v17-before-b3/` (0.17 with screenshot). This row's shots (cards, Panic running, "again", Sleep on Night, cards at 375x667), the click check `check.py` and its output, the `look.py` output: `docs/archive/2026-12-20-b3-breathe-by-need/`.

Decided by the agent
- The scale line and the mood row stay in Breathe (SPEC §4 keeps the mood row usable; §11.1 lists them on home). Mock-up 02 leaves them out; the four cards still fit at 375x667.
- The running view shows no count of seconds: §11.3 lists the ring, the word, the name and the time left.
- Switching to Breathe no longer starts the sound; the cards show first, and a card starts it.
- Pause during a card holds its time left; play goes on from there (and Sleep's fade starts again from now if it had begun).
- Leaving Breathe, or tapping the ring, ends a card; the music returns to Settle. At the end the card's name sits over "again"; a tap on the resting ring also returns to the cards.
- Mock-up 02's extra line "through the nose" under the ring is not added: it is not in the SPEC.

Caught by the agent in its check: "again" ended at once, because `restart()` runs `tick()`, which saw the old session start. The session start is now set before `restart()`.

Rejected: keeping a sound on/off chip (no control for it in §11.3); hiding the mood row as in the mock-up (it would reopen §4 and needs a size jump of the stage).

Check: `npm test` 49 of 49. `tools/look.py`: no script error, peaks 0.430 to 0.487. Click check (audio clock moved forward by a test-only offset to reach the ends): cards; Panic runs ("slow out", "Panic · 4:56 left"); ring tap returns to the cards; Calm down ends with "again"; "again" restarts at 4:59; Sleep sets `--c1` #161d30 (Night) and at its end the sound is paused and "again" shows; ring tap returns to the cards and Lagoon; Listen restores the mood title; vibrations 15 (state), 10 (taps), 15 (phases); no script error. Not checked: that Sleep's 60 s fade is heard as a smooth fade (the gain node is private; only the stop is checked), and the feel of the cards and the ring on a phone. That is on Pedro's list after bundle 8.

## 0.17 — 2026-12-20 — F3 See only, and the note pulse
Chat: bundle 7 "simple", main chat Claude Sonnet 5.5 (thin); row F3 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.4)
- The canvas draws only in See with the controls hidden. With the controls visible it draws nothing, so no scene and no bokeh move; the still gradient shows. `Visual.run(shown, live)`: shown and playing, up to 30 frames a second; shown and paused, one still frame; not shown, no frame at all (a resize no longer draws, and a colour fade no longer keeps the loop running while hidden).
- The eye hides the controls and starts the scene; a tap brings the controls back and stops the scene, and its last frame fades out in 320 ms (canvas opacity, `style.css`). Auto-hide, when on, hides the controls again after 5 s and the scene runs again. In Breathe the ring and the word stay over the scene (unchanged).
- The note pulse: every note with a tone field (pad fields, the ding, the Slide bands), from the engine or from a touch, appends its own `.pulse` ring: 1.5 px white line, scale 1 to 2.4, opacity 0.9 to 0, 700 ms, ease-out, removed when done. Low motion (setting or `prefers-reduced-motion`): opacity only. No vibration from it; only the user's touch vibrates, as before. It replaces the F2 pad ring (2 px, 1.5 times, 320 ms); the play button keeps its own ring.
- `tools/look.py --see`: also presses the eye, shoots See to `OUT-see.jpg` and taps once; at each step it prints the canvas's drawn pixels and opacity.
- `README.md` (0.17), `package.json` 0.17.0.
- Archived first: `docs/archive/2026-12-20-v16-before-f3/` (0.16 with screenshot). This row's shots (Listen, See, a pulse in flight), the pulse check and both outputs: `docs/archive/2026-12-20-f3-see-pulse/`.

Decided by the agent
- Each note gets its own ring element, so two close notes on one field both show; one shared element per field would cut the first ring off.
- The ring scales with transform, as §8 and §11.4 ask, so its line is 1.5 px at the start and widens with the scale as it fades (3.6 px at the end, at opacity 0). A line that stays 1.5 px would need a size animation. Checked in Chrome: an SVG `non-scaling-stroke` does not undo a CSS scale.
- The Slide bands follow the same numbers (uniform 2.4); their sides leave the screen at once, their top and bottom lines move apart.
- The tap sound (n = -2) has no tone field and sends no ring.
- Paused in See: one still frame, no loop.
- No pulse is added while the page is hidden.

Rejected: keeping the canvas running behind the controls at low opacity (§11.4 says it does not draw); a ring that starts at 2.4 times the size and shrinks in scale (its line would be 0.6 px when it is most visible).

Check: `npm test` 47 of 47. `tools/look.py --see`: no script error, peaks 0.430 to 0.491; with the controls visible the canvas holds 0 drawn pixels at opacity 0; in See 484 585 pixels at opacity 1; after a tap opacity 0. Pulse check: engine notes and a touch each add a ring, keyframes 0.9/none to 0/scale(2.4), 700 ms, ease-out; low motion 0.9 to 0 with no transform; no ring left 1.5 s after pause; vibrations 20 (play) and 16 (touch) only. Not checked: the ring and the fade on a phone, and whether the pulse is seen; that is on Pedro's list after bundle 7.

## 0.16 — 2026-12-20 — H1 Home and settings
Chat: bundle 7 "simple", main chat Claude Sonnet 5.5 (thin); row H1 by one fresh Claude Opus 5.5 agent.

Done (SPEC §11.1, §11.2)
- Top row: "esc" is a plain label; a settings button (round raised glass, sliders icon, `aria-label="Settings"`, pressed look while the sheet is open) and the eye. The breath pill is gone.
- Home: title, scale line, pan, mood row, switch, play. The ambient chips, the Pattern change card (slider, word, "next") and the Tap/Slide pill left the home screen; the card's row is folded to nothing in Listen and Play, so the stage has the space in all three states. The "melody" caption over the moods went too (mock-up 01 has none).
- Sheet, in the SPEC's order: sounds, any mix (six chips) · pace of change (slider, word, "next") · colour · scene · one raised row "More" (chevron) that unfolds pad (Tap, Slide), haptics, stop after, play starts, motion, auto-hide in See (On, 5 s / Off). Medical-device line last. Breath pattern, breath length and breath guide (vibration, words) are gone from the sheet.
- Feel (§8): every moved control keeps its own haptic and press motion (chips 10 or on/off 12/8, slider 5 for each 10 %, "next" 10, settings open/close 12/8). "More" is a raised button: press motion, toggle haptic 12/8, the chevron turns in 280 ms, its rows slide and fade in over 320 ms (fade only with reduced motion) and fade out in 200 ms. No size is animated.
- `README.md` (0.16), `package.json` 0.16.0, the page's search description.
- Archived first: `docs/archive/2026-12-20-v15-before-h1/` (0.15 with screenshot). This row's screenshots (Listen, Play, Breathe, sheet, sheet with More open), the click check and its output: `docs/archive/2026-12-20-h1-home-settings/`.

Decided by the agent
- The Breathe card (pattern chips, lengths, sound) stays on the home screen in the Breathe state until row B3 replaces it with the four cards; with the sheet's breath rows gone it is the only way to pick a pattern or a length. §11.1's "nothing else" is met in Listen and Play.
- The time left in a Breathe session is not shown until B3 (it lived in the pill). The session still ends on time.
- The sounds, the pace and the pad stay unsaved, as they were on the home screen; only what `engine/store.js` already saved is saved. The keys `breath`, `len`, `vibrate`, `words` stay in the store for B3 to remove; a saved "words off" or "vibration off" now has no control until then.
- Auto-hide is two chips (On, 5 s / Off) under its own heading instead of a toggle chip inside Motion.
- Headings in the sheet are lowercase, as in mock-up 03. The "More" row carries a small line naming what it holds, as in mock-up 03.

Rejected: animating the height of the "More" fold (size animation is not allowed, §8); a "Pattern change" card inside the sheet (the SPEC asks for one heading with the word and "next").

Check: `npm test` 47 of 47. `tools/look.py`: no script error, peaks 0.436 to 0.488. Click check in headless Chrome: sheet opens, a sound chip, "next", More open and closed, Slide chosen, auto-hide saved off; vibration log 20, 15, 12, 12, 10, 12, 10, 10, 8, 8, 15; no error. Not checked: the feel on a phone.

## 2026-12-20 — plan for a simpler esc: SPEC §11 and bundles 7 to 12 (no version change)
Chat: the same planning chat with Pedro, Claude Fable 5.2. Nothing in the app changed.

Pedro (19:13) on the mock-ups: "Incredible!" Added: "when a note plays in the pan, there should be a line ring pulse that pulses out from it"; "the visualizer animations appear when you click on visualizer, with the UI on, the animations should be off". "Make the plan!"

Done
- `docs/SPEC.md` §11: home, settings sheet, Breathe by need, scenes only in See and the note pulse, palettes of three or four colours, six denser scenes with a draw budget.
- `docs/BACKLOG.md`: bundles 7 to 11 (H1, F3, B3, S3, V4, V5, A3) put before the case study, which is now bundle 12. Written on his "Make the plan!"; he vetoes.
- `docs/archive/2026-12-20-plan-simplify/index.html`: the plan as he reads it, with the four mock-up sheets.

Decided by the chat, open to his veto: Aurora as a third new palette; the mood-to-palette map; Sleep = `settle` for 10 minutes with Night and a fade (no study sets 10); box and 4-7-8 off the screen; the pad layout toggle into "More".
Superseded: mock-up 01 shows a scene behind the controls; his 19:13 rule removes it.
Found: a note ring already exists (`ring()` in `engine/main.js`); he did not see it, so F3 replaces it with a clearer one.

## 2026-12-20 — mock-ups for a simpler esc (no version change)
Chat: planning chat with Pedro, Claude Fable 5.2. Nothing in the app changed.

Pedro (19:02, 19:05): more colour schemes (a sunset; blue, aqua, pink, salmon). Scenes "more alive, more dense on the screen, not just a slow line moving"; 4 or 5 lines that slowly disappear. The settings entry on the wordmark is not recognisable. Pace and other controls can move to settings. Breathing settings are "too technical": choose by need, lengths set from studies, start again for more. "Someone in panic needs a simple fix, not a circuit board."

Done
- `docs/archive/2026-12-20-mock-simplify/`: `mock.html`, `shoot.py`, four JPG sheets. 01 home with less UI (Sunset, Reef). 02 Breathe by need (Panic, Calm down, Unwind, Sleep; one tap starts). 03 settings sheet with sounds, pace, colour swatches, scene; Play. 04 six denser scenes.
- Lengths proposed: 5 minutes for Panic, Calm down, Unwind (Balban 2023, 5 minutes a day of cyclic sighing; Bentley 2023, sessions under 5 minutes tied to no effect, more than 5 adds nothing). Sleep 10 minutes is a design choice, not from a study.

Not decided: all of it. No row was added; Pedro adds the rows.

## 0.15 — 2026-12-20 — A2 Play Store kit
Chat: bundle 6 "ship", main chat Claude Sonnet 5.5 (thin); row A2 by one fresh Claude Opus 5.5 agent.

Done
- `tools/make_icon.py` (rdr's method): the app's pan seen from above, as on the Listen screen (glass disc, ding in the centre, eight sunk tone fields, the lower-right one lit, the halo outside; ratios measured on the 0.14 screenshot), on the lagoon gradient of `style.css` with Lagoon's three colours. Writes, for every density, the adaptive foreground, an adaptive background PNG (the gradient), a monochrome layer for Android 13 themed icons, legacy square and round icons; the adaptive XMLs (now with `<monochrome>`); `ic_launcher_background` colour `#0B3558`; `store/icon-512.png` (512, no alpha) and `store/feature-graphic-1024x500.png` (the pan, "esc" in Inter 600, "handpan, breath, calm light" in Instrument Serif italic, "Free. No ads. No account." — the app's own fonts, read from `fonts/`).
- Capacitor's default launcher drawables (`drawable/ic_launcher_background.xml`, `drawable-v24/ic_launcher_foreground.xml`) removed; nothing referenced them.
- `tools/make_store.py` (rdr's method): serves `dist/`, five phone screenshots at 1080 x 1920 from the built app, each in a fresh page: 01 Listen (Calm, Tide), 02 Play (Relax, Ripples), 03 Breathe (Happy), 04 See (Energy, Dunes, controls hidden), 05 the settings sheet scrolled to "esc guides a pace. It is not a medical device." Fails on any script error.
- `store/README.md`: graphics table, app name, short description (69 of 80), full description (1,492 of 4,000), category, free with no ads and no purchases, data safety answers, what is still needed before a release. `store/privacy.md`: no data collected, nothing leaves the phone, settings in one key on the phone, permissions explained, the medical-device line.
- `README.md` (0.15, two rows in Parts). `package.json` 0.15.0.
- Archived first: `docs/archive/2026-12-20-v14-before-a2/` (0.14 with screenshot). This row's listing, privacy text, screenshot contact sheet and check output: `docs/archive/2026-12-20-a2-store/`.

Dependency (why): Pillow and numpy (Python, tools only, as rdr's `make_icon.py` uses Pillow) to draw the icons and graphic; numpy for the gradient and the glass highlight. Nothing of them reaches `dist/` or the APK.

Checked
- `npm test`: 47 of 47. `tools/look.py`: no script error, peaks 0.45 to 0.48. Screenshot looked at once: same as 0.14.
- Sizes and modes of every store image (RGB, no alpha); description lengths counted in code. The icon, the feature graphic, the monochrome layer and the five screenshots looked at once each.

Not verified
- The launcher icon on a phone (adaptive mask, themed icon) and the APK build with the new resources: the APK workflow after the push is their first compile.
- That the Play Console accepts the kit: nothing was uploaded.
- Whether the listing text reads right to Pedro, and whether the icon reads as a handpan at launcher size.

Decided
- Category Music & Audio, as rdr: what esc gives is sound, breath pacing and pictures; the listing makes no health claim beyond the SPEC's medical-device line.
- The listing describes what the app does and makes no claim about anxiety or health (CLAUDE.md: no health claim that is not in the SPEC).
- The privacy text's public address is its GitHub page (the repo is public, issues open); `privacy.md` states that the `INTERNET` permission is Capacitor's default and unused.
- Screenshots stay 9:16 (1080 x 1920) as rdr's; the 360 x 640 viewport shows the pan smaller in Listen than on a tall phone.

Rejected
- A web manifest and home-screen icons for the page (rdr writes `icons/`): not in the row; `index.html` unchanged.
- Removing the `INTERNET` permission: not in the row, and untried against Capacitor's local server.
- Tablet screenshots: the layout is one phone column; none listed.

## 0.14 — 2026-12-20 — A1 APK
Chat: bundle 6 "ship", main chat Claude Sonnet 5.5 (thin); row A1 by one fresh Claude Opus 5.5 agent.

Done
- Capacitor Android wrap, the method of `apcanario/rdr` (its `apk.yml`, `capacitor.config.json`, `tools/build.mjs`, `MainActivity`, committed debug key; its rules not copied). `capacitor.config.json`: `com.apcanario.esc`, `webDir: dist`, background `#0b3558` (the base colour of `style.css`).
- `tools/build.mjs` copies `index.html`, `style.css`, `engine/`, `fonts/`, `audio/` into `dist/`. `pages.yml` now runs it and uploads `dist/` (it had the same list inline), so the page and the APK are the same files.
- `android/` from `npx cap add android` (Capacitor 8.6.3), then: `MainActivity` full screen (status and navigation bars hidden, back after a swipe, hidden again on focus), draws under a camera cut-out, phones upright and tablets free; `AndroidManifest.xml` asks for `VIBRATE` (without it `navigator.vibrate` does nothing in a WebView); a plain launch screen in `#0B3558` and the same colour for the Android 12+ launch screen (the Capacitor logo splash removed: no white or logo flash at night); `build.gradle` versionCode from the run number and versionName `0.14.0+N`, signed with `android/app/debug.keystore` (new, pkcs12, alias `androiddebugkey`, passwords `android`, public as in rdr; never for a store release).
- Screen on while playing: Android's WebView has no screen wake lock, so `navigator.wakeLock` (kept for the browser) does nothing in the APK. `android/.../ScreenPlugin.java` is a local Capacitor plugin, `EscScreen.keepOn({ on })`, that sets or clears `FLAG_KEEP_SCREEN_ON`. `engine/main.js` calls it on play and pause through `Capacitor.nativePromise`, inside try/catch; in the browser there is no `Capacitor` and nothing happens.
- `.github/workflows/apk.yml`: rdr's recipe (Node 22, Java 21, SDK 36, build-tools 35.0.0, `npm ci`, `npm test`, `build:android`, `assembleDebug`), then a step that fails the build if `aapt dump permissions` does not list `android.permission.VIBRATE`, then `esc-debug.apk` on the release `latest`.
- `docs/INSTALL.md`. `README.md` (0.14, Android line, two rows in Parts). `package.json` version 0.14.0. `.gitignore` (node_modules, dist).
- Archived first: `docs/archive/2026-12-20-v13-before-a1/` (0.13 with screenshot). Check script and output: `docs/archive/2026-12-20-a1-apk/`.

Dependency (why): `@capacitor/cli`, `@capacitor/core`, `@capacitor/android` 8.6.3 as dev dependencies, only to wrap the files into an APK; nothing of them is loaded by the page and Pages installs none of them. 8.6.3 because rdr's APK builds with exactly that version and that SDK and Java setup (9.2.0 is out; untried here).

Checked
- `npm test`: 47 of 47. `tools/look.py`: no script error, peaks 0.43 to 0.54. Screenshot looked at once: same as 0.13.
- `check.py` (headless Chrome, a stub in place of the APK's bridge): play calls `EscScreen.keepOn(true)`, pause `(false)`; without the bridge, no call and no error; the play and pause vibrations (20 and 10-40-10) still reach `navigator.vibrate`.

Not verified
- The Android build: this machine cannot reach Google's Maven or the Gradle servers, so the Java and Gradle files were not compiled here. The APK workflow, after the push, is their first compile.
- Vibration in the APK on a phone: the workflow confirms the permission is in the APK; whether the buzz is felt, and whether 5 to 22 ms pulses are too weak on the WebView, needs Pedro's phone. If they are too weak, a haptics plugin is a dependency and needs its own row.
- Full screen, the screen staying on, the launch colour: not seen on a device.

Decided
- Screen on only while playing (the row's words), not whenever the app is in front as in rdr.
- A local plugin, not `addJavascriptInterface`: Capacitor's bridge loads the page inside `onCreate`, so an interface added after it may miss the first page; a plugin registered before `super.onCreate` is in place from the start.
- Phones upright, tablets free, as rdr: the layout is one column of at most 440 px.
- The launcher icon stays Capacitor's default; the icon set is row A2's.

Rejected
- `@capacitor-community/keep-awake` and `@capacitor/haptics`: dependencies; the first is twenty lines of app code, the second needs its own row (the backlog says so).
- Capacitor 9: untried against rdr's working CI setup.
- A web wake lock polyfill (a looping silent video): SPEC §9, no video.

## 0.13 — 2026-12-20 — V3 Ink and Drift
Chat: bundle 5 "the other scenes", main chat Claude Sonnet 5.5 (thin); row V3 by one fresh Claude Opus 5.5 agent.

Done (SPEC §7, Mystic and Sleep; SPEC §6, Sleep uses Night)
- `engine/scenes/ink.js` (Mystic): one line that draws itself. Time is cut into strokes of 48 s; stroke k's path is a closed form of k (hash, no `Math.random`): two sine pairs in x and y plus a small fast wobble, inside 11 % to 89 % of the width and 13 % to 79 % of the height. The pen draws the path over the first 72 % of the stroke (eased at both ends; the last segment ends exactly at the pen, so the line grows smoothly), the line holds, then fades over the rest; the next stroke starts from nothing. Width swells and thins along the path like a brush (160 segments); "size" widens it by up to 35 % and brightens it. A faint dot marks the pen's tip. The notes are not read.
- `engine/scenes/drift.js` (Sleep): four large radial colour fields of the palette (lifted 12 % toward white, so they stay dark on Night), each on its own slow loop of 113 to 187 s and 3 % to 6 % of the screen. They dim with the breath (75 % at "size" 0) and over the audio clock, from full to 45 % over the first 600 s, eased. The notes are not read.
- `engine/visual.js` `SCENES` has all six; the Tide fallback now serves only an unknown id. `engine/store.js` `scene` choices and the sheet's "Visuals: scene" row gain Ink and Drift; that row is now a 4-column grid as the Colour row (7 chips, 84 px each on a 390 px screen).
- Sleep: Night by default was already built (S2, `moods.js` `palette: 'night'`); Drift is now its scene. Checked in the browser: with no colour chosen, Sleep's first colour is `#161d30` (Night).
- Tests (`test/visual.test.mjs`, 2 new, 2 changed): Ink and Drift in the no blur / no shadow / no `Math.random` / same-frame-same-calls test; every mood's scene resolves to itself. Ink: nothing at a stroke's start, the line grows, full at 72 %, alpha 1 while drawing, near 0 at the stroke's end; half speed equals half time; a frame later the line grows under 1.5 % of the width and its drawn part does not move; the tip is at the line's end; strokes differ; 40 strokes stay on screen; "size" widens and brightens. Drift: four fields; half speed equals half time; a frame moves a field under 0.1 % of the width; brighter with "size"; dim 1 at 0 s, 0.45 at 600 s and after; at 900 s under half of the start; fields stay on screen. `npm test` 47 of 47.

Measured (headless Chrome, 390 × 844 at 3×, sound on, `docs/archive/2026-12-20-v3-ink-drift/check.py`, output beside it; 10 s each)
| Scene, state | Frames a second | Script ms a frame: mean / p95 / max |
|---|---|---|
| Ink, Listen | 29.9 | 0.36 / 0.5 / 3.8 |
| Ink, See | 30.0 | 0.39 / 0.6 / 0.9 |
| Drift, Listen | 29.2 | 0.38 / 0.6 / 5.6 |
| Drift, See | 30.0 | 0.31 / 0.4 / 3.0 |
A desktop CPU, not a phone.

Checked
- `npm test`: 47 of 47. `tools/look.py`: no script error, peaks under 0.9.
- `check.py`: Ink chip vibrates 10 and is stored; Ink made to fail (setting `lineJoin` throws) and Drift made to fail (a radial gradient over 300 px throws): the canvas still drew 59 and 52 frames in 2 s, the sound kept playing, no page error. No blur, filter or shadow set on any canvas. No script error.
- Screenshots looked at once: See with Ink, See with Drift on Night, the sheet.

Not verified
- How either scene looks or moves on a phone. On Night the Drift fields are very faint in the screenshot; whether they read at all on a phone screen at night, and whether the Ink wobble reads as a hand-drawn line or as a scribble, only Pedro can say. No agent judges a scene.
- The ten-minute dim over a real session: it reads the audio clock, which starts when the sound first starts, so a switch to Sleep late in a session opens already dimmed (not a flicker: the colours cross-fade).

Decided
- "Dim" (SPEC: "move very slowly and dim") read as two closed forms: with the breath, and over the first ten minutes of the audio clock. No memory, no timer of its own.
- Ink and Drift ignore the notes, as Light and Dunes; the bokeh under every scene answers them.
- Ink fades out and starts a new line instead of drawing forever: a scene keeps no memory, so one line cannot grow without end; a fixed stroke length keeps each frame a function of time.

Rejected
- Ink as a growing list of points (a pen with state): SPEC §7, no memory beyond the notes.
- A blur or glow on the ink line or on the fields: no blur, no filter; radial gradients and plain strokes only.
- Drift dimming with a timer of its own: the one audio clock already gives the time.

Archive: `docs/archive/2026-12-20-v12-before-v3/` (version 0.12 files and screenshot), `docs/archive/2026-12-20-v3-ink-drift/` (check script, its output, screenshots).

## 0.12 — 2026-12-20 — V2 Light and Dunes
Chat: bundle 5 "the other scenes", main chat Claude Sonnet 5.5 (thin); row V2 by one fresh Claude Opus 5.5 agent.

Done (SPEC §7, Happy and Energy)
- `engine/scenes/light.js` (Happy): a soft sun high in the middle (30 % down), radius 17 % to 26 % of the shorter side with "size", a radial core and a wide halo (2.4 × the radius); below it five soft bands of colour across the screen, each a filled strip that waves a little, drifts up and down by 2 % of the height over 43 to 67 s, and turns from one palette colour to the next and back over 53 to 89 s. Brightness of sun and bands rises a little with "size". The notes are not read: the bokeh under every scene already answers them.
- `engine/scenes/dunes.js` (Energy): 110 particles, each a short streak (its place now, 0.2 s and 0.4 s ago), left to right at 3 % to 7 % of the width a second. No memory: a particle's place is a closed form of its index (hash, no `Math.random`) and the time; its height is a streamline of one wind field (two slow sines of x and t shared by all particles), so neighbours bend the same way. Each fades in over the first 15 % of its crossing and out over the last, so the wrap never pops. With "size" the particles lift by up to 6 % of the height and brighten. Three dune ridges lie low (74 %, 82 %, 90 % of the height) and shift very slowly.
- `engine/visual.js` `SCENES` gains both; `engine/store.js` `scene` choices gain `light`, `dunes`; the sheet's "Visuals: scene" row shows Mood, Tide, Ripples, Light, Dunes (66 px each on a 390 px screen). Ink and Drift (V3) still fall back to Tide.
- Tests (`test/visual.test.mjs`, 2 new, 2 changed): both scenes in the no blur / no shadow / no `Math.random` / same-frame-same-calls test; `sceneFor` now gives light and dunes, ink falls back. Light: the sun grows over 1.4 × and brightens with "size"; half speed equals half time; a band's colour and edge move under 0.5 a frame; a band's colour at 0 s and 25 s differs; bands stay on screen. Dunes: at least 90 % of the particles drawn; half speed equals half time; every streak runs left to right and stays inside the screen plus its edge, faded where it is off screen; between two frames all but two particles move under 1 % of the width; the mean height lifts over 2 % of the screen with "size"; three ridges.

Measured (headless Chrome, 390 × 844 at 3×, sound on, `docs/archive/2026-12-20-v2-light-dunes/check.py`, output beside it; 10 s each)
| Scene, state | Frames a second | Script ms a frame: mean / p95 / max |
|---|---|---|
| Light, Listen | 29.6 | 0.39 / 0.5 / 5.8 |
| Light, See | 30.0 | 0.33 / 0.5 / 3.9 |
| Dunes, Listen | 29.9 | 0.98 / 2.9 / 5.3 |
| Dunes, See | 30.0 | 0.68 / 0.9 / 3.1 |
A desktop CPU, not a phone. Dunes costs about twice Tide; still small next to the 33 ms of a frame.

Checked
- `npm test`: 45 of 45. `tools/look.py`: no script error, peaks 0.44 to 0.49 (under 0.9).
- `check.py`: Light chip vibrates 10 and is stored; Light made to fail (`arc` throws) and Dunes made to fail (setting `lineCap` throws): the canvas still drew 58 to 60 frames in 2 s, the sound kept playing, no page error. No blur, filter or shadow set on any canvas. No script error.
- Screenshots looked at once: See with Light, See with Dunes (Lagoon colours and Night), the sheet.

Not verified
- How either scene looks or moves on a phone; whether the sun reads as a sun or as one more bokeh disc; whether Dunes is calm enough for Energy. No agent judges a scene.
- Frame rate and heat on a real phone; Dunes is the heaviest scene so far.

Decided
- Light and Dunes ignore the notes; the bokeh layer already brightens with each note. Less to judge, less to draw.
- Dunes adds three low ridges to the particles: the SPEC names the scene Dunes; the ridges give the wind a ground. They follow the same slow rule as Tide's lines.
- First Dunes draft: the wind field's waves were 3.5 % and 1.5 % of the height; in the screenshot many streaks stood at up to 50°, more rain than wind. Cut to 1.5 % and 0.4 % (slope under about 25°) before the commit; that first screenshot was overwritten by the rerun of `check.py`.

Rejected
- Particles with state (positions moved each frame): a scene keeps no memory (SPEC §7); a closed form gives the same frame twice and survives a dropped frame.
- Wind speed that follows "size": with no memory, a speed change would make every particle jump; "size" moves the particles' height instead, which is continuous.
- Rays or a glow filter on the sun: no blur, no filter; two radial gradients only.

Archive: `docs/archive/2026-12-20-v11-before-v2/` (version 0.11 files and screenshot), `docs/archive/2026-12-20-v2-light-dunes/` (check script, its output, screenshots).

## 0.11 — 2026-12-20 — V1 Canvas engine, Tide and Ripples, See
Chat: bundle 4 "visual engine", main chat Claude Sonnet 5.5 (thin); row V1 by one fresh Claude Opus 5.5 agent.

Done (SPEC §7, the Visuals setting of SPEC §5, the bokeh of SPEC §8)
- `engine/visual.js`: one canvas (`#scene`) behind the glass, half the screen's pixels (585 × 1266 on a 390 × 844 screen at 3×), drawn with `requestAnimationFrame` at 30 frames a second at most, while the sound plays; paused, the last frame stays. Each frame: the bokeh, then the scene. Each layer and the whole frame sit inside try/catch; a scene that throws is dropped for the session and the bokeh goes on. The loop never touches the audio. Colour changes cross-fade on the canvas over 2.5 s, as the page's; the saved colours apply at once at load.
- A scene is a pure function of the frame `{ w, h, t, size, c, notes, speed, drift }` (`engine/scenes/`): no audio, no DOM, no clock, no `Math.random()` (a note's place is a hash of its index and start time). No blur, no filter, no shadow.
  - `tide.js` (Calm): five wave lines, each two slow sines, a faint fill under each; the set rises by up to 9 % of the height with "size".
  - `ripples.js` (Relax): six faint lines of still water that brighten with "size"; each note sends two flattened rings (the second 0.7 s later) that spread at 6 % of the shorter side a second (ding 1.3 ×, tap 0.6 ×) and fade over 6 s.
  - `bokeh.js`: the seven discs of the CSS layer of version 0.10, same places, sizes and periods, now drawn on the canvas as the base of every scene; one disc brightens for 0.32 s at each note. The CSS layer and its `#bokeh` markup are gone.
  - `common.js`: colour parsing, lift toward white (so Night still shows a faint line), the hash.
- Time: the one audio clock, read at the speaker (`getOutputTimestamp`, moved on by the time since it was taken), so a ring starts when its note is heard. "size" comes from the one breath clock (`B.at`) at that time. In Breathe the scene follows "size" in full; in Listen and Play at 40 % of its depth around 0.5 (`DEPTH`), so the music's breathing shows without the full swing. The recent notes: every note the engine or the user plays, the last 24.
- `engine/moods.js`: each mood names its scene of the SPEC table (tide, ripples, light, dunes, ink, drift). `sceneFor()`: a scene not built yet (Happy, Energy, Mystic, Sleep until V2 and V3) shows Tide.
- See: the eye button, top right of the header (raised, press motion, toggle vibration 12 on / 8 off). In See the controls fade out (320 ms, opacity only) and cannot be touched; in Breathe the ring, the word and the count stay. A tap anywhere brings the controls back (no vibration: it is not a control); a tap on a spot with no control hides them again; with auto-hide on, they hide 5 s after the last touch (not while the sheet is open). The eye shows its pressed state while See is on; a tap on it ends See.
- Settings: `engine/store.js` keys `scene` (mood, tide, ripples; V2 and V3 add theirs), `motion` (normal, low), `autohide` (on, off); defaults follow mood, normal, on. Sheet rows "Visuals: scene" (Mood, Tide, Ripples) and "Visuals: motion" (Normal, Low, Auto-hide "in See, 5 s"); chips with press motion, sweep and their vibrations. Low motion and `prefers-reduced-motion` halve every scene speed and stop the bokeh drift (SPEC §7, §8). "+ See" in "Play starts" is enabled: play starts the sound, a Breathe session and See with the controls hidden.
- Tests: `test/visual.test.mjs` (9): 30 fps and 24 notes; each mood's scene in SPEC order; the scene setting and the Tide fallback; every layer draws with no blur, filter or shadow set and no `Math.random`, and the same frame draws the same calls; hash range; bokeh: seven discs, still with low motion, one disc to 0.95 for 0.32 s on a note, none for a tap; Tide rises more than 8 % of the height from size 0 to 1, half speed equals half time, lines stay on screen; Ripples: no ring before the note, one then two rings, they grow and fade, gone after 6.7 s, a note keeps its place, half speed halves the spread, all on screen; the water brightens with "size". Store default test updated. `npm test` 43 of 43.

Measured (headless Chrome, 390 × 844 at 3×, sound on, `docs/archive/2026-12-20-v1-visual/check.py`, output beside it). Script time for each frame = all `requestAnimationFrame` callbacks of a display frame in which the canvas was drawn; 10 s each.
| Scene, state | Frames a second | Script ms a frame: mean / p95 / max |
|---|---|---|
| Tide, Listen | 29.8 | 0.48 / 2.0 / 4.1 |
| Tide, See | 30.0 | 0.37 / 0.5 / 2.8 |
| Ripples, Listen (notes tapped) | 29.9 | 0.42 / 0.6 / 3.4 |
| Ripples, See | 30.0 | 0.39 / 0.5 / 3.7 |
| Tide, Breathe and See (guide on) | 30.0 | 0.54 / 0.8 / 4.9 |
This is a desktop CPU in headless Chrome. A phone is slower; the numbers say only that the frame's script work is small next to the 33 ms of a frame.

Checked
- `npm test`: 43 of 43. `tools/look.py`: no script error, peaks 0.44 to 0.50 over two runs (max 0.5, under 0.9).
- `check.py`: canvas 585 × 1266; the CSS bokeh gone; eye on hides the controls (header opacity 0) and vibrates 12; a tap brings them back with no vibration; 5.6 s later hidden again; a tap on the title hides them; eye off vibrates 8. Sheet: scene and motion chips, "+ See" enabled; Ripples, Low, auto-hide off and on vibrate 10, 10, 8, 12 and are stored. Ripples made to fail (`ellipse` throws): the canvas still drew 59 frames in 2 s, the sound kept playing, no page error. "+ See" after a reload: play gives Breathe and See with the controls hidden and the guide shown. No blur, filter or shadow set on any canvas. No script error.
- Screenshots looked at once: Listen with Tide, See with Tide and with Ripples, Listen with Ripples, Breathe and See, the sheet.

Not verified
- How any scene looks or moves on a phone, whether the motion is slow enough, whether Ripples with a sparse mood shows too few rings. No agent judges a scene.
- Frame rate and heat on a real phone over a long session.
- The low motion setting and reduced motion were checked by test (half speed, no drift), not on screen.

Decided
- The canvas draws only while the sound plays (SPEC §7); paused, the last frame stays, so the bokeh no longer drifts with the sound off (the CSS layer drifted always). Less work for the phone.
- Outside Breathe the scene follows "size" at 40 % depth: the row says "In Breathe the scene follows size"; the music breathes in every state, so the scene does too, gently.
- Auto-hide means: after a tap brings the controls back in See, they hide again after 5 s. Turning See on hides them at once (SPEC §7: "the controls fade out").
- In See a tap on an empty spot hides the controls again, so auto-hide off is not a trap.
- In Breathe, See keeps the guide (ring, word, count): it is not a control.
- A mood whose scene is not built shows Tide, not the bokeh alone.
- The sheet is now 831 px of content in a 776 px sheet on 390 × 844: it scrolls (it could already, `overflow-y:auto`). Shrinking every row to fit was rejected: V2 and V3 add four scene chips anyway.

Rejected
- Reading the page's colours from CSS each frame (`getComputedStyle`): a style recalculation every frame; the canvas cross-fades its own copy of the same three colours.
- `ctx.currentTime` alone as the frame time: on Android with a playback latency it moves in steps and runs ahead of what is heard.
- `Math.random()` for where a ripple lands: CLAUDE.md forbids it in a scene; a hash of the note gives the same spread and the same frame twice.
- A timer of its own for the canvas: `requestAnimationFrame` with a 30 fps gate stops by itself when the page is hidden.

Archive: `docs/archive/2026-12-20-v10-before-v1/` (version 0.10 files and screenshot), `docs/archive/2026-12-20-v1-visual/` (check script, its output, screenshots).

## 0.10 — 2026-12-20 — S2 Palettes
Chat: bundle 3 "settings and colour", main chat Claude Sonnet 5.5 (thin); row S2 by one fresh Claude Opus 5.5 agent.

Done (SPEC §6, Colour setting of SPEC §5)
- `engine/theme.js`, pure: six palettes of three colours each, Lagoon, Deep sea, Forest, Dusk, Sand, Night; `colours(setting, mood)` gives the three colours for "follow mood" (the mood's own three) or one palette, for any mood. Lagoon is the house look (Calm's three). Night is near black (relative luminance under 0.02). The scenes of row V1 read the same function.
- Sleep uses Night by default: its mood entry in `engine/moods.js` now names `palette: 'night'` in place of its own blue three, so "follow mood" gives Night for Sleep. A chosen palette applies to every mood, Sleep too.
- One number per palette, `dim` (0 to 0.88): a dark layer over the fixed blue base under the gradients, also on the sheet's base. Without it the near-black Night colours would sit over the blue base and read as dark blue (seen in the CSS before building; not tried on screen). 0 for the mood colours, so the moods look as before.
- `engine/store.js`: key `colour`, choices `mood` and the six ids, default `mood`. `test/theme.test.mjs` (6): the six names in order, three hex colours each; Night darker than every other colour by 3×; the setting's choices are follow mood and every palette; follow mood gives each mood's own three and Night for Sleep; one palette gives the same three for every mood; unknown values fall back, the result is a copy. Store default test updated. `npm test` 34 of 34.
- Settings sheet: a Colour row (Mood, Lagoon, Deep sea, Forest / Dusk, Sand, Night) in a four-column grid, each chip with a bar of its three colours; the Mood chip's bar shows the current mood's own three. Chips have the press motion, the sweep on select and the 10 ms tap. Saved at once; the page's colours cross-fade (2.5 s, built).
- At load the saved colours apply without a cross-fade (`body.boot` turns the transition off for the first render): before, a saved Night faded in from the blue default over 2.5 s.

Checked
- `npm test`: 34 of 34. `tools/look.py`: no script error, peaks 0.46 to 0.498.
- `docs/archive/2026-12-20-s2-palettes/check.py` (headless Chrome, `navigator.vibrate` logged; output beside it): follow mood gives each mood's own three with dim 0, Sleep the Night three with dim 0.88; each palette sets its three and dim, vibrates 10, and is stored; Night stays for Happy; after a reload the colours are Night at once and the Night chip is selected. Sheet 691 px high on 390 × 844, no scroll. No script error.
- Screenshots looked at once: the sheet, Dusk, Sand, Night, Sleep with follow mood.

Not verified
- How the palettes look on a phone screen; whether white text reads well enough on Sand and Dusk in daylight. No agent judges colour.

Decided
- The six palettes' colours: the SPEC names them only. Chosen by the agent: Deep sea dark blues, Forest greens, Dusk violet to mauve to coral, Sand ochre to sage, Night near black; each darkened a little at the base so white text keeps its contrast.
- Sleep's old blue three are dropped, not kept beside Night: two colour sets for one mood would be dead data. They are in `docs/archive/2026-12-20-v09-before-s2/engine/moods.js`.
- The `theme-color` meta (the phone's status bar) stays fixed: the row names the page colours only.

Rejected
- Swatches as plain dots of one colour: a palette is three colours, so the chip shows all three.
- Darkening the base for every palette by a formula on the colours' luminance: one stored number per palette is shorter and is checked by test.
- A seven-chip single row: at 390 px each chip would be 45 px, too narrow for "Deep sea".

Archive: `docs/archive/2026-12-20-v09-before-s2/` (version 0.9 files and screenshot), `docs/archive/2026-12-20-s2-palettes/` (check script, its output, screenshots).

## 0.9 — 2026-12-20 — S1 Store, settings sheet, start routine
Chat: bundle 3 "settings and colour", main chat Claude Sonnet 5.5 (thin); row S1 by one fresh Claude Opus 5.5 agent.

Done (SPEC §5, Haptics setting of SPEC §8)
- `engine/store.js`, pure apart from the storage it is given: one `localStorage` key `esc`, read and written inside try/catch; `clean()` keeps only known keys with allowed values, anything else falls back to its default. Defaults: start Sound, pattern Settle, length 3 min, vibration on, words on, haptics Full, End off. No account; nothing leaves the phone. `test/store.test.mjs` (6): defaults, choices, clean, round trip under one key, broken storage, bad JSON. `npm test` 28 of 28.
- Settings sheet, opened from the "esc" wordmark (now a button with press motion; open 12 ms, close 8 ms). It slides up from the bottom (320 ms, transform) over a scrim that fades in; closes by "done", the scrim, Escape or the wordmark. Glass and relief: the raised gradient over a darker mix of the mood's own three colours, so the page does not show through without a backdrop blur. Reduced motion: fades only. Every chip has the press motion, the sweep on select, and its vibration (tap 10, toggle on 12 / off 8). 554 px high on a 390 × 844 screen, no scroll.
- Rows: Play starts (Sound · + Breathe · + See), Breath: pattern (five, Box and 4-7-8 optional), Breath: length (1, 3, 5, 10 min, open), Breath: guide (Vibration, Words), Haptics (Off, Light, Full), Stop after (Off, 10, 20, 30, 60 min), and the line "esc guides a pace. It is not a medical device."
- Start routine: the play button applies it; "+ Breathe" starts the sound and a Breathe session. Entering Breathe by the switch is unchanged.
- Default pattern and length: they set the Breathe card at load, and at once when chosen, unless a Breathe session is running (that session keeps its own).
- Words off: the ring shows only the count. Vibration off: no vibration at the phase changes. Haptics: `setLevel()` at load and on change; the tap that changes it already feels the new level (Light gives 5 ms, Off nothing).
- End: stops the sound N minutes after play was pressed, with a 20 s linear fade of the master gain to 0, then pause. Checked in `tick()` on the audio clock (no timer of its own). Chosen later than its time, the fade starts at once (the sound never cuts). Set to Off during the fade, the sound comes back. All master gain moves now go through one `master()` that drops any scheduled fade first.

Checked
- `npm test`: 28 of 28. `tools/look.py`: no script error, peaks 0.424 to 0.5.
- `docs/archive/2026-12-20-s1-settings/check.py` (headless Chrome, `navigator.vibrate` and the master fades logged, the audio clock skewed forward for End; output beside it): defaults selected; the See chip disabled; one key in `localStorage` with every row's value, read back after a reload; haptics Light taps 5 ms, Off nothing, Full 10; sheet open 12, scrim close 8, Escape closes; play with "+ Breathe" enters Breathe with Box, 1 min, no word in the ring, and no phase vibration with Vibration off; End 30 at 29:45: fade to 0 scheduled to 30:00, paused 16 s later, no vibration; End 10 chosen at 15:00: fade at once, Off 5 s later brings the sound back and it keeps playing; End 10 again: paused within 21.5 s. No script error.
- Screenshots looked at once: the sheet at defaults and set, Breathe without words, Listen.

Not verified
- How the sheet slides and how the fade sounds on a phone; the vibrations on a real phone.
- A real 10-minute wait: End was run on a skewed clock. With the skew the scheduler caught up minutes of notes at once (a test artefact, not the app).

Decided
- Colour (SPEC §5) is left to row S2 and Visuals to row V1: the backlog names those settings in those rows. Their keys join `store.js` then.
- "+ See" is shown and disabled ("with visuals") until V1 builds See; a stored "see" acts as "+ Breathe".
- Words off hides the word only; the count stays, so the ring still says where the phase is.
- End counts from the press of play, not from a Breathe session; a pause cancels it, the next play starts it again.

Rejected
- A `<dialog>` element: its own backdrop and focus rules differ between browsers; a section with a scrim does the same with the CSS already in use.
- A backdrop blur behind the sheet (CLAUDE.md: none); a darker base of the mood colours instead.
- Changing the running Breathe session when its default changes: the user would lose the place in a breath.

Archive: `docs/archive/2026-12-20-v08-before-s1/` (version 0.8 files and screenshot), `docs/archive/2026-12-20-s1-settings/` (check script, its output, screenshots).

## 0.8 — 2026-12-20 — B2 Breathe state
Chat: bundle 2 "breath", main chat Claude Sonnet 5.5 (thin); row B2 by one fresh Claude Opus 5.5 agent.

Done (SPEC §4)
- Third state of the bottom switch: Listen · Play · Breathe. The thumb slides over three equal positions (`--n` 3). The switch buttons are now `minmax(0,1fr)` columns with 4 px side padding and 13 px text, and the play button no longer shrinks (`flex:none`): with a third button the footer was wider than the screen and the play button was squeezed from 66 to 36 px.
- Stage in Breathe: the pan (tone fields and ding) fades out (320 ms, as the Slide cross-fade), the halo is hidden, `#guide` fades in. One ring (glass and relief, pan size) is scaled each frame to 0.5 + 0.5 × "size" of the clock (transform only). In its centre the word of the phase (Instrument Serif italic) and the count of its seconds: 1, 2, 3 … up to the phase length rounded up.
- `engine/breath.js`: `at()` also returns `count`; `ORDER`, the SPEC table order for the chips (`'478'` is an integer-like key, so object order put 4-7-8 first; caught in the first screenshot). Tests: count steps by one inside a phase, starts at 1 in each phase, never passes the rounded-up length; ORDER. `npm test` 22 of 22.
- Breathe card: in Breathe the "Pattern change" card slides out and a second card slides in on the same row (`#cardbox` rows 1fr 0fr / 0fr 1fr / 0fr 0fr for Listen / Breathe / Play). Row 1: five pattern chips, Box and 4-7-8 with a small "optional" line. Row 2: 1, 3, 5, 10 min, open, and a Sound chip (on or off). Chips: press motion, sweep on select, vibration 10 (pattern, length), Sound on 12 / off 8.
- The guide reads the one breath clock (`ctx.currentTime` against the clock's cycle origin); it keeps no timer. The frame loop only draws. A vibration (`buzz('phase')`, 15 ms) at each phase change after the first, while `S.vibrate` is on (on until the Breath settings of S1).
- Entering Breathe starts a session: if the sound is paused it starts (play); if it plays, the clock's cycles restart from now, so the guide begins with "in" at count 1. A pattern change restarts the cycles too (the melody already resets its motif on a pattern change) and keeps the session time.
- Sound off: the melody gain and every ambient layer fade to 0 (time constants 0.5 s and 2/3 s); the clock, the scheduler and the guide go on. Sound on fades them back. The melody keeps playing in Breathe (events in every state but Play).
- Session end: checked in `tick()` (the scheduler, every 60 ms), not in a frame. At the length the guide stops, the state returns to Listen, the sound continues. The header pill shows the time left ("2:39 left"), or the time run for open; outside Breathe it shows the phase again, and when paused the pattern's pace ("6 breaths · min", "3.8 breaths · min" for Box; until now the text was fixed at 6).
- Pause in Breathe: the state stays Breathe; the ring rests at 0.5 with the pattern's name and phases ("Box", "in 4 · hold 4 · out 4 · hold 4"). Play starts a new session.
- Mood row and ambient row stay usable in Breathe.

Checked
- `npm test`: 22 of 22. `tools/look.py`: no script error, peaks 0.429 to 0.507.
- `docs/archive/2026-12-20-b2-breathe/check.py` (headless Chrome, `navigator.vibrate` and `AudioParam.setTargetAtTime` logged; output beside it): footer fits, play button 66 px in Listen and Play. Settle: words in / out every 4 and 6 s, counts 1–4 and 1–6, ring 0.5 to 1, one 15 ms vibration at each phase change and none other. Box: in / hold / out / hold every 4 s, ring stays at 1 and at 0.5 in the holds, four vibrations. Sound off: pan and all six ambient targets 0, the word still changing; sound on: 0.85 and the two layer levels back. Length 1 min chosen 46 s into a session: it ended 13 s later, state Listen, still playing, pill "breathe out". Paused in Breathe: "Box", its phases, "3.8 breaths · min". No script error.
- Screenshots looked at once: Breathe with Settle and with Box, sound off, paused, Listen.

Not verified
- How any of it sounds or looks on a phone; whether the ring's speed reads as a breath; the vibration on a real phone (Android needs a tap on the page first; iPhone has none).
- Sigh, Small and 4-7-8 were not run in the browser; their words and counts come from the same `at()` that the tests cover.
- The frame loop runs at the display rate while Breathe plays; its cost with the sound on was not measured (row V1 measures frames).

Decided
- Default length 3 minutes (SPEC gives the choices, not the default; the S1 setting will).
- Sound off belongs to Breathe: leaving Breathe, by the switch or at the end, brings the sound back with a fade. So "the sound continues" at the end is true even after a silent session.
- The ring keeps its size motion under `prefers-reduced-motion`: it is the guide, slow, and not decoration. The card slide and pan scale follow the reduced-motion rules.
- No vibration at the session end: the SPEC table has none for it.
- `aria-live` on the word only, not on the count (one announcement each second would be noise).

Rejected
- Starting the guide where the music's cycle already is: the user would start in the middle of a phase.
- Stacking both cards in one grid cell: Listen's card row would grow to the Breathe card's height.
- A separate session timer: the end is read from the audio clock in the scheduler.

Archive: `docs/archive/2026-12-20-v07-before-b2/` (version 0.7 files and screenshot), `docs/archive/2026-12-20-b2-breathe/` (check script, its output, screenshots).

## 0.7 — 2026-12-20 — B1 Breath clock
Chat: bundle 2 "breath", main chat Claude Sonnet 5.5 (thin); row B1 by one fresh Claude Opus 5.5 agent.

Done (SPEC §3)
- `engine/breath.js`, pure: the five patterns of the SPEC table (phases, lengths, words, names; Box and 4-7-8 marked optional), `cycle`, `at(pattern, time)` → phase index, progress 0..1, kind, word, "size" 0..1. Time wraps by the cycle. "Size" rises linearly from 0 to 1 over a run of `in` phases (Sigh's two ins form one run, 0 to 2.5/3.5 to 1), stays in a hold, falls linearly from 1 to 0 over a run of `out` phases. Also `curve` (the breakpoints of "size" in one cycle), `steps` (mood steps × cycle ÷ 10, rounded to an even number) and `marks` (for each melody step: play, ding at the first step of a hold, rest in the rest of a hold).
- Melody (`gen.js`): `opts.breath` names the pattern. Loudness reads "size" in place of gen's own 40/60 curve (removed). In a hold no onset, no mutation note, no mid-cycle ding; the first step of each hold gets a ding at velocity 0.5 (the velocity of the existing mid-cycle ding). A pattern change resets the motif, as a steps or span change already did.
- `main.js`: `S.breath` (Settle, fixed until B2), the step length and the cycle length read the clock, the `BREATH = 10` constant is gone. The halo and the pill change at each `in` and `out` phase start of the clock; holds leave them as they are (B2 draws the guide).
- Ambient swell (`ambient.js`): the synthesised waves stand-in had a free-running 0.1 Hz sine on its body and foam gains. It now follows "size" with linear ramps, scheduled once a cycle by the clock, over the same range (body 0.1 to 0.9, foam 0.005 to 0.065). The `breathSec` constructor argument is gone.
- Tests: `test/breath.test.mjs` (9): the SPEC table; phase order, lengths, words and progress for each pattern, wrap; "size" in 0..1, no jump over 1 ms steps, rises in in, flat in hold, falls in out, peak 1, back to 0; Settle's "size" equals the old 40/60 curve to 1e-12; curve; steps for 8, 12 and 16 mood steps; marks; for each pattern 300 cycles with nothing in a hold except the ding at its start; and with Settle, 500 cycles of four moods equal the archived version 0.6 `gen.js` (same steps and notes, velocity to 1e-12). `npm test` runs three files, 20 of 20 pass.

Checked
- `tools/look.py`: no script error, peaks 0.436 to 0.497. Screenshot looked at once: same screen as version 0.6.
- `docs/archive/2026-12-20-b1-breath-clock/check.py` (output beside it): playing in headless Chrome, the pill reads "breathe in" at the cycle start and "breathe out" 4.0 s later, every 10 s, with recordings and with none, as in version 0.6. Offline render of the waves stand-in: its loudness rises for 4 s and falls for 6 s with Settle; with Box it rises 4 s, holds 4 s, falls 4 s, stays low 4 s.
- Found by that render and fixed before the commit: cancelling the scheduled gain values at the cycle start also removed the ramp of the cycle before (it ends exactly there), so the swell stayed up through each out phase. Only values after the start are cancelled now.

Not verified
- How any of it sounds. With Settle the melody is equal to version 0.6 by test; the waves stand-in swell changed shape (linear rise and fall in step with the melody, not a free sine), so with the stand-in Settle does not sound exactly as before. Box, 4-7-8, Sigh and Small cannot be selected until B2.
- The recorded waves have no swell, as in version 0.6: the recordings were never shaped by the breath. "The ambient swell follows size" therefore reaches only the stand-in.
- Seen in `main.js`, not tested and not changed (outside the row): on the first play the recordings may not be decoded yet, so the default layers (rain, waves) start as synthesised stand-ins, and a layer once started is never restarted from its recording.

Decided
- Linear "size", so Settle equals the old curve exactly.
- A hold's start always gets a ding (SPEC: "only a ding at its start may sound"), so a hold is marked in the music.
- The pill keeps "breathe in / breathe out" and the halo keeps its two classes: B1 changes nothing on screen.

Rejected
- An eased (sine) "size": Settle would no longer equal the old melody.
- Shaping the motif's velocities at play time: the motif already carries the curve, and the hold rule has to remove notes, which only the motif builder can do without spending the seed differently for Settle.
- Adding a swell to the recorded layers: Settle would no longer sound as before.

Archive: `docs/archive/2026-12-20-v06-before-b1/` (version 0.6 files and screenshot), `docs/archive/2026-12-20-b1-breath-clock/` (check script, its output, screenshot).

## 0.6 — 2026-12-20 — F2 Motion, light and haptics
Chat: bundle 1 "feel", main chat Claude Sonnet 5.5 (thin); row F2 by one fresh Claude Opus 5.5 agent.

Done (SPEC §8 on every control of version 0.5)
- `engine/haptic.js`: the SPEC table, one `buzz()` inside try/catch (no `navigator.vibrate`, nothing happens), levels off / light / full with full fixed until row S1. Light halves the vibration lengths and keeps the gaps of the pause pattern. Pad note = 8 + 10 × velocity ms. Tests: `test/haptic.test.mjs` (6); `npm test` runs both files.
- Wired: mood chip 10, ambient chip on 12 / off 8, next 10, Slide/Circle 10, Listen/Play 15 (10 if the tapped state is already on), play 20, pause 10-40-10, slider 5 for each 10 % crossed, pad field 16 (velocity 0.8), slide band 16 (0.75), ding 22. Engine notes: none. Sound is scheduled before the vibration call.
- Press and release: every button sinks to 0.96 in 120 ms and springs back in 260 ms with `cubic-bezier(.2,.9,.3,1.2)` (CSS `scale`, so the pad's centring transform is kept). On raised buttons the raised shadow and highlight moved to `::before`, the pressed shadow to `::after`; press cross-fades them (highlight dims to 25 %), so no box-shadow is animated. A selected chip rests with the pressed layer on. A `.down` class set on pointerdown, not `:active`, so touch and a pad's `preventDefault` behave the same.
- Chip that becomes selected (mood, or an ambient layer turned on): one sweep of light, 400 ms.
- Listen/Play: one thumb slides between the positions, 280 ms. The buttons are now equal width, so the thumb moves by transform only and never changes size. Ready for a third state (`--n`).
- Slider: thumb 1.15 while held; a glow layer over the fill fades in.
- Play button: triangle and bars cross-morph by transform and opacity, 220 ms; one ring of light expands at each press (320 ms).
- Mood change: the title slides up 14 px and fades in, 300 ms.
- Circle and Slide cross-fade (opacity and scale, 320 ms); the Slide/Circle pill fades in and out with Play.
- Pad note: one ring of light leaves the field, the ding or the band (320 ms), for every note on the pad as the flash already was.
- Bokeh: seven radial-gradient discs in a fixed CSS layer behind `main`, drifting by transform over 43 to 73 s. At each pad note one disc (by note index) brightens for 320 ms.
- `prefers-reduced-motion`: no press scale, no spring, no sweep, no ring growth, no thumb slide, no bokeh drift, no layout scale; the fades stay.
- Markup: ding label in a `span`; slider in `#slider`; `#go` holds `.tri`, `.bars`, `.ring`; `#mode` holds `.thumb`; `#bokeh` before `main`.

Checked
- `npm test`: 11 of 11 pass. `tools/look.py`: no script error, peaks 0.449 to 0.494.
- `docs/archive/2026-12-20-f2-feel/check.py` (headless Chrome, `navigator.vibrate` stubbed): every control logged its SPEC pattern once (above); 3 s of engine notes logged nothing; slider 30 to 75 % logged four steps; the switch thumb moved one button width; no script error. Screenshots looked at once: Listen playing, Play + Slide, Play + Circle, slider held.

Not verified
- Any vibration on a real phone. Chrome on Android needs a prior tap on the page (sticky user activation) before `vibrate` works, so a pad touch before any other tap may not vibrate; after the play button it does. iPhone Safari has no `navigator.vibrate`: no haptics there.
- The motion, the spring and the bokeh themselves: only end states and logged events were checked. How they feel, and whether the frame rate holds with sound on a phone, is for Pedro.

Decided
- 320 ms (the SPEC limit) for the pad ring and the bokeh brightening, though "leaves it" and "for a moment" could read longer.
- Slide bands get the ring and the haptic but no press scale: they are slid across, not pressed.
- Tapping the state that is already on gives the tap pattern (10), not the switch pattern.

Rejected
- `:active` for the press: unreliable on touch where the pad calls `preventDefault`.
- A true path morph of the play icon (clip-path or SVG path): not transform or opacity.
- Animating the selected chip's colour and border: not transform or opacity; they switch, the shadow layers cross-fade.
- Bokeh that brightens as a whole layer: with engine notes it would pulse every second.

Archive: `docs/archive/2026-12-20-v05-before-f2/` (version 0.5 files and screenshot), `docs/archive/2026-12-20-f2-feel/` (check script, four screenshots).

## 0.5 — 2026-12-20 — F1 Play layout
Chat: bundle 1 "feel", main chat Claude Sonnet 5.5 (thin); row F1 by one fresh Claude Opus 5.5 agent.

Done (SPEC §8 "Play layout")
- In Play the "Pattern change" card slides out (24 px to the left and fades, 200 ms) and its row folds to nothing (320 ms). The stage takes the space; the pan grows with it to its limit, the stage width (screen less the 22 px side padding). On return to Listen the row opens and the card slides back (fade starts after 120 ms, so the whole change is 320 ms).
- The fold is the one size change (`grid-template-rows` 1fr to 0fr, and the flex gap taken back by a negative margin). The card itself moves by transform and opacity only. It fades faster than the row closes, so it is gone before it can lie over the mood chips. In Play it is also `visibility:hidden`, so it cannot be tabbed to.
- `prefers-reduced-motion`: no slide and no animated fold; the card only fades.
- Before, Play left the card on screen at 45 % opacity and not touchable.
- Markup: the card is wrapped in `#cardbox > .fold`. `main` has a `--gap` variable for the same gap as before.

Measured, headless Chrome, 390 × 844, playing, Calm (`docs/archive/2026-12-20-f1-play-layout/measure.py`)
| | Listen | Play before | Play after |
|---|---|---|---|
| Tone field diameter | 61.5 px | 61.5 px | 65.4 px |
| Ding diameter | 97.1 px | 97.1 px | 103.2 px |
| Pan diameter | 325.6 px | 325.6 px | 346 px |
| Stage (w × h) | 346 × 325.6 | 346 × 325.6 | 346 × 425.9 |
- At 390 × 844 the pan stops at the width limit, so the field grows 6 %. The stage is 80 px taller than the pan; that space stays empty above and below it. On a taller or wider screen the gain is different.
- Back in Listen every value returns to the Listen column.

Checked
- `npm test`: 5 of 5 pass. `tools/look.py`: no script error, peaks 0.435 to 0.507.
- Screenshots looked at once each: Listen unchanged, Play with the larger pan.

Not verified
- The motion itself: only end states were measured and looked at. How the slide and fold feel on a phone is for Pedro.
- Whether the frame rate holds on a phone during the 320 ms fold (it changes layout each frame, the one exception the spec allows).

Rejected
- `overflow:hidden` on the fold to clip the card while it closes: it cuts the card's raised shadow. The faster fade does the same job.
- Growing the pan past the stage width to use the 80 px left over: the spec sets the width as the limit.

Archive: `docs/archive/2026-12-20-v04-before-feel/` (version 0.4 files and its screenshot), `docs/archive/2026-12-20-f1-play-layout/` (Play screenshot, measuring script).

## Deploy — 2026-12-20, 16:26 — GitHub Pages
Chat: Learning Project, model Fable 5.2, no agents. No row: Pedro's direct instruction ("deploy the app to github pages").

- `.github/workflows/pages.yml`: on each push to `main`, run `npm test`, then publish `index.html`, `style.css`, `engine/`, `fonts/` and `audio/`. Method copied from rdr's workflow; esc has no build step, so the files go as they are.
- Address: https://apcanario.github.io/esc/
- The repo already had Pages on. Its source setting could not be read from the chat. The workflow needs the source "GitHub Actions".
- The first run of the workflow passed (commit `9d0eb0a`, "completed, success"). Not verified from the chat: that the page opens and plays. The workspace cannot open github.io.
- Row A1 no longer builds the Pages deploy; it builds the APK.
- `CLAUDE.md`: a push to `main` deploys.

## Correction — 2026-12-20, 16:22 (no app change)
Chat: Learning Project, model Fable 5.2, no agents.

- The AI had written that esc is "made for Pedro first, published free for anyone". Pedro: "No, every app is 'made by one user, for everybody to use'". It is his rule for every app of his, not only esc.
- Same minute: "Everything I'm making is supposed to be released for free." Free is his rule for everything he makes, not a choice made for esc.
- Corrected in `CLAUDE.md` and `docs/SPEC.md` §1. Consequence for the rows: defaults, words and checks are made for any person and any phone, not for his.

## The why — 2026-12-20 (no app change)
Chat: Learning Project, model Fable 5.2, no agents.

- Pedro gave the why in his own words, 16:21. Saved as written in `portfolio/why.md`.
- Consequence for the product: esc is for him first and published free for anyone. No price, no ads, no purchases, no account, no data leaving the phone. `CLAUDE.md` said "One user, one phone"; corrected. `docs/SPEC.md` §1, `README.md`, row A2 (free listing) and row P1 (`why` source) updated.
- Still pending from him: the use line. It needs real use first.

## Spec change — 2026-12-20 — feel (no app change)
Chat: Learning Project, model Fable 5.2, no agents.

Pedro, 20 Dec 2026, 16:18
- "The app needs sophisticated interaction animations when every button or slide is clicked. Slides and smooth motion, maybe even light and shadows effects, bokeh. Haptics!! Haptics!!!"
- "When i click on play and I'm in the handpan mode, the slider for the pattern speed should disappear and the handpan enlarge to take advantage of the available space and improve touch targets."

Written
- `docs/SPEC.md` §8 "Feel": a haptics table, the motion of each control, light and bokeh, limits, and the Play layout. It is a standing rule for every later row.
- `docs/BACKLOG.md`: new Bundle 1 "feel" (F1 Play layout, F2 motion, light and haptics on what exists). The other bundles moved down by one; there are seven now, twelve rows.
- `CLAUDE.md`: one rule, a control with no haptic and no press motion is not finished.

Read as: "handpan mode" = the Play state of the Listen / Play switch.

Limits set, and why
- Transform and opacity only, no blur, nothing over 320 ms: animation competes with the audio on a phone, and crackles were rdr's fault.
- The engine's own notes give no vibration: a phone that buzzes for minutes by itself is the opposite of calm. Only the user's touch and the breath guide vibrate.
- Bokeh is a CSS layer first and moves into the canvas with the visual engine, so it is not built twice.

Not known
- How strong `navigator.vibrate` feels on his phone, and whether it works inside the artifact page. Row A1 checks it in the APK.

## Hand-over — 2026-12-20 — process, spec and v1 backlog (no app change)
Chat: Learning Project, model Fable 5.2, no agents.

Pedro, 20 Dec 2026
- "I like the plan." The plan of the same day is accepted, with its three decisions: Breathe is a third state of the bottom switch; no video clips for now; the breath pattern changes the music.
- The build leaves Fable: a thin Sonnet 5.5 chat with Opus 5.5 agents, from a backlog.
- The plan, the process and "everything here" must be recorded in the changelog, the README and the case-study prep, and in the second brain.
- The Play Store artifacts are made at the end of the v1 implementation.

Written
- `CLAUDE.md`: the rules, modelled on rdr's and adapted (one breath clock, CC0 only, no health claim outside the spec).
- `docs/SPEC.md`: what exists at 0.4 and how v1 must work: breath patterns with their seconds and words, Breathe, settings, palettes, the six scenes, limits.
- `docs/RUN.md`: how a chat works a bundle. One starter prompt for every bundle; it also resumes a stopped chat.
- `docs/BACKLOG.md`: the v1 MVP in six bundles, ten rows: breath (B1, B2), settings and colour (S1, S2), visual engine (V1), scenes (V2, V3), ship (A1 Pages and APK, A2 Play Store kit), case study (P1).
- `docs/HISTORY.md` and `portfolio/notes.md`: the story and the dated notes of 20 Dec 2026.
- `tools/look.py`: the one check besides `npm test`.
- `README.md`: purpose, state, why and how.

Rejected
- Proposals by chats: esc follows rdr here. Pedro adds rows.
- A script that prints the next prompt (as in the Learning repo): one fixed starter prompt does the same with no code.
- The case files (`case.toml`, `case.md`) now: `why` and the use line must be Pedro's own words, so they are row P1.

## 0.4 — 2026-12-20 — Freesound files, voice tuned to a real note
Chat: Learning Project, model Fable 5.2.

- Pedro allowed cdn.freesound.org. Freesound preview files download. Its site answered 403 after about ten page requests; one retry after 75 s worked. Kept the request count low.
- Leaves: a real CC0 recording replaces the synthesised layer.
- Waves: a CC0 ocean recording replaces the river-wave file of 0.3, so "Waves" is a beach now.
- Handpan: one CC0 single note found (C#3, a Shaktipan). No CC0 set of notes found. The note was measured: partials at 1, 2, 3, 4 and 6 times the fundamental, the 3rd and 4th strong, plus a low body tone at 0.55 times. The synthesised voice now has a stronger 3rd partial, a new 4th partial and a short body tone on the ding. This is tuning against one recording, by measurement, not by ear.
- Checked: `npm test` 5 of 5; render of each mood with all layers on, no clipping.

## Plan — 2026-12-20 — breath, visuals, themes (nothing built)
Chat: Learning Project, model Fable 5.2.

Pedro, 20 Dec 2026
- Purpose of esc: an instant anxiety relief source, not only the handpan. The handpan over the backing track for stimming, fidgeting and occupying the brain; breath work to calm anxiety; visualizers to rest the eyes on something soothing; all with the sound.
- Ideas: breathing exercises for anxiety and panic, with or without the songs; colour scheme customisable to the mood; a visualizer mode where the UI disappears and generative animations take over, with methods suited to each mood (line, hand drawing, colour, abstract, maybe video clips of beach or forest); breath work could use part or all of the visualizer engine.
- He asked for the plan before any implementation.

Plan delivered: `docs/archive/2026-12-20-plan-breath-visual/index.html`. Core: one breath clock drives melody, ambient swell, visuals and guide. Build order: breath clock and Breathe state; settings, palettes, start routine; visual engine with two scenes; four more scenes; APK. No video clips for now. Waiting for his veto or go.

## 0.3 — 2026-12-20 — first recordings
Chat: Learning Project, model Fable 5.2 (one chat, no agents).

- Pedro allowed freesound.org and opengameart.org for the workspace. OpenGameArt files download. Freesound pages load, but its audio host (cdn.freesound.org) is not allowed and its downloads need a login, so nothing came from Freesound.
- Four CC0 recordings added: rain, birds, river, waves. Sources and authors: `audio/README.md`.
- Leaves and brown noise stay synthesised. A CC0 wind recording was fetched and rejected: too gusty (loudest second 6 times the median).
- No CC0 handpan notes found on OpenGameArt. The handpan stays synthesised.
- Label spacing fixed: "melody" and "ambient, any mix" no longer touch the buttons (Pedro: "glued together").
- Checked: files load and decode in headless Chrome; render with all layers on does not clip. Not checked by ear.

## 0.2 — 2026-12-20 — moods as scales, cumulative ambient
Chat: Learning Project, model Fable 5.2 (one chat, no agents).

Decided by Pedro
- The mixed look "looks great". It stays.
- Ambient sounds are cumulative: any mix (leaves and a river, birds and a beach, birds and brown noise). This replaces "mood buttons only" for the ambient side.
- Moods belong to the melody and tie into scales: happy, relaxing, calm, energizing and so on.
- The Eastern scales must be researched and verified.

Built
- Six melody moods, one scale each: Calm (D Kurd), Relax (D Celtic), Happy (D SaBye), Energy (D Hijaz), Mystic (D Akebono), Sleep (F Low Pygmy). Sources and gaps: `docs/scales.md`.
- Six ambient layers as toggles, any mix: rain, leaves, birds, river, waves, brown. Each layer gets quieter as more play.
- E Amara removed; D Celtic is the same scale type, verified as written.

Checked
- `npm test`: 5 of 5 pass. Offline render of each mood with all six layers on: peak 0.40 to 0.48, no clipping.

Not done
- Recordings: still none. The workspace cannot reach the sound archives and no tool can change that from the chat.
- D Akebono is not fully verified (see `docs/scales.md`).

## 0.1 — 2026-12-20 — first engine
Chat: Learning Project, model Fable 5.2 (one chat, no agents).

Decided by Pedro
- Name esc, from "escape". New app, same lean rule as rdr.
- Long listening with the screen on. No background audio service.
- Handpan synthesised first, samples later. Ambient layers from CC0 recordings.
- Mood buttons only. Slow-breath pacing only (no 432 Hz switch, no binaural beats).
- Two pad layouts with one toggle. The engine changes the pattern; one rate slider.
- Look: Calm-app feel. From four proposals he asked for a mix: the glass and colours of A (lagoon glass) with the depth and shadows of B (soft relief).

Built
- Handpan voice by modal synthesis, D Kurd and E Amara, reverb, limiter.
- Generative melody with phrase clock, breath pacing, five moods.
- Ambient layers rain, forest, waves, brown noise: file loader with crossfade loop, synthesised stand-ins.
- Pad: tap circle and slide bands. In Listen the pad plays over the melody; in Play the melody stops.
- Screen in the mixed look.

Checked
- `npm test`: 5 of 5 pass.
- Offline render, 40 s for each mood, fastest change rate: peak 0.39 to 0.55, no clipping.
- Headless Chrome at 390 x 844: no script errors.

Not done, and why
- No recordings and no handpan samples in the repo: the build workspace cannot reach the sound archives. Stand-ins play.
- rdr code not reused: a struck modal voice and a one-scale melody share no sound path with rdr's rings and chords. The lessons were kept (limiter, short envelopes, no backdrop blur).
- C# Pygmy scale left out: its note layout was not verified.
- Not tested on a real phone. No APK.

Rejected
- A neural model for the melodies: rules are reliable and lean.
- Backdrop blur for the glass: the background is a smooth gradient, so blur costs frames and shows nothing.

Archive: `docs/archive/2026-12-20-look-proposals/` (A to D, and the mix).
