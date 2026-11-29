# Florida at Florida State postgame edition, Nov. 27, 2026 (ESPN event 401856759)

A generator for the postgame Magazine edition, built before the game ended and tested on a finished game. It uses the existing
`layout: "postgame"` renderer and skin (`sports-live/src/magazine-postgame.{js,css}`), unchanged: this folder adds only data and
tooling. **Nothing here touches Wix, sends mail or posts.** The scripts write local files; Jarvis patches the Wix embed himself.

ESPN supplies everything that is a fact: teams, scores, rank, records, line score, scoring plays (AP style), team stats, box score,
leaders, the "by the numbers" tiles and the win-probability chart (ESPN's series is the **home** team's chance, so it is flipped
when Florida, abbreviation `FLA`, is the away team, as it is today). You write only the copy file.

## After the final whistle (from the repository root, on branch `jarvis/fsu-postgame-magazine-20261127`)

```sh
cp deploy/magazine-2026/postgame-fsu/copy.example.json deploy/magazine-2026/postgame-fsu/copy.json   # then fill it in (see below)
python3 deploy/magazine-2026/postgame-fsu/build_issue.py --copy deploy/magazine-2026/postgame-fsu/copy.json
MAG_VARIANT=fsu-postgame node sports-live/build-magazine.mjs
```

1. `build_issue.py` fetches ESPN (site.web.api.espn.com, then site.api.espn.com) and **stops unless the game is Final**. It lists
   every problem at once and writes nothing until the copy and the numbers pass. Read its log: the scoring plays, the flow marks,
   the tiles, the record line and every `WARNING`. It writes `sports-live/magazine-issue-fsu-postgame.json`.
   Options: `--file summary.json` (a saved ESPN summary, no network), `--out PATH`, `--dry-run`, `--allow-live` (test build of a
   game still in progress; the log and the issue say NOT FINAL, never commit it), `--event ID`.
2. `build-magazine.mjs` writes `sports-live/magazine-fsu-postgame.js` and `sports-live/magazine-fsu-postgame-frame.html`, and stops
   if the bundle is over the postgame cap (212 KB = 217,088 bytes). The Vanderbilt-sized test issue left about 1.9 KB of headroom
   (the generator prints an estimate); if you hit the cap, shorten copy (fewer rows, shorter deks and quotes).
3. QA: `node deploy/magazine-2026/postgame-fsu/qa.mjs /tmp/fsupg-qa`, then look at `pm-390-*.png` and `pm-1366-*.png` (cover, final,
   each section, the win-probability chart). It checks 320/390/430/1366/1920 for overflow, missing sections, one h1, links, anchors,
   contrast, tap targets, the chart's line and one dot per mark, the signup, route unmount/remount and console errors. Photos are
   stand-ins in the container. The shared signup's "Privacy policy" link reads as low contrast (1.00); it is the shared component and
   is reported separately, not as a failure.
4. Commit the copy file and the three generated files (the CDN serves committed bytes only), push, then pin the loader:
   `git add deploy/magazine-2026/postgame-fsu/copy.json sports-live/magazine-issue-fsu-postgame.json sports-live/magazine-fsu-postgame.js sports-live/magazine-fsu-postgame-frame.html`
5. `python3 deploy/magazine-2026/postgame-fsu/make-loader.py "$(git rev-parse HEAD)" > /tmp/fsu-postgame-loader.html` prints the embed
   HTML (about 2,800 characters; the cap is 15,000) and, on stderr, its length, two fingerprints, the bundle's size and sha256 at that
   commit, and the CDN check command. It is the live Magazine loader (dark splash, eight-second fallback, `rollback-rev173.html`
   shape) with only the two pins (marker comment and script URL), the bundle name and the edition tag changed, and it refuses a
   commit that does not contain the bundle (`--no-git-check` skips that).
6. CDN check: `curl -sS <url from step 5> | sha256sum` must equal the printed sha256. `cdn.jsdelivr.net` has answered 403 "Package
   size exceeded 50 MB" for fresh commits of this repository (Oct. 28, Nov. 3): if it does, re-run step 5 with
   `--host fastly.jsdelivr.net` (or `gcore.jsdelivr.net`, or `rawcdn.githack.com`) and check the bytes on that host.
