# GatorBait: Year One (48-page print magazine)

Print-on-demand issue for MagCloud: 8.25 x 10.75 in, saddle stitch, 48 pages, covers in the same PDF. Built in HTML/CSS and rendered with Chromium (Playwright `page.pdf`). No Canva, no generated imagery, no AI faces. Nothing here touches MagCloud, Wix or Shopify: no account, order, proof, coupon or sale.

Built Dec. 10, 2026; redesign pass Dec. 11, 2026 (Barlow type, large photos with text wrapped around cutouts, dead-space fixes, swap list). Heavy outputs (PDF, PNGs) stay out of git; `preview/contact-sheet.jpg` is the only committed image.

## What it is

Cover (Sumrall cutout over the FSU night shot), All Access ad, contents, The Hire (Franz Beard column), season poster, quote wall, schedule, numbers (pp. 1-8); twelve games, each a full-bleed photo page and a story page (pp. 9-32); leaders, honors, two Sumrall features (pp. 33-36); ReliaQuest Bowl fill-in spread (pp. 37-40); photo spread, 2027 class (two pages), what's next, watch, team page, back cover (pp. 41-48).

Editorial devices: full-bleed photos, huge scorelines, drop caps, pull quotes, sidebars with sourced stats, color-coded game pages (opponent color stripe, W/L stamp, season strip), running heads and folios, recurring GATOR-BAIT mark, and text wrapping around subject cutouts (CSS `shape-outside` polygons) on pp. 4, 14, 20 and 30.

## Specs (verified Dec. 10, 2026 from MagCloud's own pages)

Sources: <https://www.magcloud.com/formats/details/selected> (8.25 x 10.75 Standard Portrait) and <https://magcloud.com/help/faq/category/create-a-pdf>.

| Item | MagCloud says | This build |
|---|---|---|
| Trim | 8.25 x 10.75 in | trim box inside every page |
| Upload PDF size | 8.5 x 11 in | 612 x 792 pt pages |
| Bleed | top 0.125, bottom 0.125, inside 0, outside 0.25 in | recto: right bleed 0.25; verso: left bleed 0.25 (CSS `.recto/.verso`); art runs to the edge |
| Safe zone | 7.75 x 10.25 in (0.25 in inside trim) | DOM check: 0 text violations |
| Page count (saddle stitch) | 8 to 100, multiple of 4 | 48 |
| Covers | Page 1 is the front cover, last page the back cover (same PDF, same paper) | yes |
| Barcode | 6 mm barcode added lower right of the back cover | lower-right 2.2 x 1.35 in of p. 48 left clear |
| File size | 300 MB max | about 112 MB |
| Checklist | 300 dpi images, embedded profiles, embedded fonts, CMYK text, no spot colors, no printer marks, no password | see "Open items" for dpi and CMYK |

## Build

```
tools/year-one-magazine/install.sh                       # npm ci (fonts + qrcode), python venv (pillow, scipy, rembg)
export YO_CACHE=/path/to/cache  PLAYWRIGHT_PKG=$(npm root -g)/playwright
python3 fetch-photos.py          # downloads every non-held photo in photos.json from Wix (originals)
python3 prep-images.py           # cache/web copies (long edge capped 4200 px); uses originals/<KEY>.* if present
python3 cutouts.py               # subject cutouts (local rembg, no upload) + wrap profiles
node autofit.mjs                 # optional: drops whole paragraphs until every story fits (rewrites edit.json)
node build.mjs OUT_DIR           # 48-page HTML
node render.mjs OUT_DIR          # PDF + DOM preflight (overflow, safe zone, dpi per image)
python3 preview.py OUT_DIR/gatorbait-year-one-print.pdf OUT_DIR/prev 70   # page PNGs
python3 spreads.py OUT_DIR/gatorbait-year-one-print.pdf OUT_DIR          # low-res spread PDF + contact sheet
python3 preflight.py OUT_DIR     # PREFLIGHT.md
python3 swap-list.py OUT_DIR     # SWAP-LIST.md (pages and photo ids that need Chris's originals)
python3 manifest-report.py OUT_DIR   # PHOTO-MANIFEST.md
```

Delivered files (scratchpad `year-one/`): `gatorbait-year-one-print.pdf` (print-ready, 48 pp, bleed, fonts embedded), `gatorbait-year-one-spreads-preview.pdf` (low-res reader spreads), `contact-sheet.jpg`, `page-png/` (every page), `PREFLIGHT.md`.

## Swapping in Chris's full-size originals

**Start with [SWAP-LIST.md](SWAP-LIST.md):** every page and photo id that needs an original, with the scale needed for 300 dpi.

`photos.json` is the manifest. Drop `originals/<KEY>.jpg` (for example `originals/FAU-16.jpg`) or set `"local": "/path/file.jpg"` on the entry, then run `prep-images.py`, `cutouts.py --force` (cutout keys only: FSU-69, AUB-101, VAN-38, SC-9), `build.mjs`, `render.mjs`. dpi is recomputed from the real pixels and `PREFLIGHT.md` lists what is still under 300. At 8.75 x 11.25 in (full page plus bleed) a photo needs about 2625 x 3375 px of the cropped area; a 3000 px-wide landscape original cropped to portrait lands near 150-190 dpi, so the full-bleed heroes will stay on the flag list until the larger originals arrive. Full table: [PHOTO-MANIFEST.md](PHOTO-MANIFEST.md).

## Words and numbers

