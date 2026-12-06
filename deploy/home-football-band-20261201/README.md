# On the football beat: homepage football band (CANDIDATE, Dec. 1, 2026)

Nothing here is live. No Wix write, no publish, no email, no social. Jarvis ships it with one loader pin change.

Why: Franz Beard's football column ("Signing Day eve") got no run on the front page on Duke night. Brenden asked for a small, separate football area pairing Franz's football column with Eddie Gilley's football story. Franz's Duke column ("The wait is over: No. 3 Gators host Duke tonight") stays the lead.

## Live owner (read-only check, Dec. 1 ~6:20 p.m. ET)

- Homepage story and presentation layer: embed `0c13f955-74bf-484c-abd9-359a5eef271b`, "GBM - Visible author bylines and distinct story photography", **rev 47**, enabled, HEAD, category ESSENTIAL, 788 characters, djb2 **2862516383**.
- Loader pin: jsDelivr `Presidente49/gatorbait-media-redesign@dc6ecddd7c04b9b7b9f4281d3d16813685fee86e/sports-live/broadcast-home-light.js`. That file on `main` is byte-identical to the pin (no later commit touches it), so this change builds on exactly what is live.
- Not the live path: `622d8ece` (rev 74, Home Code) renders the Gazette shell this module restyles; `fdc2127a`, `1255a4cf` and `96ef5a04` are shell, styles and backups. None of them change.
- The Magazine bundles are untouched: nothing under `sports-live/src/` changed, so no `build-magazine.mjs` rebuild is needed and the weekly bundle cap (`MAX_JS` 184 KB) is not in play. The only changed code file is `sports-live/broadcast-home-light.js` (115,266 to 120,855 bytes).

## What it does

A compact band, "On the football beat", between the lead (and next-game bar) and "Follow GatorBait". Two cards: thumbnail, headline, "By [writer] · Dec. 1". Two columns at 821 px and up; two stacked compact rows (112 px thumbnail) on phones. Barlow Condensed and Barlow only, orange `#FA4616`, blue `#0021A5`, navy `#0B1F4B`. "All football" links to `/gatorbait-media-blogs/category/gator-football` (HTTP 200; `/gator-football` is a 404).

Placement and why: right under the lead. It keeps football in the first screens without touching the lead or the order of the rundown. Below the Follow module or the rundown it would sit past the fold on a phone, which is the problem Franz named. It adds 224 px (1366) or 289 to 328 px (phones) between the lead and the next module; the lead itself does not move (checked by pixel rect against production).

### Picks (automatic)

Newest two feed posts tagged **Gator Football**, not tagged Gator Basketball or Gator Recruiting, published in the last 14 days, with a Wix photo, never the lead. Newest first (the house default; no writer grouping). Authors come from the feed's `dc:creator`:

| Post | Feed author | Feed categories | Feed date |
|---|---|---|---|
| 2026 Gator Football Predictions Exit Interview (`10dfddd9`) | Eddie Gilley | Gator Football | Dec. 1 11:15Z |
| Signing Day eve: Florida poised for its highest-ranked class since 2013 (`98ffcf9c`) | Franz Beard | Gator Football | Dec. 1 11:14Z |

Why the tag filter: the plain "newest two Football posts" today would be "Portal watch" (staff, Recruiting + Football) and "The ink is dry" (staff, Basketball + Football). Those are recruiting and basketball stories.

The Blog REST query for a second author check was refused by the tool permission prompt in this session, so authors were verified from the live public feed (`/blog-feed.xml`, `dc:creator`) instead. The homepage itself reads the same feed.

### Fallback when the feed is stale or down

`FBB.BAKED` holds the two stories above. It fills a missing pick only while it is under 14 days old (until Dec. 15), so the band shows on first paint, with the feed down, and when the feed has fewer than two fresh football posts. After Dec. 15 with no fresh football posts the band removes itself; it never shows old work. The baked and live cards are the same height, so nothing jumps when the feed answers.

### No repeats

