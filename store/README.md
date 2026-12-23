# esc on Google Play

Everything the Play Console asks for in the store listing, ready to paste or upload. Method of `apcanario/rdr`'s `store/`. The icon and the feature graphic are written by `python3 tools/make_icon.py`; the screenshots by `python3 tools/make_store.py` after `npm run build`, from the built app in `dist/`. Rerun them when the look changes.

esc is free: no price, no ads, no in-app purchases, no account, no data leaving the phone.

## Graphics

| Play Console field | File | Spec |
|---|---|---|
| App icon | `../fastlane/metadata/android/en-US/images/icon.png` | 512 x 512 PNG, no alpha; Play rounds the corners |
| Feature graphic | `../fastlane/metadata/android/en-US/images/featureGraphic.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `../fastlane/metadata/android/en-US/images/phoneScreenshots/01-listen.png` to `05-settings.png` | 5 of 1080 x 1920 (9:16) |
| Tablet screenshots | none | |

The screenshots (0.22): 01 Listen (Calm on Lagoon, the pan), 02 Play (Relax on Reef, the pan grown), 03 Breathe ("What do you need?" and the four cards, Happy on Sunset), 04 See (Energy, Wind, the controls hidden), 05 the settings sheet (sounds, pace of change, the colour swatches, scene; Mystic on Aurora). The scene shows only in See (SPEC §11.4), so 01 to 03 have the still gradient behind the glass.

The launcher icon in the APK is the same art: adaptive background (the lagoon gradient) and foreground (the pan), monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

The text is in `../fastlane/metadata/android/en-US/`, one file each: `title.txt` (30 characters), `short_description.txt` (80), `full_description.txt` (4,000). `python3 scripts/release/release.py listing` checks the lengths and the picture sizes.

**Category:** Music & Audio. **Tags:** relaxation, ambient, breathing.

**Pricing:** Free. **Contains ads:** No. **In-app purchases:** No.

## Privacy

The privacy text is `privacy.md`. Play needs it at a public address, and that is the page that the site serves: https://apcanario.github.io/esc/privacy.html (`privacy.html`, made from this text).

**Data safety form:** no data collected, no data shared. The app stores its settings on the device only (`localStorage`, one key) and sends nothing.

## Before a release

- A signed release build (AAB). The upload key exists since 20 December 2026; the secrets that `release.yml` reads wait for Pedro (backlog row 13). The APK on GitHub is debug-signed (`android/app/debug.keystore`, public) and must not go to the store.
- Content rating questionnaire and target audience.
- The manifest lists `INTERNET` (Capacitor's default) and `VIBRATE`. The app makes no network request; `privacy.md` says so.
