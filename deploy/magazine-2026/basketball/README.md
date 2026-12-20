# GatorBait Magazine: Gators Basketball, Dec. 17, 2026 (link-first season issue)

Built on a branch, **not released**. **Nothing here writes to Wix, sends mail or posts.** Every Wix call made while building was a read (media listing, embed GET). Jarvis releases it: see [RELEASE-20261217.md](RELEASE-20261217.md) (steps, rollback to the live revision, and every fact with its source and read time).

Theme (Jarvis, Dec. 17): **No. 7, 9-2: the run into conference play.** Link-first (Brenden, Dec. 17): no article text is in the issue. Stories are cards (new display headline, one-line dek, writer, date, thumbnail, button to the real post).

## Page order

Ticker, masthead, cover (Dec. 15 art), scoreboard strip (record, AP rank, streak, next game), jump list, holiday offer, **Next up** (Grand Canyon, time, TV, venue, then the next three games), **Season so far** (tiles and 11 results with W/L chips), **Team leaders**, **The columns** (5 link cards, 6 link rows), email sign-up strip, **Recruiting tracker** (men's and women's 2027 basketball signees), **Transfer portal tracker** (windows and status), **SEC standings** (16 teams), **Schedule ahead** (21 games), **The roster** (15), **Photos** (3 small frames), **Women's team** snapshot, second holiday offer, the site's email sign-up form, gift card, six join cards (Message Board, trackers, Buddy Martin Show, YouTube, Shop Gear, Dec. 16 PDF edition), reference desk, Download / Print PDF button (hidden until its URL is set), footer. No football strip, no "Gators Football" label, no Gator Country, no "keep alive" wording (the build refuses all of it).

## Files

- `sports-live/src/magazine-basketball.{js,css}` the page; `sports-live/build-magazine.mjs` variant `basketball` (also bundles `src/capture.js`, the site's existing sign-up, as the postgame Magazine does). Other variants build byte for byte as on `main` (checked: 15 of 15).
- `sports-live/magazine-issue-basketball.json` the issue (written by `build_issue.py`, never by hand); `sports-live/magazine-basketball.js` the bundle; `sports-live/magazine-basketball-frame.html` QA fixture.
- `copy.json` the desk's words, links, photo picks, offers and the **PDF constant** (`pdf.url`). `build_issue.py` reads ESPN live (or `--dir` a saved snapshot), `fg-boxscores.json` and `fg-schedule.json` (FloridaGators.com, frozen), `recruiting/recruits.json` (basketball block) and `recruiting/portal.json`, and `posts.json` (link metadata for the five featured posts).
- `freeze_fg.py` + `fgparse.py` freeze FloridaGators.com reads. FloridaGators.com now returns an Incapsula 403 to plain curl from this container, so the box scores and schedule were read with Firecrawl (rawHtml, markdown; Jarvis authorized it for this task, standing order Nov. 8 otherwise says no Firecrawl) and frozen, read Dec. 17, 12:09 p.m. ET. ESPN is read with plain curl.
- `make_email_teaser.py` writes `email-teaser.html` (email-safe: cover card, five bullets, one button, six small blocks).
- `make-pdf.mjs` writes `gatorbait-basketball-20261217.pdf` (390 x 1100 px phone pages, cover first, links live).
- `make-release-html.py` writes the new embed HTML from a saved copy of the live HTML. `qa.mjs` Chromium QA at 320, 390, 430 and 1366. `screenshots/` full-page captures at 390 and 1366. `receipt.json` read times, URLs, photo ids and warnings. `rollback/` the live HTML and metadata (revision 204).
- Cover art: `assets/creative/basketball-20261215/` (Codex AP Mode, Dec. 15; web JPEGs in `web/`). The issue loads `web/cover-1024.jpg` from a commit-pinned jsDelivr URL (allow-listed in the renderer to this repo's `assets/creative/` path). Upload the art to the Wix media bin when convenient and swap `cover.image` to a Wix id (see RELEASE); the page works either way.

## Build (from the repository root)

```sh
python3 deploy/magazine-2026/basketball/build_issue.py            # reads ESPN now; add --save DIR to keep the files, --dir DIR to rebuild offline
MAG_VARIANT=basketball node sports-live/build-magazine.mjs        # bundle + fixture; add --check to verify
python3 deploy/magazine-2026/basketball/make_email_teaser.py
node deploy/magazine-2026/basketball/qa.mjs /tmp/basketball-qa    # Chromium; uses HTTPS_PROXY if set
node deploy/magazine-2026/basketball/make-pdf.mjs                 # the phone PDF
python3 sports-live/check-magazine-parity.py && node sports-live/test-magazine-contracts.mjs && node sports-live/test-magazine-topic-guard.mjs
```

`build_issue.py` stops if ESPN's record does not equal the results it lists, if points for and against do not match the scores, if a FloridaGators.com box score does not total Florida's score, if FloridaGators.com's record differs, if a photo repeats, or if Gator Country, the word football, curly quotes or dashes, "keep alive" wording or HOLIDAY49 appear. It **warns** when the cover art goes stale: the Dec. 15 art says 9-2 and No. 7, so any new record or AP rank prints a warning.

## Size and caps

Bundle 225,687 bytes. Cap that applies: the build script's own `MAX_JS` for variant `basketball`, 248 KB (253,952 bytes). The 188,416-byte (184 KB) figure is the cap on the shared reader build `sports-live/magazine.js` (184,420 bytes, untouched here); it does not apply to edition bundles. The loader embed stays about 9,300 characters (cap 15,000) with the Dec. 16 card, or about 2,200 without it.

## Limits and open items

- The cover art is time-bound: it prints 9-2 and No. 7. It is right until Florida plays Grand Canyon (Fri., Dec. 18, 6 p.m. ET) or the AP poll moves (next poll Dec. 21). Release before tip or ask Codex for a cover without numbers.
- The recruiting and portal trackers are repo data dated Dec. 2 (basketball block, ratings read Nov. 30) and Dec. 16 (portal). The tracker holds signees only for basketball; no basketball targets or portal moves are listed, and the page says so. Nothing was invented.
- No poll or "Who You Got" block: the kit has no backend for votes, so none was added.
- "First in the SEC" is ESPN's placeholder standing line (no SEC game played); the issue shows it as a placeholder, not a headline.
- The Latest-from-GatorBait strip on /magazine is a separate live embed (`d205ddd1`); it is not part of this bundle.
