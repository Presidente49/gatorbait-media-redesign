#!/usr/bin/env bash
# One-time setup for the Year One build (Linux/macOS). Needs Node 22+, Python 3.11+, poppler-utils (pdftoppm, pdffonts, pdfinfo) and Playwright Chromium.
set -euo pipefail
cd "$(dirname "$0")"
npm ci --no-audit --no-fund                       # OFL fonts (Fontsource) + qrcode; fonts are NOT committed
python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt   # Pillow, scipy, rembg (local cutouts, no upload)
echo "next: see README.md 'Build' (fetch-photos.py, prep-images.py, cutouts.py, build.mjs, render.mjs)"
