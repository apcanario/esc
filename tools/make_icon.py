#!/usr/bin/env python3
"""Makes every icon file of esc from the one drawing design/icon.svg, and draws the Play Store feature graphic.

The drawing is Pedro's choice of 26 December 2026 and is never changed here: the letters and the circle on a flat ground.
Two forms come from it. The square form is the file as it is. The round form is for a launcher that cuts a shape: the
letters and the circle at 0.8, moved to the middle.

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground, round form
  .../ic_launcher_monochrome.png                                                     the same in one colour (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons, square and round form
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml                         the ground, the adaptive background
  fastlane/metadata/android/en-US/images/icon.png            Play Store icon, square form, no alpha
  fastlane/metadata/android/en-US/images/featureGraphic.png  Play Store feature graphic: the pan of the app, not the icon
Run from the repo root: CHROME=/opt/pw-browsers/chromium uvx --from python --with playwright,pillow,numpy,brotli python tools/make_icon.py
(needs Pillow, numpy, Python Playwright and Chrome; CHROME= sets the browser, as tools/look.py)
"""
import io
import math
import os
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

BASE = [(11, 53, 88), (13, 72, 82), (15, 90, 76)]          # style.css: linear-gradient(170deg,--b1,color-mix(--b1,--b2) 55%,--b2), Lagoon's base
LAGOON = [(42, 127, 208), (25, 179, 176), (53, 196, 142)]   # engine/theme.js Lagoon: --c1, --c2, --c3
LIT = (216, 247, 238)                                       # a field just hit, as on screen
WHITE = (255, 255, 255)

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, LEGACY_DP = 108, 48
DRAWING_DP = 88  # the 96 units of the round form in the adaptive layer: only the middle circle of 66 dp is never cut,
                 # and at 88 the far edge of the circle is 32.4 dp from the centre. The same value in every app of the family.
# The feature graphic's pan, in units of 1/108 of its square
PAN_DP = 26.0    # disc radius
FIELD_AT, FIELD_R, DING_R, HALO_DP = 18.0, 4.8, 7.7, 29.5  # ratios measured on the 0.14 screenshot
LIT_FIELD = 4    # the field that has just sounded (0 = top left, clockwise): lower right, as in the screenshot
SS = 4           # supersampling

SVG = open("design/icon.svg").read()
GROUND = re.search(r'<rect [^>]*fill="(#\w+)"/>', SVG)[1]
SHAPES = re.search(r"<rect [^>]*/>(.*)</svg>", SVG)[1]   # the letters and the circle, with no ground
ROUND = f'<g transform="translate(48 48) scale(.8) translate(-48 -57)">{SHAPES}</g>'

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


def pan(size, scale):
    """The pan of the Listen screen on a clear `size` px square. `scale` enlarges it about the centre."""
    S = size * SS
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
    return img.resize((size, size), Image.LANCZOS)


def feature_graphic():
    W, H = 1024, 500
    img = gradient(W, H).convert("RGBA")
    img.alpha_composite(pan(H, 1.45), (40, 0))
    img = img.convert("RGB")
    d = ImageDraw.Draw(img)
    try:  # the app's own fonts: the wordmark in Inter 600, the line in Instrument Serif italic
        word = ImageFont.truetype("fonts/inter-latin-600-normal.woff2", 150)
        line = ImageFont.truetype("fonts/instrument-serif-latin-400-italic.woff2", 40)
        d.text((560, 110), "esc", font=word, fill=WHITE)
        d.text((566, 290), "handpan, breath, calm light", font=line, fill=WHITE)
    except OSError:
        pass  # no font file: the graphic is the pan alone
    return img


def main():
    written = []

    def save(img, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        img.save(path)
        written.append(path)

    ground = f'<rect width="96" height="96" fill="{GROUND}"/>'
    layer = f'<g transform="translate({ADAPTIVE_DP / 2} {ADAPTIVE_DP / 2}) scale({DRAWING_DP / 96}) translate(-48 -48)">{ROUND}</g>'
    white = re.sub(r'fill="#\w+"', 'fill="#fff"', layer)
    round_icon = f'<clipPath id="c"><circle cx="48" cy="48" r="48"/></clipPath><g clip-path="url(#c)">{ground}{ROUND}</g>'
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"))
        page = browser.new_page()

        def render(size, units, shapes):
            page.set_viewport_size({"width": size, "height": size})
            page.set_content(f'<style>body{{margin:0}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" '
                             f'width="{size}" height="{size}" viewBox="0 0 {units} {units}">{shapes}</svg>')
            return Image.open(io.BytesIO(page.screenshot(omit_background=True))).convert("RGBA")

        for name, k in DENSITIES.items():
            adaptive, legacy = round(ADAPTIVE_DP * k), round(LEGACY_DP * k)
            save(render(adaptive, ADAPTIVE_DP, layer), f"{RES}/mipmap-{name}/ic_launcher_foreground.png")
            save(render(adaptive, ADAPTIVE_DP, white), f"{RES}/mipmap-{name}/ic_launcher_monochrome.png")
            save(render(legacy, 96, ground + SHAPES), f"{RES}/mipmap-{name}/ic_launcher.png")
            save(render(legacy, 96, round_icon), f"{RES}/mipmap-{name}/ic_launcher_round.png")
        save(render(512, 96, ground + SHAPES).convert("RGB"), "fastlane/metadata/android/en-US/images/icon.png")
        browser.close()
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n'
           '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
           '    <background android:drawable="@color/ic_launcher_background"/>\n'
           '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
           '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n</adaptive-icon>\n')
    os.makedirs(f"{RES}/mipmap-anydpi-v26", exist_ok=True)
    for f in ("ic_launcher.xml", "ic_launcher_round.xml"):
        open(f"{RES}/mipmap-anydpi-v26/{f}", "w").write(xml)
    open(f"{RES}/values/ic_launcher_background.xml", "w").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n<resources>\n'
        f'    <color name="ic_launcher_background">{GROUND}</color>\n</resources>\n')
    save(feature_graphic(), "fastlane/metadata/android/en-US/images/featureGraphic.png")
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
