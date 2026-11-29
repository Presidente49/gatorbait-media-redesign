# Florida Gators Recruiting Tracker (built Nov. 29, 2026; not deployed)

A recruiting tracker page for the Recruiting section. Nothing on Wix was created or changed to build it.

- Data: `recruiting/recruits.json` (45 rows read Nov. 29: 27 commitments and 7 targets for 2027, 3 commitments and 6 targets for 2028, 2 departures). Served by GitHub Pages; the page re-fetches it on load, so a merged data change shows without touching Wix.
- Rules: `skills/gatorbait-writer/references/RECRUITING-DESK.md`. Every ranking carries its service and read date, every row carries a source URL, Gator Country is never used, a verbal commitment is never shown as signed, and no private detail or photo is stored. `node tools/recruiting/validate.mjs` enforces this and the build refuses data that fails.
- Page: `sports-live/src/recruiting-tracker.js` and `.css`, built by `node tools/recruiting/build-recruiting.mjs` into `sports-live/recruiting-tracker.js` (ASCII only, snapshot inlined as the offline fallback, capped at 150,000 characters). The snapshot drops nulls, stars, working notes and the unconfirmed signing dates, so none of them can reach the page.
- Tests: `node --test tools/recruiting/test-recruiting.mjs` (a row without a source URL fails; a ranking without a service or read date fails; the bundle must be current).
- Preview: open `harness.html` here in a browser (`?keep=1` shows the mode that leaves the native page under the tracker).

## Updating the data

Edit `recruiting/recruits.json`: set `meta.asOf`, the row, its `ratings[].readDate` and `sources`, and `meta.counts`. Leave a field `null` when it was not read that day; the page omits it. `publicNote` is the only free text the page prints and may not carry a ranking. Set `meta.signingPeriod.start` and `end` only with a primary source in `sourceUrl`. Then rebuild, run the tests, open a PR.

## Host (recommended) and deploy steps

Wix has no API that creates a page, and `/recruiting` is a 404 today. Recommended host: the existing Recruiting section page, `/gatorbait-media-blogs/categories/gator-recruiting`. It is a native Wix page that returns HTTP 200, is indexable, is in the sitemap and is already the RECRUITING item in the site menu. The tracker draws above that page's story list (mode `keep`), so the newest recruiting stories follow it.

These steps are for the controller. None of them has been done.

1. Merge the PR. Take the merge commit SHA on `main`.
2. Check `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/sports-live/recruiting-tracker.js` returns 200.
3. Create one Wix custom embed from `loader.template.html` with both `__SHA__` replaced: name "GBM - Recruiting Tracker v1", position HEAD, `loadOnce` false, enabled. The loader is about 1,300 characters (limit 15,000).
4. List redirects first (115 exist; none starts at `/recruiting` or at the section path). Create one exact redirect: from `/recruiting` to `/gatorbait-media-blogs/categories/gator-recruiting`. No site publish is needed.
5. Verify at 390 and 1366 px: `/recruiting` answers 301 then 200, the tracker mounts under the site header, the story list follows it, `scrollWidth` equals `clientWidth`, and other section pages are unchanged.

Rollback: disable the embed and delete the redirect. The section page returns to what it is today.

## Other hosts considered

- A dedicated post (the way `/roster` redirects to a post): its own URL and title, but it needs a post published, which enters the news feed and may reach the blog-email automation; that needs its own check before anyone publishes one.
- A blank page added in the Wix Editor: the clean long-term answer; needs the Mac Editor, a full publish and the page SEO re-applied (Lesson 47).
- `/groups` beside the stats page: no. That address already carries two things, its title is "Community Groups", and the stats embed has 115 characters of room left.
- `/schedule`, `/home`, `/cart-page`: native and 200, but set to noindex. `/projects`, `/news-3`, `/event-list`: redirect away. `/blank`, `/events`: 200 with a 404 body.
