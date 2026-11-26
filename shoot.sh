#!/bin/sh
# Render poster.html into entry.png with headless Chromium.
# Usage: ./shoot.sh   (run from this directory)
set -e
cd "$(dirname "$0")"

CHROME="${CHROME:-chromium}"
if ! command -v "$CHROME" >/dev/null 2>&1; then
  CHROME="google-chrome"
fi

"$CHROME" \
  --headless \
  --disable-gpu \
  --no-sandbox \
  --hide-scrollbars \
  --window-size=1024,1024 \
  --screenshot="entry.png" \
  "file://$PWD/poster.html"

echo "wrote entry.png ($(stat -c%s entry.png) bytes)"
