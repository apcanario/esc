#!/usr/bin/env python3
"""Makes every icon file of esc and the Play Store feature graphic of esc from the one drawing design/icon.svg.

The drawing is Pedro's choice of 26 December 2026 and is never changed here: the letters and the circle on a flat ground.
Two forms come from it. The square form is the file as it is. The round form is for a launcher that cuts a shape: the
letters and the circle at 0.8, moved to the middle.

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground, round form
  .../ic_launcher_monochrome.png                                                     the same in one colour (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons, square and round form
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml                         the ground, the adaptive background
  fastlane/metadata/android/en-US/images/icon.png            Play Store icon, square form, 32 bit as Play asks
  fastlane/metadata/android/en-US/images/featureGraphic.png  Play Store feature graphic, no alpha: the letters and one circle
`npm run store` runs this and make_store.py. This alone, from the repo root:
  CHROME=/opt/pw-browsers/chromium uvx --from python --with playwright,pillow python tools/make_icon.py
(needs Pillow, Python Playwright and Chrome; CHROME= sets the browser, as tools/look.py)
"""
import io
import os
import re

from PIL import Image
from playwright.sync_api import sync_playwright

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, LEGACY_DP = 108, 48
DRAWING_DP = 88  # the 96 units of the round form in the adaptive layer: only the middle circle of 66 dp is never cut,
                 # and at 88 the far edge of the circle is 32.4 dp from the centre. The same value in every app of the family.

SVG = open("design/icon.svg").read()
GROUND = re.search(r'<rect [^>]*fill="(#\w+)"/>', SVG)[1]
SHAPES = re.search(r"<rect [^>]*/>(.*)</svg>", SVG)[1]   # the letters and the circle, with no ground
ROUND = f'<g transform="translate(48 48) scale(.8) translate(-48 -57)">{SHAPES}</g>'

BANNER = (f'<rect width="1024" height="500" fill="{GROUND}"/><g transform="translate(72 285) scale(6.3889) translate(-10 -58)">'
          f'{re.search("<path.*?/>", SHAPES)[0]}</g><circle cx="918" cy="400" r="34" fill="#4FD1C5"/>')

RES = "android/app/src/main/res"
IMAGES = "fastlane/metadata/android/en-US/images"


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

        def render(width, height, box, shapes):
            page.set_viewport_size({"width": width, "height": height})
            page.set_content(f'<style>body{{margin:0}}svg{{display:block}}</style><svg xmlns="http://www.w3.org/2000/svg" '
                             f'width="{width}" height="{height}" viewBox="0 0 {box}">{shapes}</svg>')
            return Image.open(io.BytesIO(page.screenshot(omit_background=True))).convert("RGBA")

        for name, k in DENSITIES.items():
            adaptive, legacy = round(ADAPTIVE_DP * k), round(LEGACY_DP * k)
            save(render(adaptive, adaptive, f"{ADAPTIVE_DP} {ADAPTIVE_DP}", layer), f"{RES}/mipmap-{name}/ic_launcher_foreground.png")
            save(render(adaptive, adaptive, f"{ADAPTIVE_DP} {ADAPTIVE_DP}", white), f"{RES}/mipmap-{name}/ic_launcher_monochrome.png")
            save(render(legacy, legacy, "96 96", ground + SHAPES), f"{RES}/mipmap-{name}/ic_launcher.png")
            save(render(legacy, legacy, "96 96", round_icon), f"{RES}/mipmap-{name}/ic_launcher_round.png")
        save(render(512, 512, "96 96", ground + SHAPES), f"{IMAGES}/icon.png")
        save(render(1024, 500, "1024 500", BANNER).convert("RGB"), f"{IMAGES}/featureGraphic.png")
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
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
