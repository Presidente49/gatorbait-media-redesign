# Florida Gators Recruiting Tracker (built Nov. 29, 2026; not deployed)

A recruiting tracker page for the Recruiting section. Nothing on Wix was created or changed to build it.

- Data: `recruiting/recruits.json` (45 rows read Nov. 29: 27 commitments and 7 targets for 2027, 3 commitments and 6 targets for 2028, 2 departures). Served by GitHub Pages; the page re-fetches it on load, so a merged data change shows without touching Wix.
- Rules: [`skills/gatorbait-writer/references/RECRUITING-DESK.md`](../../skills/gatorbait-writer/references/RECRUITING-DESK.md), on main. Every ranking carries its service and read date, every row carries a source URL, Gator Country is never used, a verbal commitment is never shown as signed, and no private detail or photo is stored. `node tools/recruiting/validate.mjs` enforces this and the build refuses data that fails.
- Page: `sports-live/src/recruiting-tracker.js` and `.css`, built by `node tools/recruiting/build-recruiting.mjs` into `sports-live/recruiting-tracker.js` (ASCII only, snapshot inlined as the offline fallback, capped at 150,000 characters). The snapshot drops nulls, stars, working notes and the unconfirmed signing dates, so none of them can reach the page.
- Layout: compact, because it sits above the section's story list. The header and class summary show (class ranks with service and read date, counts by status, the signing-period line). Every list is a closed `<details>`: one per position group for 2027, then 2028 commitments, targets, departures, GatorBait stories, and sources and method. On wide screens offense and defense are separate stacks, so an open group moves only what is under it.
- Tests: `node --test tools/recruiting/test-recruiting.mjs` (a row without a source URL fails; a ranking without a service or read date fails; the bundle must be current).
- Browser check: `PLAYWRIGHT=/path/to/playwright node tools/recruiting/qa-recruiting.mjs [screenshotDir]`. It fails if the tracker is taller than 1,460 px at 390 (raised Dec. 1 for the "On the bubble" group, measured 1,442) or 670 px at 1366 (raised Nov. 29 from 1,170 and 626 for the Transfer Portal section, by its measured height; the section's first story now starts within about 1,830 and 1,144 px of the page top; see `deploy/transfer-portal-20261129/README.md`), if anything starts open, overflows, uses a font other than Barlow, or if opening a group moves anything except straight down under it. It opens and closes every group from the keyboard.
- Preview: open `harness.html` here in a browser (`?solo=1` shows the tracker as the whole page).

## Updating the data

Edit `recruiting/recruits.json`: set `meta.asOf`, the row, its `ratings[].readDate` and `sources`, and `meta.counts`. Leave a field `null` when it was not read that day; the page omits it. `publicNote` is the only free text the page prints and may not carry a ranking. Set `meta.signingPeriod.start` and `end` only with a primary source in `sourceUrl`. Credit the outlet that was read ("per SI"), not a reporter it cited. Then rebuild, run the tests, open a PR. A change that adds a position group or a class-rank tile changes the tracker's height: rerun the browser check and move the embed to the new commit.

## Host (decided by the controller, Nov. 29) and deploy steps

Wix has no API that creates a page, and `/recruiting` is a 404 today. Host: the existing Recruiting section page, `/gatorbait-media-blogs/categories/gator-recruiting`. It is a native Wix page that returns HTTP 200, is indexable, is in the sitemap and is already the RECRUITING item in the site menu. The tracker draws above that page's story list (mode `keep`), so the newest recruiting stories follow it. In this mode the section keeps its own page title and description.

These steps are for the controller. None of them has been done.

1. Merge the PR. Take the merge commit SHA on `main`.
2. Check `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/sports-live/recruiting-tracker.js` returns 200.
3. Create one Wix custom embed from `loader.template.html` with both `__SHA__` replaced: name "GBM - Recruiting Tracker v1", position HEAD, `loadOnce` false, enabled. The loader is about 1,700 characters (limit 15,000). It also starts the data fetch, and hides the story list only until the tracker is drawn above it, so nothing jumps.
4. List redirects first (115 exist; none starts at `/recruiting` or at the section path). Create one exact redirect: from `/recruiting` to `/gatorbait-media-blogs/categories/gator-recruiting`. No site publish is needed.
5. Verify at 390 and 1366 px: `/recruiting` answers 301 then 200, the tracker mounts under the site header with every group closed, the section's first story starts within about 1,600 px (phone) and 1,100 px (desktop) of the page top, `scrollWidth` equals `clientWidth`, and other section pages are unchanged.

Rollback: disable the embed and delete the redirect. The section page returns to what it is today.

## Other hosts considered

- A dedicated post (the way `/roster` redirects to a post): its own URL and title, but it needs a post published, which enters the news feed and may reach the blog-email automation; that needs its own check before anyone publishes one.
- A blank page added in the Wix Editor: the clean long-term answer; needs the Mac Editor, a full publish and the page SEO re-applied (Lesson 47).
- `/groups` beside the stats page: no. That address already carries two things, its title is "Community Groups", and the stats embed has 115 characters of room left.
- `/schedule`, `/home`, `/cart-page`: native and 200, but set to noindex. `/projects`, `/news-3`, `/event-list`: redirect away. `/blank`, `/events`: 200 with a 404 body.
