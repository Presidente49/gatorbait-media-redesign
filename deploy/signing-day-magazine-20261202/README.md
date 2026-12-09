# National Signing Day Magazine, Wed., Dec. 2, 2026

Worker build for Jarvis. **Nothing here touches Wix, sends mail or posts.** The controller pins and deploys after QC. Nothing in this folder is live.

Owner, Dec. 2: "Change the magazine then to be, you know, about national signing day."

## Cover sync (branch `jarvis/magazine-cover-sync-20261202`, Dec. 2, evening)

Brenden hates flat text-on-color cards, and the desk replaced the flat "Recruiting Notebook" series card (`d3cfa5_58efa2e815034435...`) and a few bad crops as post covers on the live site. The Magazine still carried the old flat card on the Nov. 30 Notebook story and type plates on three others. Now every story card is its post's real cover photo, and the issue cannot drift from the live covers again.

- **Where the images come from.** `covers.json` is a read-only copy of Wix Blog v3 Query Posts (`POST /v3/posts/query`, filter `slug $hasSome`, fieldset `URL`) for the eight story slugs: each post's cover id, size, alt text (`media.altText`, else the image's own) and last-published time. `build_issue.py` joins it to `copy.json` by slug, so no image id, size or alt text is typed anywhere else, and the build stops on a story with no cover, a type plate, a repository photo, the flat card's id, alt text over 200 characters or a repeated photo. The credit line is typed in `covers.json` (the closing credit sentence of the alt text, or the credit the earlier issue carried for a photo that did not change). To re-sync after a cover change: run the same query, replace the cover blocks, run `build_issue.py` and the build, run `qa.mjs` (it compares every card's photo, alt text and credit to `covers.json`; it does not read Wix).
- **What changed on the page** (Dec. 2, read 5:26 p.m. ET): Signing Day Live and the Tracker went from type plates to Chris Spears's FSU photos (`16b519_44744c1f...`, `16b519_def32a14...`); the Nov. 30 Notebook went from the flat card to Spears's `16b519_c39f0066...`; the Duke final went from the plate and the repository photo (Condon) to its post's cover, the Haugh banner (`d3cfa5_9b7484ba...`); the Duke halftime went from that Haugh banner to its post's new cover (`d3cfa5_b774edb9...`). The Franz Beard, pizza and women's basketball covers were unchanged; their alt text is the post's own now. Live and Tracker excerpts are the posts' own current excerpts (27 of 27). No story is a plate any more: the plate, chip and repository-photo code and CSS are gone from the bundle (`build_issue.py` and `qa.mjs` both refuse them).
- **Crops are chosen, and face-safe.** Wix fill reads `al_` only as `c`, `t`, `b`, `l`, `r`, `tl`, `tr`, `bl` or `br`; any other letter (the `n` and `s` the Duke card code accepts) is ignored and the cut is centred. So this edition has its own `dkFrame` (the Duke edition's card, `dkCard`, is still shared) that takes a focal point, `fp: [x, y]` in a story's `copy.json` entry, and asks Wix for `fp_x_y`. Each photo was looked at in its 16:9 cut: the Tracker is cut from the top (`[0.5, 0]`; a centred cut clips the tops of the helmets and the mascot), the Notebook at `[0.5, 0.54]` (runner's helmet and feet both in), the women's basketball photo at `[0.5, 0.45]` (headroom), the rest are centred (already 16:9, or a cut that keeps every face). The lead image is sized `55vw` from 1,000 px so it stays sharp at 1,920.
- **ESPN class rank.** The Class rank tile read "ESPN No. 4, reported by SI, Oct. 16". Florida's own Dec. 2 media release says ESPN ranks the class No. 5, so `copy.json` carries a dated `rankNotes` entry and the tile reads "ESPN No. 5, Per Florida's release, Dec. 2". The page uses a note only while it is newer than the same service's reading in `recruits.json` (a tie goes to the file), so the feed cannot bring the old line back, and the note falls away by itself once `recruits.json` carries an ESPN reading dated Dec. 2 or later. `recruits.json` was not touched. The release's other facts (the first top-5 class since 2014, two five-stars) are not on the page: no new claims.
- **Stale facts.** The count already read 27 of 27 (computed from `recruits.json`); the source has no "Twenty-five", "25 of 27" or "had not appeared" text, and `qa.mjs` now fails on any of them and on "Reported by SI" or "Oct. 16". The Live and Tracker excerpts were the other stale words (see above).
- **QA fixes.** `qa.mjs` crashed at 27 of 27 (it signed the next committed player, and none is left); with everyone signed it now un-signs the lowest-rated player to test the same move of one row, and allows the page to differ below the lists only on the step to or from 27 of 27 (the "every commitment has signed" line becomes a row). It also checks no plate or chip exists, every card's photo, crop token, alt text and credit against `covers.json`, the ESPN note and its give-way (a feed reading as new, or newer, wins), and it writes `signing-390-stories.jpg` and `signing-1366-stories.jpg` (the lead and all seven cards) to its output folder; the copies in `shots/` come from that run.
- **Not touched:** the Duke edition and its issue JSON (not live; it still carries the flat card id and `al: "n"` crops that Wix ignores), `recruiting/recruits.json`, `sports-live/recruiting-tracker.js`, and every embed.

## Round 2: depth, density, full width (branch `jarvis/signing-day-magazine-depth-20261202`, Dec. 2)

Brenden on the live round 1: the text "looks so like 20 years ago", "way too much negative space", and on desktop "everything is condensed down until like the middle of the page"; on phones the sizes and spacing were "a little bit off". Visual rework only; data, count, lists, URLs and words unchanged.

- **Display type with depth** (display only; body text stays plain): GATOR and the cover headline in a brushed-chrome fill (horizon line plus fine vertical brushing, `background-clip:text`) with a stepped blue extrusion and soft shadow; BAIT, the big numeral, the "signed" line, the contents numerals and the plate type in a hot orange gradient with a blue extrusion edge and glow (no burnt orange). Section heads sit in a produced blue head band on each white sheet: chrome headline, an orange slash, an orange light rule under the band.
- **Masthead:** its own markup (`sdMast`), no print button, no arrow, no second "National Signing Day" (ticker and cover kicker only; QA counts exactly 2). Right side: the date and the week line in white with an orange rule. Desktop masthead is about 150 px tall (was about 280).
- **Density:** one 8 px rhythm; paddings, gaps and section margins cut by about 40 percent; 16 px gutter on phones shared by masthead, cover, sheets and cards; one even gap between sections. Page height: 1366 px 5,799 to 4,250; 390 px 10,759 to 9,374.
- **Width:** content runs to the viewport less 28 px gutters, capped at 1,760 px (QA checks it). Cover plus In this issue spread across the full width (contents in two columns from 1,400 px); from 1,000 px the count is a horizontal band (numeral and lockup beside meter, still-to-sign and source) and the dek sits beside the buttons. From 1,280 px both lists split into two equal columns under twin head rows (first half left), and the class snapshot puts the position groups beside the class ranks. More from GatorBait runs 4-up.
- **No jump with two columns:** each list's first column holds ceil(n/2) rows (`--r`, set by the same render the live refresh uses). With 27 in the class, ceil(n/2) + ceil((27-n)/2) is 14 for every n below 27, so a new signing never changes the height of the two lists together (checked by QA at 1366 with one more signing).
- **Phones:** one type scale (wordmark 46-62 px, cover headline 40-56, numeral 112-148 with a 24-32 px lockup centered against it, section heads 28-34, contents titles 18, card titles 22, body 15-16, labels 11-13), `text-wrap: balance` on headings and `pretty` on titles and deks, the count as one full-width band in the cover (no double inset).

## New look (branch `jarvis/signing-day-magazine-new-look-20261202`, Dec. 2)

Brenden rejected the near-black panels and flat type cards and supplied his background (`docs/design/BRAND-BACKGROUND.md`); he said yes to redoing the Magazine in it first, and to folding in the "New Directions" structure (contents page, split spread). Visual rework only: same data, count, lists, URLs, words and live refresh.

- **Background:** the owner's image from Wix media (`d3cfa5_df82139702ce4150b59790b0f4489030`), one cut per screen: phones `fill/w_600,h_920,al_r` (62 KB, a portrait crop that keeps the scales, the silver band and the orange streak), 700-1399 px `w_1280,h_720` (83 KB), 1400 px and up `w_1920,h_1080` (165 KB). It sits behind the ticker, masthead and spread and again behind the footer (same file, no second download), fading into its own ground `#061e4d`, which is also the color while it loads. It scrolls with the page rather than `background-attachment: fixed` (iOS ignores fixed, and a transformed Wix ancestor would stretch it over the whole 6,000-11,000 px page).
- **Spread (Concept B):** cover on the left page (kicker, the one h1, the "N of 27 signed" hero with its meter, dek, two buttons) as blue glass over the background with a silver band and orange glow; **In this issue (Concept A)** on the right page, white, numbered 01-08 in big orange numerals with headline and byline and thin rules. Each entry jumps to its card on the page (`#dk-lead`, `#sd-s1`...`#sd-s7`), so each article URL is still linked once, by its card. Phones stack: cover, then contents.
- **Reading sheets:** Signed, Still to sign, Class snapshot, Stories, More and What's next are white sheets with Gators-blue type and an orange top rule. Nothing readable sits on the texture; the masthead and footer sit on blue glass.
- **Cards:** real photos at exact 16:9, each its post's own live cover (see Cover sync above). History: the round-3 Duke final carried a repository photo (Condon) with a score chip, and the Live and Tracker cards were type over a crop of the owner background; none of that is on the page now.
- **Departments (Concept A):** What's next closes the page as four columns divided by thin rules: 4 p.m., Through Friday, Recruiting tracker, the GatorBait Board.
- **Pull quote (Concept B):** skipped. No sourced quote is on the page or in the reused excerpts, and none was made up.

## What shipped (branch `jarvis/signing-day-magazine-20261202`)

- `sports-live/magazine-issue-signing.json` (issue `2026-12-02-signing-day`), `sports-live/magazine-signing.js` (built bundle), `sports-live/magazine-signing-frame.html` (QA fixture), built by `MAG_VARIANT=signing node sports-live/build-magazine.mjs` (`--check` verifies).
- Source: `sports-live/src/magazine-signing.{js,css}`. `build-magazine.mjs` gained a `SIGNING` branch. It keeps the Duke edition's shell (ticker, masthead, footer, neutral skin from `magazine-duke.css`) and takes the Duke story card (`dkFrame`, `dkCard`) straight out of `magazine-duke.js`, so there is one source for the card. Every other edition builds byte for byte as before (checked: the weekly and the 13 other editions were built with the old and the new script and give identical output; `pregame` and `gatorbait-news` stop with the same error under both).
- This folder: `copy.json` (the desk's words), `covers.json` (the live cover of every story), `build_issue.py` (joins `copy.json`, `covers.json`, `recruiting/recruits.json` and the reused cards from `magazine-issue-duke.json`; stops on a count mismatch, a repeated photo, a missing credit, a type plate, a missing cover or a banned name), `make-loader.py`, `qa.mjs`, `rollback/`, `shots/`.
- Bundle size and sha256 are printed by `make-loader.py` for the commit you pin (the bundle changes whenever the built-in list is refreshed). Cap in the build script: 216 KB (221,184 bytes). The loader is 2,773 characters (limit 15,000).

### Page order
Ticker (no countdown; the right slot is the count), masthead, **cover** (`#sd-cover`: kicker, date, the one h1, the count "N of 27 signed" with a 27-step meter, one-line dek, two buttons), **Signed** (`#sd-signed`), **Still to sign** (`#sd-pending`), **Class snapshot** (`#sd-snap`: position groups, class ranks), **Stories** (lead, three cards), **More from GatorBait** (four cards), **What's next**, reference footer.

The cover is type over the owner background. No photos of recruits anywhere, no star icons, no star counts.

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
2. (Superseded by the cover sync: no card carries a type plate now. It read:) **Three cards carry a type plate instead of a photo** (same exact 16:9 box): Signing Day Live, the Tracker and the Duke final. The Live and Tracker posts use the Recruiting Notebook card as their image and the Duke final uses the halftime post's photo; the build refuses one image on two cards, so the Notebook card stays with the Notebook, the Haugh photo stays with the halftime card (as the brief says), and the others get type. The final's plate reads "Final 74-63, Duke over No. 3 Florida", all from its title.
3. **Recruiting Notebook**: the Nov. 30 one, as it stands in the Duke issue. A newer Dec. 1 Notebook exists ("The Hillers come to town, and ESPN reshuffles its top five"); its headline states an ESPN rank that is not in `recruits.json`, so it was left out.
4. **Excerpts were rewritten** where the Duke issue's excerpt stated a rank, a star rating or a number that is not in `recruits.json` or the brief. Titles, URLs and kickers are the Duke issue's, unchanged; images, alt text and credits now come from `covers.json`.
5. (Superseded by the new look: the Duke final now has a real game photo, and blue is the page's color.)

## Game Center (embed `bd00e5e4`, not edited)
`game-center.js` mounts when `#gbm-magazine-page` has `#pm-cover` (or `.pm-capb`) and `.pm-wrap`. This edition has none of them: the cover is `#sd-cover` and the wrapper is `.pg-wrap.dk.sd`. The build script and `build_issue.py` both refuse those names for this edition. QA loads the built `game-center.built.js` with its clock inside the game window at all five widths: `#gbgc`, `#gbgc-bar` and its style tag never appear. A control run on the Duke edition with the same script and clock does mount `#gbgc`, so the test is live.

## QA (this branch)
`node deploy/signing-day-magazine-20261202/qa.mjs OUTDIR --game-center deploy/gameday-20261201-basketball/game-center.built.js` (Chromium, desktop Chrome user agent, real Wix photos and Google Fonts; the bundle and the feed are served from the working tree).

At 320, 390, 430, 1366 and 1920 px: no horizontal overflow, one h1, all 8 images load with alt text, Barlow and Barlow Condensed only, each article URL once as a story card (the contents entries are in-page jumps), no navy-black panel (`#060b1c`, `#0d1222` at any opacity, or any fill at least half opaque darker than CIE L* 8; computed fills and gradients, pseudo-elements included), the owner's background is the page background and loads (its bytes per width are recorded), no type plate or chip anywhere and every story card shows the photo, crop, alt text and credit in `covers.json`, no stale count or ESPN wording and the ESPN note on the tile, WCAG AA contrast on every text box in the lists, snapshot, contents, story cards, departments and sheet heads (300+ measured per width; text with no solid fill behind it fails), no empty band taller than 80 px, boxes in a row the same height and no short row, card art an exact 16:9 fill, the count equals the number of Signed rows (ticker, cover, meter), `data-issue="2026-12-02-signing-day"`, no Game Center mount points, the native Wix page hidden, no console errors, and **page height identical before and after the live fetch** with the same data.

At 390 and 1366 also: one change on the feed (one more signing, or one fewer once all 27 have signed: the count changes everywhere, the player moves lists, nothing above the lists moves, page height unchanged except on the step to or from 27 of 27); at 390 an ESPN reading as new as the note, and one newer, must win over the note; an older feed (ignored); a failed feed (built-in list holds). One feed request per load; a remount inside five minutes does not ask again.

Also run: `MAG_VARIANT=signing|duke|fsu-postgame node sports-live/build-magazine.mjs --check`, the weekly `--check`, `check-magazine-parity.py --self-test`, `test-magazine-contracts.mjs`, `qa-magazine-reader.mjs` and the homepage tests from `live-presentation-qc.yml`. All pass.

`shots/` holds the 320, 390, 1366 and 1920 top-of-page screenshots (256-color PNGs to stay under 400 KB) and the stories (the lead and all seven cards) at 390 and 1366 as JPEGs, so the crops can be checked by eye. The full-page ones are 2-6 MB and were left out. QA also checks the masthead (no print button, no arrow, "National Signing Day" exactly twice) and the content width at 1366 and 1920.

## Pinning (controller)
The embed is `1dd74333-ee02-40da-9c93-cf8fd787c129`. Issue #34 records it at rev 196, repinned after PR #689 (27 of 27); read the live embed before the write, because the pin you read is the rollback. Never rebase or force-push a branch holding a live pin; merge with a merge commit and pin the `main` commit.

1. Merge the PR (merge commit). Take the full 40-hex SHA of the `main` commit that contains `sports-live/magazine-signing.js`.
2. `python3 deploy/signing-day-magazine-20261202/make-loader.py <sha> > /tmp/signing-loader.html`. It prints the loader and, on stderr, its length and fingerprints, the bundle's size and sha256 at that commit, and the CDN check. If `cdn.jsdelivr.net` answers 403 (package size), re-run with `--host fastly.jsdelivr.net`.
3. `curl -sS <printed URL> | sha256sum` must equal the printed sha256.
4. GET embed `1dd74333`, save its live HTML as the rollback, then a guarded in-place PATCH at the current revision changing only `embedData.html`. No site publish. Leave the Game Center loader `bd00e5e4` as it is.
5. Verify live at 390 and 1366: `#gbm-magazine-page.pg[data-issue="2026-12-02-signing-day"]` once, the h1 "Florida's 2027 class signs", the count equal to the Signed rows, `data-sd-live` set to the feed's date (not `baked`), no overflow, no `#gbgc`.
6. **Rollback:** see `rollback/README.md`.

## Not done / limits
- No Wix writes, no sends, no posts, no comment on issue #34. The cover sync read Wix once, read-only (Blog v3 Query Posts), and nothing else.
- Nothing was read from the web for this build. The 4 p.m. press conference and "through Friday" lines are the brief's, attributed as the brief gave them; `recruits.json` itself still records the period's end date as unread from a primary source.
- `window.__GBM_MAG_EDITION__` (the homepage Magazine card) gets this edition's headline and no cover image, because there is none.
- Older editions' committed bundles other than Duke, FSU postgame and the weekly are already out of date against the build script on `main` (same with the unmodified script); not touched here.
