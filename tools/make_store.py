#!/usr/bin/env python3
"""Takes the Play Store screenshots, phone (1080 x 1920) and tablets, from the built app in dist/.

Method of apcanario/rdr's tools/make_store.py. Run from the repo root after `npm run build`:
  python3 tools/make_store.py   (needs Python Playwright and Chrome; CHROME= sets the browser, as tools/look.py)
Each shot opens a fresh page (nothing saved from the shot before), sets a mood, presses Play or a state, waits for the
sound and the scene, and saves NN-name.png in the folder of its size (SIZES). Recordings load from dist/audio as in the app.
"""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

# name, mood, steps, wait (ms). A step is a CSS selector to click ('#go' is the play button), or 'end:SEL' to scroll SEL
# to its end.
OUT = "fastlane/metadata/android/en-US/images"
SIZES = {"phoneScreenshots": (360, 640, 3), "sevenInchScreenshots": (648, 1152, 2), "tenInchScreenshots": (1280, 720, 2)}   # CSS size and scale; 9:16 or 16:9
TABLET = {"sevenInchScreenshots": ("01-listen", "03-breathe"), "tenInchScreenshots": ("01-listen", "03-breathe", "04-see")}

SHOTS = [
    ("01-listen", "calm", ["#go"], 4000),                                        # Listen: the pan on Lagoon (no scene: SPEC §11.4)
    ("02-play", "relax", ['#mode button[data-mode="play"]', "#go"], 4000),       # Play: the pan grown, on Reef
    ("03-breathe", "happy", ['#mode button[data-mode="breathe"]'], 1200),        # Breathe: "What do you need?", the four cards
    ("04-see", "energy", ["#go", "#eye"], 7000),                                 # See: controls hidden, Wind
    ("05-settings", "mystic", ["#go", "#menu"], 1500),                           # the sheet: sounds, pace of change, colour swatches
]

def main():
    if not os.path.exists("dist/index.html"):
        sys.exit("dist/ is missing: run npm run build first")
    for size in SIZES:
        os.makedirs(f"{OUT}/{size}", exist_ok=True)

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory="dist"))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    errors = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"),
                              args=["--autoplay-policy=no-user-gesture-required"])
        for size, name, mood, steps, wait in [(k, *shot) for k in SIZES for shot in SHOTS if shot[0] in TABLET.get(k, [shot[0]])]:
            width, height, scale = SIZES[size]
            ctx = b.new_context(viewport={"width": width, "height": height}, device_scale_factor=scale)
            pg = ctx.new_page()
            pg.on("pageerror", lambda e: errors.append(f"{name}: {e}"))
            pg.goto(url); pg.wait_for_timeout(800)
            pg.click(f'#moods button[data-mood="{mood}"]'); pg.wait_for_timeout(2700)  # the colours cross-fade in 2.5 s
            for sel in steps:
                if sel.startswith("end:"):
                    pg.eval_on_selector(sel[4:], "e => e.scrollTop = e.scrollHeight")
                else:
                    pg.click(sel)
                pg.wait_for_timeout(400)
            pg.wait_for_timeout(wait)
            pg.screenshot(path=f"{OUT}/{size}/{name}.png")
            ctx.close()
            print(f"{OUT}/{size}/{name}.png")
        b.close()
    srv.shutdown()
    print("script errors:", errors)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
