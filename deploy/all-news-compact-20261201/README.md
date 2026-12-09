# All News compact list (CANDIDATE, Dec. 1, 2026). Not deployed.

Brenden: the All News page (`/gatorbait-media-blogs`) is "so flat". He wants more stories visible, smaller pictures, text beside the thumbnail, and easy for Google. This is a candidate only. No Wix write, no publish, no email was done to build it.

## What renders the page today (read live, Dec. 1, 2026 ~5:20 p.m. ET)

| Embed | Name | Rev | Chars | Enabled | Role |
|---|---|---|---|---|---|
| `29d559b0-ae91-49cf-881a-83964e744a89` | GBM - News Wire Latest v1 | **6** | 4,205 | yes | **Renders the page.** Loader pinned to `be82af45` (`news-paper-widget.js`). djb2 `5f41835e`. |
| `53e15504-76c9-4551-90fe-4defe7cad84d` | GBM - Latest page v1 | 14 | 13,818 | **no** | Old layout. Disabled. The BROADCAST-ROLLOUT note that names it is stale. |
| `602fb362-3917-4e42-9128-57af3a504ef3` | GBM - Sports Feed Cards v11 | 18 | 14,198 | yes | Styles the native Wix feed, which News Wire hides. Not touched. |
| `54eedbe3-d73c-43d8-9ea3-81967ce113fa` | GBM - Latest Feed v1 | 5 | 4,437 | no | Older loader. Disabled. |
| `c4b41f6a-...` | Section nav + SEO v1 | 4 | 14,988 | yes | Emits ItemList JSON-LD only when `#gbm-lp` exists (it does not under News Wire), so no duplicate markup. |
| `88f4438b`, `c193642f`, `57a3da8f`, `1dc6f0b2` | Category hubs | | | yes | Insert above `#gbm-np`. The candidate keeps the `#gbm-np` id and the `gbm-np-*` classes and `__GBM_NP_*` flags, so they keep working. |

Live page, same pass: title "Latest Florida Gators News & Analysis | GatorBait Media", canonical, meta description and `rel=next` are native and unchanged. The only JSON-LD is the NewsMediaOrganization; there is **no ItemList today**. 407 pages of 12 stories. The RSS feed (`/blog-feed.xml`) holds only the newest 20.

## What changed

New widget, same embed. Nothing in News Wire's source or bundle is edited, so rollback is exact.

