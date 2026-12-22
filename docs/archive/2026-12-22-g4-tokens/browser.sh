#!/bin/sh
# The browser of the capture (VERIFY_CHROMIUM). Without these flags main against main differs by 5 to 90 pixels: a tile that is
# drawn again in part, while a transition ends, gets other edge pixels than a tile drawn at once.
exec /opt/pw-browsers/chromium "$@" --disable-partial-raster --num-raster-threads=1 --disable-gpu --disable-lcd-text --disable-skia-runtime-opts