Every story is a GatorBait post (Wix ids f9fde4e2, 2bad74a1, 8a0c4b1a, 03c7b5fe, 1391ba91, cbe9ab60, c16d53be, 59ee1b7c, 48c68006, 1ab650f4, f5461af4, b85ade96, afdc35d0), extracted Dec. 10 from the live post pages into `content/posts.json`. The build sets whole paragraphs chosen by index (`edit.json`); nothing is rewritten, no quote is invented, bylines are the posts' own. Stats added around the stories come from ESPN's JSON API (team 57: schedule, statistics, leaders; scoreboard for the bowl) and nsd.floridagators.com (class list), read Dec. 10, kept in `data/season.json`. Gator Country is never cited.

## Open items for Brenden

1. **Offer code: none.** Per Brenden (Dec. 10) the printed ads carry only the QR to `https://www.gatorbaitmedia.com/pricing-plans?utm_source=print&utm_medium=magazine&utm_campaign=year_one` with "Join GatorBait All Access". No price, no first-year or gift language, no code anywhere (ads, back cover, sidebars, contents). The earlier `{OFFER_CODE}` slot was dropped. Nothing was created in Wix or Shopify.
2. **"Films" page (p. 46):** built as a shows/video promo only (The Buddy Martin Show, YouTube @TheBuddyMartinShow, Monday through Thursday 9 p.m. ET; The Gator Lowdown with Loren Meadows; Recruiting). Nothing about GatorBait Films is claimed. Open question: is there a Films product to promote?
3. **Bowl pages 37-40 are fill-in-later.** Marked placeholders (hatched boxes and a "Placeholder" stamp) for the headline, byline, story, box score, quarter table, leaders and a full-page photo. After the final on Dec. 31 set `result` in `content/bowl.json`, add `BOWL-*` photos to `photos.json`, rebuild; the stamps and boxes disappear. Page 37 already carries the verified matchup (ESPN: Florida 8-4, Nebraska 7-5, Dec. 31, noon ET, ESPN, Raymond James Stadium, Tampa).
4. **Photos.**
   - **Ole Miss photos are held.** The assigned frames (4d80d39e, 8bdb00bf) are from the Sept. 26 game; the standing rule (START-HERE, Brenden Nov. 8) says never use a photo from that game anywhere, magazine included. Pages 15-16 are typographic. Flip `hold` to false in `photos.json` and say so if he wants them.
   - No Chris Spears frames exist in the media bin for Campbell (only a 960 px one), Texas, Oklahoma or Kentucky; Missouri has only two frames with no credit on file. Used instead, credited "Photo: Florida Gators / floridagators.com" plus the photographer where the file names one: Campbell (Caruso, Djuricich), Texas (Hannah White), Oklahoma (Brugna, Baker, Riccobono), Kentucky (no photographer on file). Missouri (p. 17-18) is typographic. If Chris has frames for those games, add them.
   - Never used: podium or press-conference shots, the South Carolina tunnel photo, FSU 70/88, the held headdress, cigar and banner photos.
   - Captions name a player only where the jersey shows the name or the file name states it.
5. **Byline mismatch.** afdc35d0 ("Controversy, Kiffin and Sumrall") is bylined Franz Beard, not Buddy Martin, so p. 4 runs it as Franz's column. There is no "letter from Buddy Martin" because no such post exists and none was invented. Buddy is credited on the Campbell story.
6. **Honors (p. 34):** postseason All-SEC was not found on FloridaGators.com today; the page carries records and the preseason nods only.
7. **Cutouts and art (Dec. 11: cutouts now also on the FAU, Campbell and Texas story pages, so text wraps around Philo, Brown/Pearl and the Texas defender; wraps are CSS `shape-outside` polygons):** the Sumrall and player cutouts are background removal on Chris's own frames (rembg, local); no pixel of any face was generated or retouched. Under the Dec. 6 art route new creative normally goes through the Codex AP Mode seat; this book uses authentic photography, brand scales texture and type only, so no generated art needs provenance. Jarvis or Brenden decides whether the cover wants a Codex pass.
8. **Fonts:** Barlow (body), Barlow Semi Condensed (labels, kickers), Barlow Condensed (headlines, scores, numbers, running marks). Brenden, Dec. 11: Barlow typography. All SIL OFL, from Fontsource, installed by `install.sh`, embedded in the PDF. The earlier Playfair/Source Serif/Bebas/Oswald set is gone.
9. **Color:** the PDF is sRGB (Chromium cannot write CMYK). MagCloud converts on upload; if a CMYK PDF is wanted, convert with Ghostscript or Acrobat (not installed here) and re-run preflight. Orange #FA4616 and blue #0021A5 will shift slightly in CMYK; check the proof.
10. **Brand texture:** the gator-scale background (`assets/brand/...1920x1080.jpg`) prints as a dark texture at low dpi on a few headers; it is a texture, not a photograph.
11. **Not verified/ no logos:** no UF logos or marks; "Florida" appears as text. Photos credited to UAA appear under Brenden's credit rule (docs/PHOTO-ATTRIBUTION.md). The team page says the issue is not affiliated with UF or UAA.
12. **Minors:** the 2027 class page lists name and position only, with the two five-stars' height, weight and ranking from FloridaGators.com. No hometowns, schools or photos.
13. Issue date: the cover says "Season Review", no date (the issue sells about Jan. 12). Back cover tagline "Year two starts here." is brand copy, not a claim about 2027.

## Files

`build.mjs`, `render.mjs`, `autofit.mjs`, `pages-game.mjs`, `pages-misc.mjs`, `css.mjs`, `lib.mjs`; `photos.json`, `edit.json`, `config.json`, `content/`, `data/`; `catalog.txt`, `extras.txt` (Wix ids by game); `fetch-photos.py`, `prep-images.py`, `cutouts.py`, `make-manifest.py`, `preview.py`, `spreads.py`, `deadspace.py`, `preflight.py`, `manifest-report.py`; `package.json` + lockfile and `install.sh` (fonts are installed, not committed).

Rollback: nothing is live. Close the PR and delete branch `claude/year-one-magazine-20261210`.
