# esc on Google Play

Everything the Play Console asks for in the store listing, ready to paste or upload. Method of `apcanario/rdr`'s `store/`. The icon and the feature graphic are written by `python3 tools/make_icon.py`; the screenshots by `python3 tools/make_store.py` after `npm run build`, from the built app in `dist/`. Rerun them when the look changes.

esc is free: no price, no ads, no in-app purchases, no account, no data leaving the phone.

## Graphics

| Play Console field | File | Spec |
|---|---|---|
| App icon | `icon-512.png` | 512 x 512 PNG, no alpha; Play rounds the corners |
| Feature graphic | `feature-graphic-1024x500.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `phone/01-listen.png` to `phone/05-settings.png` | 5 of 1080 x 1920 (9:16) |
| Tablet screenshots | none | |

The screenshots (0.22): 01 Listen (Calm on Lagoon, the pan), 02 Play (Relax on Reef, the pan grown), 03 Breathe ("What do you need?" and the four cards, Happy on Sunset), 04 See (Energy, Wind, the controls hidden), 05 the settings sheet (sounds, pace of change, the colour swatches, scene; Mystic on Aurora). The scene shows only in See (SPEC §11.4), so 01 to 03 have the still gradient behind the glass.

The launcher icon in the APK is the same art: adaptive background (the lagoon gradient) and foreground (the pan), monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

**App name** (30 max): `esc`

**Short description** (80 max, 69 used):

```
Handpan, slow breathing and calm visuals, one tap away. Free, no ads.
```

**Full description** (4,000 max, 1,827 used):

```
esc, from "escape". One tap starts a slow handpan melody over soft ambient sound. Everything else is optional.

THE HANDPAN
A handpan voice plays a slow melody that repeats, changes a little, and now and then becomes a new one. Six moods, one scale each: Calm, Relax, Happy, Energy, Mystic, Sleep. Each note sends a thin ring of light out of the pan.

AMBIENT, ANY MIX
Rain, leaves, birds, river, waves and brown noise. Turn on any of them, in any mix, in the settings.

A PAD FOR YOUR HANDS
Tap the pan's tone fields, or slide along bands. In Listen the melody plays and you play on top. In Play the melody stops and the pan grows.

BREATHE
One question: what do you need? Four cards, and one tap starts one. Panic: small, slow breaths through the nose, no deep breath. Calm down: two breaths in, one long breath out. Unwind: in for 4, out for 6. Each runs 5 minutes. Sleep: a long, slow out for 10 minutes; the colours turn near black and the sound fades out at the end. A ring grows and shrinks with the pace, with the word in its centre and the time left. At the end, one button starts it again. A short vibration at each change, if you want it. The music follows the same pace.

SEE
The eye button hides the controls and starts a slow scene, one for each mood: wave lines, rings on still water, a sun over glinting water, wind, lines of ink that draw themselves, stars and aurora. Every mark fades in and out. Nothing flickers. A tap brings the controls back.

YOURS TO SET
Nine colour palettes, or colours that follow the mood. How often the melody changes, the scene, what play starts, the pad, haptics, lower motion, and a stop after 10 to 60 minutes with a slow fade.

FREE
No price, no ads, no purchases, no account. Your settings stay on your phone. No data leaves it.

esc guides a pace. It is not a medical device.
```

**Category:** Music & Audio. **Tags:** relaxation, ambient, breathing.

**Pricing:** Free. **Contains ads:** No. **In-app purchases:** No.

## Privacy

The privacy text is `privacy.md`. Play needs it at a public address; the repo is public, so this file's page on GitHub serves: https://github.com/apcanario/esc/blob/main/store/privacy.md

**Data safety form:** no data collected, no data shared. The app stores its settings on the device only (`localStorage`, one key) and sends nothing.

## Before a release

- A private signing key and a release build (AAB). The APK on GitHub is debug-signed (`android/app/debug.keystore`, public) and must not go to the store.
- Content rating questionnaire and target audience.
- The manifest lists `INTERNET` (Capacitor's default) and `VIBRATE`. The app makes no network request; `privacy.md` says so.
