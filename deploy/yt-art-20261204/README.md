# YouTube art, Dec. 4, 2026

Brenden's Dec. 3 order: designed playlist covers for The Buddy Martin Show, plus banner, icon and covers for the
two channels created Nov. 28 (GatorBait Media TV and Florida Gators History | Gator Archives). 19 pieces.
Art only: nothing here was uploaded to YouTube, Drive or Wix. The controller reviews and delivers.

**How it is made:** HTML/CSS/inline SVG in `templates/`, rendered in Playwright Chromium at 2x, exported with Pillow.
No AI image generators, no third-party design tools. Photos are Chris Spears's Nov. 27 FSU game set (Wix Media
folder `06e9a26d00c54fd3892ce5817f4ad576`), plus The Buddy Martin Show logo. No UF, UAA, outlet or stock images.

- `templates/pieces.js`: the 19 pieces (words, line breaks, photo id and crop).
- `templates/tbms.html`, `gbmtv.html`, `gatorarchives.html`: one template system per channel. `lib.js` is shared.
- `render.mjs`: renders masters. Before each screenshot it requires `document.fonts.check` for Barlow Condensed
  800/900 and Barlow 500/600, the loaded faces, a Barlow family on every text node, all images loaded, and (banners)
  every critical element inside the centered 1235x338 safe area. Any failure stops the piece.
- `export.py`: writes the exports to `out/`, `manifest.json` and the contact sheets in `qa/`.
- `out/`: exports, plus masters of 3,000,000 bytes or less. Bigger masters are not committed; rebuild them:

```
node deploy/yt-art-20261204/render.mjs          # all pieces, or name piece ids
python3 deploy/yt-art-20261204/export.py
```

Masters go to `$YT_MASTERS` (default: this session's scratchpad,
`/tmp/claude-0/-home-user-gatorbait-media-redesign/cd3b0a89-2678-5856-96f6-cbc2d6d437c6/scratchpad/yt-art-20261204/masters/`).
Rendering needs network access to static.wixstatic.com and Google Fonts.

Sizes: playlist covers 2560x1440 master / 1280x720 JPG (under 2 MB); podcast 2000x2000 / 1080x1080 JPG;
banners 2560x1440 master / 2560x1440 JPG (under 6 MB); icons 1600x1600 / 800x800 PNG.

Notes for the reviewer:
- Coach photos (#69, #87) show the head coach in the orange hoodie; #87 is his postgame walk with the trooper escort.
  The identification as Jon Sumrall is visual; confirm before delivery.
- Uniforms and apparel in Spears's photos carry the team's own wordmarks (helmet "Gators", hoodie "GATORS").
  No UF mark is used as a design element anywhere.
- Archives pieces use generic decade numerals only as texture; no years, names or titles are stated as fact.
