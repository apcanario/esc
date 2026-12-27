# Installing esc on Android

## Download

A push to `main` that changes more than docs, records, the store listing or the checks' own files builds a fresh APK. Get it from the release `latest`:

https://github.com/apcanario/esc/releases/tag/latest

Download `esc-debug.apk` on the phone.

## Install

1. Open the downloaded file (from the browser's downloads or the Files app).
2. The first time, Android asks to allow installs from that app. Allow it once.
3. Tap Install.
4. Play Protect may say the app is unsafe or unrecognised, because it is a debug build signed with a debug key and not from the Play Store. Tap More details, then Install anyway.

## Update

Download the new `esc-debug.apk` and install it over the old one. Every build is signed with the same key (`android/app/debug.keystore`, committed) and carries a higher version number (the APK workflow's run number), so Android takes it as an update. Settings keep their values: they live in the app's own storage on the phone.

The key is a debug key with the standard public passwords (alias `androiddebugkey`, passwords `android`). It is not a secret and is good only for this debug build. It must never sign a Play Store release, which needs its own private key kept out of the repo.

## On the web

The site (https://apcanario.github.io/esc/) runs in the browser with the browser's bars. Chrome can add it to the Home screen; it then opens from its own icon.

The name under the icon is "ks esc" (KS is Kuro Suite), from the APK and from the web. An icon that you added from the browser before can keep the old name until you add it again. Inside the app the name is esc.

## What to expect

- No network needed: the app, its fonts and its recordings are inside the APK.
- Full screen: no status bar or navigation bar. Swipe in from the edge to see them for a moment.
- Phones are upright only. Tablets (600 dp or more on the short side) turn freely; the controls stay in one centred column.
- The screen stays on while esc plays. Paused, it may sleep as usual.
- No background audio: the sound stops when you leave the app or lock the phone (SPEC §9).
- Vibration: the app asks Android for the vibration permission, which needs no prompt. The strength is the phone's own short buzz; the app sets only the lengths (SPEC §8).
- The launcher icon is esc's own: the word "esc" and one circle on a dark ground, with a monochrome layer for themed icons.

## How it is built

`npm run build` copies `index.html`, `tokens.css`, `style.css`, `front/parts.css`, `lib/`, `engine/`, `fonts/` and `audio/` into `dist/` (`tools/build.mjs`); GitHub Pages serves `dist/`, and `npm run build:android` (`cap sync android`) wraps it into `android/`. The workflow `.github/workflows/apk.yml` builds `assembleDebug` with Java 21 and Android SDK 36, checks that the APK holds the vibration permission, and puts the APK on the release `latest`. The method is the one of `apcanario/rdr`.
