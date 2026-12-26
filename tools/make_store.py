#!/usr/bin/env python3
"""Takes the Play Store screenshots, phone and tablets, from the built app in dist/, and puts each in the frame of the family.

Run from the repo root: CHROME=/opt/pw-browsers/chromium npm run store   (builds dist/, runs make_icon.py, then this)
This alone, after `npm run build`: CHROME=... uvx --from python --with playwright python tools/make_store.py
Each shot opens a fresh page (nothing saved from the shot before), sets a mood, presses Play or a state, waits for the
sound and the scene. The frame: the ground of the icon, a caption, one circle, and the app's own screen, not changed and not scaled.
"""
import base64, functools, http.server, os, sys, threading
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright

OUT = "fastlane/metadata/android/en-US/images"
GROUND, CIRCLE = "#1c1d1f", "#4FD1C5"   # of design/icon.svg
# Picture width and height, and the pixels of one CSS pixel in the app's screen. The frame is the same in every app of the
# family, in units of 1/1080 of the width: 80 of margin, the caption's baseline at 160, the circle at 966, 240, the screen from 320 on.
SIZES = {"phoneScreenshots": (1080, 1920, 2.5), "sevenInchScreenshots": (1296, 2304, 1.6), "tenInchScreenshots": (1620, 2880, 1.5)}
TABLET = ("01-listen", "03-breathe", "04-see")

# name, caption, mood, steps, wait (ms). A step is a CSS selector to click ('#go' is the play button).
# Each caption stands word for word in the listing (full_description.txt); test/icon.test.mjs proves it.
SHOTS = [
    ("01-listen", "A slow handpan melody", "calm", ["#go"], 4000),                              # Listen: the pan on Lagoon (no scene: SPEC §11.4)
    ("02-play", "The pan grows", "relax", ['#mode button[data-mode="play"]', "#go"], 4000),     # Play: the pan grown, on Reef
    ("03-breathe", "What do you need?", "happy", ['#mode button[data-mode="breathe"]'], 1200),  # Breathe: the four cards
    ("04-see", "A slow scene", "energy", ["#go", "#eye"], 7000),                                # See: controls hidden, Wind
    ("05-settings", "Yours to set", "mystic", ["#go", "#menu"], 1500),                          # the sheet: sounds, pace of change, colour swatches
]


def frame(width, height, caption, shot):
    font = base64.b64encode(open("node_modules/@fontsource/dm-sans/files/dm-sans-latin-800-normal.woff2", "rb").read()).decode()
    k = width / 1080
    return f'''<style>@font-face{{font-family:DM;src:url(data:font/woff2;base64,{font})}}
body{{margin:0;background:{GROUND}}}svg{{position:absolute;left:0;top:0}}img{{position:absolute;left:{80 * k}px;top:{320 * k}px;border-radius:{24 * k}px}}</style>
<svg width="{width}" height="{height}" viewBox="0 0 1080 {height / k}"><text x="80" y="160" font-family="DM" font-weight="800" font-size="76" fill="#fff">{caption}</text>
<circle cx="966" cy="240" r="34" fill="{CIRCLE}"/></svg><img src="data:image/png;base64,{base64.b64encode(shot).decode()}">'''


def take(url, size, errors):
    """Every picture of one size, in a browser of its own."""
    (width, height, scale), k = SIZES[size], SIZES[size][0] / 1080
    screen = {"width": round((width - 160 * k) / scale), "height": round((height - 400 * k) / scale)}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"),
                              args=["--autoplay-policy=no-user-gesture-required"])
        card = b.new_page(viewport={"width": width, "height": height})
        for name, caption, mood, steps, wait in SHOTS:
            if size != "phoneScreenshots" and name not in TABLET:
                continue
            ctx = b.new_context(viewport=screen, device_scale_factor=scale)
            pg = ctx.new_page()
            pg.on("pageerror", lambda e, name=name: errors.append(f"{size} {name}: {e}"))
            pg.goto(url); pg.wait_for_timeout(800)
            pg.click(f'#moods button[data-mood="{mood}"]'); pg.wait_for_timeout(2700)  # the colours cross-fade in 2.5 s
            for sel in steps:
                pg.click(sel); pg.wait_for_timeout(400)
            pg.wait_for_timeout(wait)
            card.set_content(frame(width, height, caption, pg.screenshot()))
            card.evaluate("document.fonts.ready")
            drawn = card.evaluate("[document.images[0].naturalWidth, document.images[0].naturalHeight, document.querySelector('text').getBBox().width, document.fonts.check('800 76px DM')]")
            if drawn[:2] != [round(width - 160 * k), round(height - 400 * k)] or drawn[2] > 920 or not drawn[3]:
                errors.append(f"{size} {name}: the screen or the caption does not fit the frame: {drawn}")
            os.makedirs(f"{OUT}/{size}", exist_ok=True)
            card.screenshot(path=f"{OUT}/{size}/{name}.png")
            ctx.close()
            print(f"{OUT}/{size}/{name}.png")
        b.close()


def main():
    if not os.path.exists("dist/index.html"):
        sys.exit("dist/ is missing: run npm run build first")

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory="dist"))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url, errors = f"http://127.0.0.1:{srv.server_address[1]}/index.html", []
    with ThreadPoolExecutor() as pool:
        list(pool.map(lambda size: take(url, size, errors), SIZES))
    srv.shutdown()
    print("errors:", errors)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
