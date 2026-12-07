#!/usr/bin/env bash
# Regenerates the Open Graph image, touch icon, favicon.ico and the Singlish project image.
# Needs Google Chrome and ImageMagick. Run from the repo root: bash scripts/make-images.sh
set -euo pipefail
CHROME=${CHROME:-google-chrome}
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=3000 --window-size="$2" --screenshot="$3" "file://$PWD/scripts/images/$1" >/dev/null 2>&1; }
shot og.html 1200,630 public/og.png
shot icon.html 180,180 public/apple-touch-icon.png
shot singlish.html 1200,750 public/images/projects/singlish-particle-analyser.png
convert public/apple-touch-icon.png -resize 32x32 public/favicon.ico