The two band stories leave "Latest stories" and "More stories"; the rundown backfills from the next story so it keeps its 8 rows. A story that is the lead is never in the band.

## QA

`node deploy/home-football-band-20261201/qa.cjs` loads the real production page, serves the candidate file in place of the loader and a saved copy of the real feed (`fixtures/blog-feed-20261201.xml`), and compares each scenario with the unchanged production file (`fixtures/broadcast-home-light.baseline.js`) served the same way. Widths 320, 390, 430, 1366. Scenarios: live, slow feed (baked first paint, then live), feed down, clock moved past 14 days (band hides), a synthetic newer football column (band updates), a synthetic football lead (band does not repeat it). Checks: no page errors from our file, no horizontal overflow, lead path and rect identical to production, byline and date text, two different photos, thumbnails loaded, no repeat in rundown or More stories, rundown row count kept, layout shift not worse than production, band height identical between first paint and final. Results: `results.json`; screenshots in `shots/`.

Result: 252 of 252 checks pass (4 widths, 7 scenarios). On production today the band is below the first screen on both phone (about 1,120 px down) and desktop (about 1,060 px down), because the lead is tall; it is the first thing after the lead. Higher placement would displace the lead or the next-game bar.

Not verified: a physical iPhone, Safari, and the Wix app. Chromium only.

## Deploy (Jarvis, after merge; no site publish)

1. Merge the PR. Note the merge commit SHA (`<SHA>`, 40 hex). If squash-merged, pin the squash SHA, not the branch commit. Confirm jsDelivr serves it: `curl -sI https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/sports-live/broadcast-home-light.js` returns 200, and the body's SHA-256 matches `git show <SHA>:sports-live/broadcast-home-light.js` (jsDelivr can lag a minute or two).
2. Claim embed `0c13f955` in #34. Read it: `GET https://www.wixapis.com/embeds/v1/custom-embeds/0c13f955-74bf-484c-abd9-359a5eef271b`. Abort unless **revision is "47"**, `enabled` is true, `html.length` is 788 and its djb2 hash is **2862516383** (the fingerprint of the loader pinned to `dc6ecddd`). If the revision moved, re-read and rebase the change on what is live.
3. Build the new html: replace the 40-hex SHA in both places (the `src=` comment and the jsDelivr URL) with `<SHA>`. Length stays 788. Nothing else changes.
4. PATCH the same embed in place at revision 47, re-sending what the GET returned (`name`, `enabled`, `loadOnce`, `position`, and `pageFilter` if present) with `embedData: { category: "ESSENTIAL", html: <new html> }`. One call; no other embed.
5. Verify without a publish first: load `https://www.gatorbaitmedia.com/?cb=<ts>` at 320, 390, 430 and 1366 and check the loader pin, the band (two cards, Eddie Gilley then Franz Beard), the lead (Franz's Duke column), no overflow. Only if the live site still serves the old pin after a few minutes, decide on a publish separately (publishing pushes all saved Editor drafts; it is not part of this change).
6. Record the new revision, the pin and the evidence in #34.

## Rollback

PATCH embed `0c13f955` back to the loader pinned at `dc6ecddd7c04b9b7b9f4281d3d16813685fee86e` (same 788 characters, `src=` comment included), category ESSENTIAL, at the then-current revision. The pre-change html is in the Wix revision history and reproduced by swapping the SHA back. One PATCH, no data to undo.

## Risks

- Photo credit is not shown on the band cards (same as "More stories"); the stories' own pages carry it.
- If a football column becomes the lead, the band skips it and takes the next two football posts.
- Portal Watch and Recruiting Notebook share one cover photo in the existing rundown (pre-existing; not changed here).
- Order is by date, newest first: Eddie (11:15) shows before Franz (11:14). Swapping them means a hard-coded order; I did not add one.
- The two covers are different Wix files but near-identical pictures (same press-conference frame). The Oct. 28 rule says compare pictures, not ids. The fix is a new cover on one post, not code.