- `sports-live/src/all-news-compact.js` is the source; `sports-live/build-all-news-compact.mjs` builds `sports-live/all-news-compact-widget.js` (no dependencies) and `loader.html`.
- Rows: 96 px (320) / 108 px (390-699) / 120 px (700+) 4:3 thumbnail on the left, orange topic kicker, headline as `<h2>`, one-to-two-line excerpt, byline, AP-style time and read time wrapping beside and under the thumbnail. Two columns at 1024 px and up.
- 48 stories on the first view (the 20 from the feed at once, then native pages 2 to 4 in the background, capped at 50). "Older stories" is a real link to the next native page, followed by real page-number links and "Last (407)". Phones on data saver or 3G keep the 20 and the link.
- One `<h1>` ("Latest Florida Gators News", or the section name). The native Wix h1 stays inside the inert, hidden native list.
- Crawl: every story is `<article><h2><a href="/post/...">`; `<time datetime>` where the time is exact (the newest 20, and older stories with a printed date); ItemList + BreadcrumbList JSON-LD rebuilt from the stories on screen; stretched-link rows with one link per story; thumbnails have width/height, real alt text where Wix has it (empty alt where it does not, never a made-up one) and `loading="lazy"` after the first four.
- Same failure behavior as News Wire: the native list stays in the DOM (inert) and comes back if the bundle, the feed or the mount point fails (the loader's 5-second failsafe).

Known limits, by design: excerpts exist only for the newest 20 (the feed carries them; the native list does not), and older stories show their printed date or "N days ago". A static ItemList in the embed is not possible; JSON-LD is added by script after load, which Google renders.

## Candidate pin (this PR)

`loader.html` is pinned to commit `007a0b470a4c907333e5d79385088cf3c8c11c66` (the source commit on the PR branch; `verify-pin.mjs` confirmed jsDelivr serves the committed bundle there). 4,481 characters, djb2 `65727834`. If the PR is squash-merged, re-pin to the main commit as in step 1 below; the loader fingerprint changes with the pin.

## Deploy (Jarvis, one writer)

Claim in #34 first. Not during a game window. This is one embed, no site publish.

1. **Pin.** After this PR is merged, take the main commit that contains `sports-live/all-news-compact-widget.js`: `SRC=$(git rev-parse origin/main)`. Do not rely on a squashed branch SHA. Run `node sports-live/build-all-news-compact.mjs --pin $SRC` (rewrites `loader.html` and `PIN`), then `node deploy/all-news-compact-20261201/qa/verify-pin.mjs $SRC`. It must print `OK` (jsDelivr serves the committed bundle at that SHA) and the loader length and djb2. Commit the pin change (docs/data-only) or send `loader.html` from the working tree.
2. **Read.** `GET https://www.wixapis.com/embeds/v1/custom-embeds?paging.limit=100`, find `29d559b0-ae91-49cf-881a-83964e744a89`. Confirm `revision` (6 at this read), length 4205 and djb2 `5f41835e` (compute `h=5381; h=((h<<5)+h+code)|0` per character, hex of `h>>>0`). If anything differs, stop and diff against `rollback/29d559b0.rev6.html`.
3. **Check size.** `loader.html` is about 4.5k characters (limit 15,000).
4. **PATCH.** `PATCH https://www.wixapis.com/embeds/v1/custom-embeds/29d559b0-ae91-49cf-881a-83964e744a89` with `{"customEmbed":{"id":"29d559b0-ae91-49cf-881a-83964e744a89","revision":"<current from step 2>","name":"GBM - News Wire Latest v1","enabled":true,"loadOnce":false,"position":"HEAD","embedData":{"category":"ESSENTIAL","html":"<contents of loader.html>"}}}`. Optionally rename to "GBM - All News compact v1" in the same call; if so, keep the old name in the #34 receipt. No other embed changes. No publish.
5. **Fingerprint.** GET it again: `revision` is 7, length equals `loader.html`, djb2 equals the value `verify-pin.mjs` printed.
6. **Live check** with `live-shots.yml` (path `/gatorbait-media-blogs?cb=<number>`, selector `#gbm-np`, widths `320,390,430,1366`), and view-source for `#gbm-np`, one `<h1>`, `application/ld+json` with `ItemList` after load. Also load `/gatorbait-media-blogs/page/3`, `/gatorbait-media-blogs/categories/gator-football` and `/gatorbait-media-blogs/categories/gator-basketball` (hub above the list). Brenden stopped live browser runs today; use the workflow, not a browser session, unless he says otherwise.
7. **Record** a #34 comment: revisions 6 to 7, fingerprints, run id, rollback line.

## Rollback (one step)

PATCH the same embed with `rollback/29d559b0.rev6.html` verbatim (4,205 chars, djb2 `5f41835e`), the current `revision`, `embedData.category` `ESSENTIAL`. That restores News Wire exactly, still pinned to `be82af45`. The revision becomes 8; the fingerprint after rollback must be `5f41835e` again. If the whole embed misbehaves and a faster stop is needed, disable it (re-send ESSENTIAL): the page then shows the native Wix list. Nothing else was changed, so nothing else needs reverting.

## QA

`NODE_PATH=/opt/node-tools/node_modules node deploy/all-news-compact-20261201/qa/qa.mjs --baseline [--refresh] [--out <dir>] [--cache <dir>]`

Local stand-in page with the real loader, the live Wix list markup (`qa/fixtures/`, pulled from the public site at the time in `meta.json`) and the real feed. Checks at 320, 390, 430 and 1366 px (device scale factor 1): no horizontal overflow, exactly one visible h1, 30 to 50 stories each with one h2 and one `/post/` link, thumbnail 96 to 120 px with text beside it, width/height/alt on every image, lazy loading after the fold, every image loads, ItemList equals the visible stories in order, `<time datetime>` valid, no duplicate ids, Barlow only, text contrast at least 4.5:1, tap targets, layout shift under 0.1, page and category routes, and the fallback to the native list when the bundle 404s or the feed returns 503. `--baseline` renders the News Wire build live today in the same stand-in for a before/after count. Nothing here contacts Wix or loads the live site in a browser.
