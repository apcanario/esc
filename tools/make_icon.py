#!/usr/bin/env python3
"""Draws the esc icon and writes the Android launcher icons, the Play Store icon and the feature graphic.

Method of apcanario/rdr's tools/make_icon.py. The art is the app's own pan seen from above, as on the Listen screen:
a raised glass disc with the ding in the centre and eight sunk tone fields around it, one field lit by a note, and the
breath halo just outside. Behind it the lagoon gradient of style.css (base #0b3558 to #0f5a4c, Lagoon's three colours
as soft light in the page's four fields). Every position is fixed; nothing is random.

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground
  .../ic_launcher_background.png                                                     108 dp adaptive background
  .../ic_launcher_monochrome.png                                                     themed-icon mask (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml
  fastlane/metadata/android/en-US/images/icon.png            Play Store icon, full bleed, no alpha
  fastlane/metadata/android/en-US/images/featureGraphic.png  Play Store feature graphic
Run from the repo root: python3 tools/make_icon.py   (needs Pillow and numpy)
"""
import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFont

BASE = [(11, 53, 88), (13, 72, 82), (15, 90, 76)]          # style.css: linear-gradient(170deg,--b1,color-mix(--b1,--b2) 55%,--b2), Lagoon's base
LAGOON = [(42, 127, 208), (25, 179, 176), (53, 196, 142)]   # engine/theme.js Lagoon: --c1, --c2, --c3
LIT = (216, 247, 238)                                       # a field just hit, as on screen
WHITE = (255, 255, 255)

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, VISIBLE_DP, LEGACY_DP = 108, 72, 48
PAN_DP = 26.0    # disc radius; the halo at 29.5 dp stays inside the 33 dp safe circle
FIELD_AT, FIELD_R, DING_R, HALO_DP = 18.0, 4.8, 7.7, 29.5  # ratios measured on the 0.14 screenshot
LIT_FIELD = 4    # the field that has just sounded (0 = top left, clockwise): lower right, as in the screenshot
SS = 4           # supersampling

RES = "android/app/src/main/res"


