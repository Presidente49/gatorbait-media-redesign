# National Signing Day Magazine, Wed., Dec. 2, 2026

Worker build for Jarvis. **Nothing here touches Wix, sends mail or posts.** The controller pins and deploys after QC. Nothing in this folder is live.

Owner, Dec. 2: "Change the magazine then to be, you know, about national signing day."

## What shipped (branch `jarvis/signing-day-magazine-20261202`)

- `sports-live/magazine-issue-signing.json` (issue `2026-12-02-signing-day`), `sports-live/magazine-signing.js` (built bundle), `sports-live/magazine-signing-frame.html` (QA fixture), built by `MAG_VARIANT=signing node sports-live/build-magazine.mjs` (`--check` verifies).
- Source: `sports-live/src/magazine-signing.{js,css}`. `build-magazine.mjs` gained a `SIGNING` branch. It keeps the Duke edition's shell (ticker, masthead, footer, neutral skin from `magazine-duke.css`) and takes the Duke story card (`dkFrame`, `dkCard`) straight out of `magazine-duke.js`, so there is one source for the card. Every other edition builds byte for byte as before (checked: the weekly and the 13 other editions were built with the old and the new script and give identical output; `pregame` and `gatorbait-news` stop with the same error under both).
- This folder: `copy.json` (the desk's words), `build_issue.py` (joins `copy.json`, `recruiting/recruits.json` and the reused cards from `magazine-issue-duke.json`; stops on a count mismatch, a repeated photo, a missing credit or a banned name), `make-loader.py`, `qa.mjs`, `rollback/`, `shots/`.
- Bundle size and sha256 are printed by `make-loader.py` for the commit you pin (the bundle changes whenever the built-in list is refreshed). Cap in the build script: 216 KB (221,184 bytes). The loader is 2,773 characters (limit 15,000).

### Page order
Ticker (no countdown; the right slot is the count), masthead, **cover** (`#sd-cover`: kicker, date, the one h1, the count "N of 27 signed" with a 27-step meter, one-line dek, two buttons), **Signed** (`#sd-signed`), **Still to sign** (`#sd-pending`), **Class snapshot** (`#sd-snap`: position groups, class ranks), **Stories** (lead, three cards), **More from GatorBait** (four cards), **What's next**, reference footer.

The cover is type only. No photos of recruits anywhere, no star icons, no star counts.

## Where the numbers come from

Everything countable is computed from `recruiting/recruits.json`: the count, both lists, the position groups (the Recruiting tracker's own groups) and the class ranks.

- **Signed** = 2027 rows whose `status` is `Signed`. **Still to sign** = 2027 rows whose `status` is `Committed`. Nobody else is called signed.
- **Class ranks** = `meta.classRanks` entries that have a rank: "247Sports Composite No. 5, read Nov. 29", "247Sports No. 10, read Nov. 29" and "ESPN No. 4, reported by SI, Oct. 16" (the file marks ESPN as secondhand; the page says so, the same way the Recruiting tracker does). Rivals and On3 have no rank in the file and are not shown.
- Ratings are the `247Sports` rating of each row with its `readDate`.
- Typed numbers are only the ones the brief listed: the date, 4 p.m., and the titles of the two Duke game posts (74-63, No. 3, 32-30).

### Live data, no repin for a new signing
The bundle carries the class as a built-in list (`issue.data`, cut from `recruits.json` by `build_issue.py`). The page draws that first, then reads `https://presidente49.github.io/gatorbait-media-redesign/recruiting/recruits.json?b=<5-minute key>`, the same URL and cache key the Recruiting tracker uses. So merging a new signing into `recruits.json` on `main` updates the Magazine within about five minutes of Pages deploying, with no rebuild and no repin.

- One request on load, then at most one every five minutes while the tab is visible. One timer on the whole page (no countdown, no blog-feed or scoreboard polling in this edition).
- Same data: nothing is touched. New data: the count is swapped as text inside fixed-size boxes and the two list bodies, the group tiles and the rank tiles are redrawn. **Nothing above the lists changes size**, and because a player only moves from one list to the other, the page length does not change either.
- Feed data older than the built-in list (`meta.asOf`) is ignored, and so is a failed request: the built-in list stays.
- To refresh the built-in list (optional): `python3 deploy/signing-day-magazine-20261202/build_issue.py && MAG_VARIANT=signing node sports-live/build-magazine.mjs`, commit, repin.

## Stories (each article URL is one story card)
Lead: Signing Day Live. Cards: Signing Day Tracker, Franz Beard's Signing Day eve column, the Nov. 30 Recruiting Notebook. More from GatorBait: Duke final, Duke halftime, Buddy Martin's pizza column, the women's basketball dismissals.

Choices that differ from a plain reading of the brief:
1. **The live post is linked twice**: by the cover's primary button and by its lead card. The brief asks for both.
2. **Three cards carry a type plate instead of a photo** (same exact 16:9 box): Signing Day Live, the Tracker and the Duke final. The Live and Tracker posts use the Recruiting Notebook card as their image and the Duke final uses the halftime post's photo; the build refuses one image on two cards, so the Notebook card stays with the Notebook, the Haugh photo stays with the halftime card (as the brief says), and the others get type. The final's plate reads "Final 74-63, Duke over No. 3 Florida", all from its title.
3. **Recruiting Notebook**: the Nov. 30 one, as it stands in the Duke issue. A newer Dec. 1 Notebook exists ("The Hillers come to town, and ESPN reshuffles its top five"); its headline states an ESPN rank that is not in `recruits.json`, so it was left out.
4. **Excerpts were rewritten** where the Duke issue's excerpt stated a rank, a star rating or a number that is not in `recruits.json` or the brief. Titles, URLs, images and credits are the Duke issue's, unchanged.
5. The Recruiting Notebook card art is itself blue. It is that post's own image and was kept; nothing the page draws is blue.

## Game Center (embed `bd00e5e4`, not edited)
`game-center.js` mounts when `#gbm-magazine-page` has `#pm-cover` (or `.pm-capb`) and `.pm-wrap`. This edition has none of them: the cover is `#sd-cover` and the wrapper is `.pg-wrap.dk.sd`. The build script and `build_issue.py` both refuse those names for this edition. QA loads the built `game-center.built.js` with its clock inside the game window at all five widths: `#gbgc`, `#gbgc-bar` and its style tag never appear. A control run on the Duke edition with the same script and clock does mount `#gbgc`, so the test is live.

## QA (this branch)
`node deploy/signing-day-magazine-20261202/qa.mjs OUTDIR --game-center deploy/gameday-20261201-basketball/game-center.built.js` (Chromium, desktop Chrome user agent, real Wix photos and Google Fonts; the bundle and the feed are served from the working tree).

At 320, 390, 430, 1366 and 1920 px: no horizontal overflow, one h1, all 5 images load with alt text, Barlow and Barlow Condensed only, each article URL once as a story card, no blue background (computed fills and gradients, pseudo-elements included), no empty band taller than 80 px, boxes in a row the same height and no short row, card art an exact 16:9 fill, the count equals the number of Signed rows (ticker, cover, meter, lead plate), `data-issue="2026-12-02-signing-day"`, no Game Center mount points, the native Wix page hidden, no console errors, and **page height identical before and after the live fetch** with the same data.

At 390 and 1366 also: one more signing on the feed (count goes to N+1 everywhere, the player moves lists, nothing above the lists moves, page height unchanged); an older feed (ignored); a failed feed (built-in list holds). One feed request per load; a remount inside five minutes does not ask again.

Also run: `MAG_VARIANT=signing|duke|fsu-postgame node sports-live/build-magazine.mjs --check`, the weekly `--check`, `check-magazine-parity.py --self-test`, `test-magazine-contracts.mjs`, `qa-magazine-reader.mjs` and the homepage tests from `live-presentation-qc.yml`. All pass.

`shots/` holds the 390 and 1366 top-of-page screenshots. The full-page ones are over 400 KB and were left out.

## Pinning (controller)
Live now: embed `1dd74333-ee02-40da-9c93-cf8fd787c129`, rev 192, pin `9f816e1cce6150db294ea573cb33fe402610bbbd`, the Duke edition. Never rebase or force-push a branch holding a live pin; merge with a merge commit and pin the `main` commit.

1. Merge the PR (merge commit). Take the full 40-hex SHA of the `main` commit that contains `sports-live/magazine-signing.js`.
2. `python3 deploy/signing-day-magazine-20261202/make-loader.py <sha> > /tmp/signing-loader.html`. It prints the loader and, on stderr, its length and fingerprints, the bundle's size and sha256 at that commit, and the CDN check. If `cdn.jsdelivr.net` answers 403 (package size), re-run with `--host fastly.jsdelivr.net`.
3. `curl -sS <printed URL> | sha256sum` must equal the printed sha256.
4. GET embed `1dd74333`, save its live HTML as the rollback, then a guarded in-place PATCH at the current revision changing only `embedData.html`. No site publish. Leave the Game Center loader `bd00e5e4` as it is.
5. Verify live at 390 and 1366: `#gbm-magazine-page.pg[data-issue="2026-12-02-signing-day"]` once, the h1 "Florida's 2027 class signs", the count equal to the Signed rows, `data-sd-live` set to the feed's date (not `baked`), no overflow, no `#gbgc`.
6. **Rollback:** see `rollback/README.md`.

## Not done / limits
- No Wix writes, no sends, no posts, no comment on issue #34.
- Nothing was read from the web for this build. The 4 p.m. press conference and "through Friday" lines are the brief's, attributed as the brief gave them; `recruits.json` itself still records the period's end date as unread from a primary source.
- `window.__GBM_MAG_EDITION__` (the homepage Magazine card) gets this edition's headline and no cover image, because there is none.
- Older editions' committed bundles other than Duke, FSU postgame and the weekly are already out of date against the build script on `main` (same with the unmodified script); not touched here.
