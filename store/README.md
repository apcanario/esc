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

The screenshots: 01 Listen (Calm, Tide), 02 Play (Relax, the pan grown, Ripples), 03 Breathe (Happy, the ring with its word and count), 04 See (Energy, Dunes, the controls hidden), 05 the settings sheet scrolled to its foot (the line "esc guides a pace. It is not a medical device.").

The launcher icon in the APK is the same art: adaptive background (the lagoon gradient) and foreground (the pan), monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

**App name** (30 max): `esc`

**Short description** (80 max, 69 used):

```
Handpan, slow breathing and calm visuals, one tap away. Free, no ads.
```

**Full description** (4,000 max):

```
esc, from "escape". One tap starts a slow handpan melody over soft ambient sound. Everything else is optional.

THE HANDPAN
A handpan voice plays a slow melody that repeats, changes a little, and now and then becomes a new one. Six moods, one scale each: Calm, Relax, Happy, Energy, Mystic, Sleep. One slider sets how often the pattern changes.

AMBIENT, ANY MIX
Rain, leaves, birds, river, waves and brown noise. Turn on any of them, in any mix.

A PAD FOR YOUR HANDS
Tap the pan's tone fields, or slide along bands. In Listen the melody plays and you play on top. In Play the melody stops and the pan grows.

BREATHE
One ring grows and shrinks with your breath, with the word and a count in its centre. Five patterns: Settle (in 4, out 6), Sigh, Small (small breaths, no holds), Box and 4-7-8 (both optional). Sessions of 1, 3, 5 or 10 minutes, or open. A short vibration at each change, if you want it. The music follows the same pace.

SEE
A slow scene moves behind the controls, one for each mood: waves, ripples, a soft sun, wind over dunes, a line of ink, dark drifting colour. The eye button hides the controls so you can just watch. Nothing flickers.

YOURS TO SET
What play starts, your breath pattern and length, six colour palettes (Night is near black), lower motion, haptics, and a stop after 10 to 60 minutes with a slow fade.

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