def gradient(w, h):
    """The lagoon background of style.css on a w x h image: the base gradient, then three soft lights."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    # 170deg: almost straight down, a little to the right
    a = math.radians(170)
    dx, dy = math.sin(a), -math.cos(a)
    t = (x * dx + y * dy)
    t = (t - t.min()) / max(1e-6, t.max() - t.min())
    img = np.zeros((h, w, 3), np.float32)
    for ch in range(3):
        c0, c1, c2 = BASE[0][ch], BASE[1][ch], BASE[2][ch]
        img[..., ch] = np.where(t < 0.55, c0 + (c1 - c0) * t / 0.55, c1 + (c2 - c1) * (t - 0.55) / 0.45)
    m = max(w, h)
    for (cx, cy, r, col, k) in [(0.88, 0.06, 0.62, LAGOON[0], 0.80), (0.02, 0.48, 0.66, LAGOON[1], 0.85), (0.82, 0.86, 0.70, LAGOON[2], 0.80),
                              (0.08, 1.00, 0.50, LAGOON[0], 0.70)]:  # style.css's fourth field, --c4 = c[3 % 3]
        d = np.sqrt((x - cx * w) ** 2 + (y - cy * h) ** 2) / (r * m)
        f = (np.clip(1 - d / 0.7, 0, 1) ** 1.6 * k)[..., None]
        img = img * (1 - f) + np.array(col, np.float32) * f
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB")


def _field_xy(c, u, i):
    """Centre of tone field i: eight around the ding, two either side of the top, as buildPan lays them out."""
    ang = i / 8 * 2 * math.pi - math.pi / 2 - math.pi / 8
    return c + math.cos(ang) * FIELD_AT * u, c + math.sin(ang) * FIELD_AT * u


def draw(size, mono=False, with_bg=False, round_mask=False, scale=1.0, bg=None):
    """The pan on a `size` px square. `scale` enlarges the art about the centre."""
    S = size * SS
    if with_bg:
        img = (bg or gradient(S, S)).resize((S, S)).convert("RGBA")
    else:
        img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    u = S / ADAPTIVE_DP * scale
    c = S / 2

    def layer(paint):
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        paint(ImageDraw.Draw(lay))
        img.alpha_composite(lay)

    def disc(x, y, r):
        return [x - r, y - r, x + r, y + r]

    R = PAN_DP * u
    if mono:  # themed icon: one colour, shapes by alpha only
        layer(lambda d: d.ellipse(disc(c, c, HALO_DP * u), outline=WHITE + (120,), width=round(0.6 * u)))
        layer(lambda d: d.ellipse(disc(c, c, R), outline=WHITE + (255,), width=round(1.6 * u)))
        for i in range(8):
            x, y = _field_xy(c, u, i)
            layer(lambda d, x=x, y=y, i=i: d.ellipse(disc(x, y, FIELD_R * u), fill=WHITE + (255 if i == LIT_FIELD else 150,)))
        layer(lambda d: d.ellipse(disc(c, c, DING_R * u), fill=WHITE + (255,)))
    else:
        # soft shadow under the disc (drawn as rings of falling alpha, no blur filter)
        for k in range(10):
            layer(lambda d, k=k: d.ellipse(disc(c + 0.6 * u, c + 1.6 * u, R + (10 - k) * 0.35 * u), fill=(3, 30, 45, 9)))
        # the glass disc: a radial highlight from the upper left, the rim
        g = Image.new("L", (S, S), 0)
        yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
        hx, hy = c - 0.36 * R, c - 0.48 * R
        dist = np.sqrt((xx - hx) ** 2 + (yy - hy) ** 2) / (1.6 * R)
        alpha = np.clip(0.38 - 0.30 * dist, 0.07, 0.38)
        inside = ((xx - c) ** 2 + (yy - c) ** 2) <= R * R
        a = (alpha * 255 * inside).astype(np.uint8)
        glass = Image.new("RGBA", (S, S), WHITE + (0,))
        glass.putalpha(Image.fromarray(a, "L"))
        img.alpha_composite(glass)
        layer(lambda d: d.ellipse(disc(c, c, R), outline=WHITE + (150,), width=round(0.55 * u)))
        layer(lambda d: d.ellipse(disc(c, c, HALO_DP * u), outline=WHITE + (95,), width=round(0.45 * u)))
        # sunk tone fields: dark well, a light lower lip
        for i in range(8):
            x, y = _field_xy(c, u, i)
            r = FIELD_R * u
            if i == LIT_FIELD:
                layer(lambda d, x=x, y=y, r=r: d.ellipse(disc(x, y, r * 1.22), outline=LIT + (150,), width=round(0.45 * u)))
                layer(lambda d, x=x, y=y, r=r: d.ellipse(disc(x, y, r), fill=LIT + (255,)))
            else:
                layer(lambda d, x=x, y=y, r=r: d.ellipse(disc(x, y + 0.35 * u, r), fill=WHITE + (40,)))
                layer(lambda d, x=x, y=y, r=r: d.ellipse(disc(x, y, r), fill=(3, 40, 55, 80)))
        # the ding: raised, lighter, with its rim
        layer(lambda d: d.ellipse(disc(c + 0.3 * u, c + 0.8 * u, DING_R * u), fill=(3, 30, 45, 45)))
        layer(lambda d: d.ellipse(disc(c, c, DING_R * u), fill=WHITE + (75,), outline=WHITE + (150,), width=round(0.45 * u)))
        layer(lambda d: d.ellipse(disc(c - 2.0 * u, c - 2.4 * u, 2.6 * u), fill=WHITE + (40,)))
    img = img.resize((size, size), Image.LANCZOS)
    if round_mask:
        mask = Image.new("L", (size * SS, size * SS), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, size * SS, size * SS], fill=255)
        img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


def store_icon(size=512):
    return draw(size, with_bg=True, scale=1.45).convert("RGB")


def feature_graphic():
    W, H = 1024, 500
    img = gradient(W, H).convert("RGBA")
    pan = draw(H, scale=1.45)
    img.alpha_composite(pan, (40, 0))
    img = img.convert("RGB")
    d = ImageDraw.Draw(img)
    try:  # the app's own fonts: the wordmark in Inter 600, the line in Instrument Serif italic
        word = ImageFont.truetype("fonts/inter-latin-600-normal.woff2", 150)
        line = ImageFont.truetype("fonts/instrument-serif-latin-400-italic.woff2", 40)
        small = ImageFont.truetype("fonts/inter-latin-500-normal.woff2", 24)
        d.text((560, 110), "esc", font=word, fill=WHITE)
        d.text((566, 290), "handpan, breath, calm light", font=line, fill=WHITE)
        d.text((568, 356), "Free. No ads. No account.", font=small, fill=(226, 244, 240))
    except OSError:
        pass  # no font file: the graphic is the pan alone
    return img


def main():
    written = []

    def save(img, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        img.save(path)
        written.append(path)

    for name, k in DENSITIES.items():
        fg, legacy = round(ADAPTIVE_DP * k), round(LEGACY_DP * k)
        save(draw(fg), f"{RES}/mipmap-{name}/ic_launcher_foreground.png")
        save(gradient(fg, fg), f"{RES}/mipmap-{name}/ic_launcher_background.png")
        save(draw(fg, mono=True), f"{RES}/mipmap-{name}/ic_launcher_monochrome.png")
        # a legacy icon shows the adaptive layer's middle 72 dp
        save(draw(legacy, with_bg=True, scale=ADAPTIVE_DP / VISIBLE_DP), f"{RES}/mipmap-{name}/ic_launcher.png")
        save(draw(legacy, with_bg=True, round_mask=True, scale=ADAPTIVE_DP / VISIBLE_DP), f"{RES}/mipmap-{name}/ic_launcher_round.png")
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n'
           '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
           '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
           '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
           '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n</adaptive-icon>\n')
    os.makedirs(f"{RES}/mipmap-anydpi-v26", exist_ok=True)
    for f in ("ic_launcher.xml", "ic_launcher_round.xml"):
        open(f"{RES}/mipmap-anydpi-v26/{f}", "w").write(xml)
    open(f"{RES}/values/ic_launcher_background.xml", "w").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n<resources>\n'
        '    <color name="ic_launcher_background">#0B3558</color>\n</resources>\n')
    save(store_icon(512), "fastlane/metadata/android/en-US/images/icon.png")
    save(feature_graphic(), "fastlane/metadata/android/en-US/images/featureGraphic.png")
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