7. Jarvis: GET embed `1dd74333-ee02-40da-9c93-cf8fd787c129` first and save its live HTML as the rollback; guarded in-place PATCH at the
   current revision, changing only `embedData.html`; no site publish. Verify live at 390 and 1366: `#gbm-magazine-page.pm[data-issue]`
   once, the h1 is the cover title, the score chip reads Final, the chart is present, no overflow.
   `node sports-live/qa-magazine-cover.mjs --release --variant fsu-postgame --commit <sha>` also works but expects the
   `cdn.jsdelivr.net` bundle URL, so it flags a different `--host`.
   Live loader history for embed `1dd74333`: rev 179 pregame (`rollback-pregame-rev179.html`); rev 180 this postgame issue (pin `06eb341b`);
   rev 181 adds the cover-centering rule (`rollback-postgame-rev181.html`, the loader as it was before the columns update); rev 182 re-pins to
   `0667bc89` (Buddy Martin and Franz Beard columns, McCloud clip). `make-loader.py` now prints the rev 182 shape: it adds `COVER_RULE`
   (the Flower Power cover's focal point, 70% 38%), so a re-pin from the kit keeps the runner centered. Its output for `06eb341b` and `0667bc89`
   is byte-identical to rev 181 and rev 182 (djb2xor 445823576 and 1981443288).

## Editorial edition (Nov. 29): Buddy Martin lead

The issue sets `edition: "editorial"` (the generator writes it), so `build-magazine.mjs` bundles `sports-live/src/magazine-fsu-postgame.{js,css}` and drops the
postgame functions they replace (other postgame editions build as before). Page order: slim cover and scoreboard strip, `columns` (Buddy Martin's two columns, the
lead), the game story (`cover`, one medium card, display `headline` plus the real post title in `cover.tip`), `duo` (two cards side by side, `video: true` adds the play badge),
`coverage` (one-line rows), then a 6-tile By the Numbers strip, score by score, box score, game flow, up next. Optional item fields: `tip` (real post title, shown as the link title), `cta`, `video`.
No `teasers` or `lines` (the "Also inside" list is gone). The 6-tile strip is fixed in the generator (no yards bars).

Designed cover (Nov. 29, "Flowers in Flight"): optional `cover.art` `{id, width, height, title, alt, credit, wallpapers: [{label, id, width, height, file}]}`
(ids as `d3cfa5_<32 hex>~mv2.jpg`; it lives in `copy.json` too, so a regenerated issue keeps it). When present, the page opens with the finished art
whole (3:4 box, full width on phones, 560 px centered from 600 px, eager with `fetchpriority=high` and width/height set), nothing over it, a visually
hidden h1 (`title`), and one row "Download wallpaper: Phone · Desktop" (full-size static.wixstatic.com file with `?dn=<file>`, new tab). The scoreboard
strip follows unchanged except that it is no longer the h1. `qa.mjs` then checks the art box, the links and that no layout shift touches the cover,
and skips the story-above-the-fold check. `QA_ART_DIR=<dir>` serves `<dir>/<wix id>.jpg` in place of the stand-in so the screenshots show the real art.

Newsletter-magazine layout (Nov. 29, Brenden): the cover row holds an empty `#gbm-mag-promo-slot` (the sale embed appends its promo there; no promo copy
in the bundle; `:empty` hides it), the art, and "In this issue" (every story in page order, labelled by writer or, for staff pieces, rubric, then
"Game widgets" anchors in page order). From 1000 px the panel sits beside the art, top-aligned and centered with it; from 1200 px a filled slot
adds a left column (300 px, 320 px from 1600 px); below that the slot is full width above the art and the panel sits under the download row.
After the score strip: the game story (wide photo, drop cap), By the numbers, Buddy Martin's two columns as a mirrored spread, Score by score,
further column stories photo right, Game flow, the first two `duo` stories as a 2-up (Franz Beard, Road Warriors) and the rest photo left
(McCloud), Box score, the `coverage` rows with thumbnails, Up next. Every story carries its own photo (Wix srcset up to the native width,
width/height set, lazy, fixed CSS ratio boxes). Chris Spears is credited only on his `16b519_` uploads, so a photo's `credit` is now optional
in `build_issue.py`. This edition no longer bundles the pregame renderer or its live feed (a no-op `pgStop` stays for the shared unmount):
177,508 bytes, under the unchanged 212 KB cap. `qa.mjs` also checks the panel, the anchor landings, the block order, photos, credits, lazy
loading and fonts; `QA_SALE_EMBED=<embed html>` injects the sale embed and checks the promo lands in the slot (its own markup is reported).

Email signups (Nov. 29, "grow our email list"): a second, compact instance of the site's capture component sits right after the cover row
(phones: after the download row and the panel, before the score strip; desktop: a full-width slim white band). Same form (6babfee8, double
opt-in), same submission path and the same consent line as the Up next signup, which stays; it is tagged `magazine-top` and its ids carry
`-top`, so both forms work on one page. Its copy: "Free · Every game week", "Get the GatorBait Magazine and game alerts by email", "Sign me up".
A reader who already signed up sees no top band. `qa.mjs` checks both forms and, at 390 px, dry-runs the top one with every Wix call answered
locally (no contact is created). The "In this issue" rules use `--pm-cta` (#fa4616), the page's one sanctioned orange.

## The copy file (`copy.example.json` has every field with a placeholder and notes)

A `[REQUIRED ...]` or `[HEADLINE]`-style placeholder stops the build. A value that is exactly `[OPTIONAL ...]` is ignored, so leave
optional fields untouched. Keys starting with `_` are notes. Unknown top-level keys stop the build (typos).

| Required | Optional |
|---|---|
| `cover`: kicker, coverTitle (40), headline (200), dek (600), byline (80), cta (60), url (`/post/slug`), image {id, width, height, alt, credit} | `cover.teasers` (4 x 60), `cover.linesLabel`, `cover.lines` (6 x 80) |
| `next.title` (it also holds the email signup form, so keep it) | `next`: kicker, meta, note, pickem |
| | `columns`, `coverage` (each: kicker, title, dek, up to 12 rows; a section with no rows disappears from the page and the contents) |
| | `quotes` (up to 6, verbatim only; omit it and the section and its contents line disappear) |
| | `reference` (defaults to the four evergreen footer links), `credits` (default: built from the photo credits), `asOf` (added to the ESPN source line) |
| | `issue`, `final.extraMeta`, `sections.{damage,scoring,box,flow}` (heading text), `teamNames`, `scoreAbbr`, `set` (last resort, below) |

`set` overrides one finished value by dotted path (`"scoring.plays.3.play": "..."`); it is logged and then validated like everything
else. A number typed there is not from ESPN.

## Renderer gotchas the generator checks for you

- The renderer cuts text **silently** past its limits (listed in `copy.example.json`); the generator fails instead. Photo `alt` is cut
  at 200 characters **including** the credit, which is appended to the alt if missing. (The Vanderbilt issue has two alts of 213
  characters, so the credit at the end of those two is cut off in the alt attribute; the visible credit line is unaffected.)
- A photo needs the real pixel `width` and `height` (the frame's aspect ratio) and a Wix id `d3cfa5_` plus 32 hex characters; each id
  may be used once across cover, columns and coverage. Each article URL may appear once (one canonical URL, one primary home).
  Links must be site-relative or gatorbaitmedia.com. The cover photo is the only image the cover needs; columns and coverage rows
  may omit theirs.
- The win-probability chart is dropped whole if any point is outside 0 to 100 or there are fewer than 2; the generator also skips it
  with a warning when ESPN has under 20 points. Only Q1 to Q4 get quarter lines (overtime plays fall inside Q4; the line score gets
  an `OT` column).
- ESPN's record can lag the final: the generator cross-checks Florida's total record against the schedule and leaves the record line
  out (with a warning) rather than print a stale one. The conference record is shown only when the summary's record is current.
- House style is enforced: no em or en dashes, no curly quotes (straightened for you), no "Gator Country"; AP date and time forms
  are linted as warnings.
- Quotes: only what is read verbatim from a transcript or heard on a recording. None exist yet.

## Tested on

A saved ESPN summary of the finished Vanderbilt game (event 401856748, Florida 34, Vanderbilt 27, Florida home): the computed sections match the committed Vanderbilt issue
(line score, box rows, yards, win-probability series and quarter starts, final block, contents). Also with home/away swapped and the
series flipped (Florida away), and with the abbreviations swapped (Florida losing): the flow series equals Florida's perspective in
each case. The live game was built with `--allow-live` in the first quarter.
