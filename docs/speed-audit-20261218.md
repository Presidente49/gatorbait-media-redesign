# Mobile speed audit, Dec. 18, 2026

Read-only audit plus two small live fixes. Worker: Claude Code performance worker for Jarvis. Scope and receipt: issue #34.

## Field data (Chrome UX Report, phones, Nov. 19 to Dec. 16)

LCP p75 **4.3 s (poor)**, INP 112 ms (good), CLS 0.01 (good). Site-wide, the tool reports no per-page field data.

## Lab runs, PageSpeed mobile (one run each, noisy), Dec. 18

| Page | Score | LCP | FCP | TBT | CLS | Biggest listed fixes |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 37 | 9.1 s | 4.5 s | 860 ms | 0.05 | JS execution 4.1 s, render-blocking 790 ms, images 462 KiB |
| Story (`/post/thoughts-of-the-day-december-16-2026`) | 31 | 7.8 s | 4.5 s | 1,769 ms | 0.002 | main thread 11.3 s, images 219 KiB, render-blocking 860 ms |
| `/magazine` | 51 | 11.3 s | 4.5 s | 298 ms | 0.009 | render-blocking 850 ms, JS 2.1 s, images 88 KiB |
| `/pricing-plans` | 11 | 19.6 s | 4.4 s | 1,219 ms | **0.715** | unused JS 478 KiB (Wix Pricing Plans chunks), cache lifetimes 208 KiB |

Not run: a category page and the GatorBait News category page. The PageSpeed tool allows 10 runs a day and the Dec. 18 allowance is spent; `/gatorbait-news` also returns 404 (the News category has another address). Run these next. The tool does not report the LCP element, so element names below come from the served HTML and the embed code, not from a trace.

## What every page carries (curl, Dec. 18)

- HTML is 2.58 to 2.71 MB uncompressed per page. 1.44 MB of it is the Wix `wix-viewer-model` JSON, and about 322,000 characters of that is our embed code: **42 enabled custom embeds, all `HEAD`, none with a `pageFilter`**, so route-specific code (stats, roster, staff, Buddy Martin show, four category hubs, scoreboard, weather, magazine loader) ships on every page and is parsed by every phone. 142 to 148 inline scripts per page.
- FCP is 4.4 to 4.5 s on all four pages, so the cost is shared, not page-specific. PageSpeed lists "Render-blocking requests, 790 to 860 ms" on every page.
- Font loads: Barlow from jsDelivr (fontsource preloads, repeated in 4 embeds and de-duplicated by the browser), two `fonts.gstatic.com` preloads, and one Google Fonts stylesheet (`5a1c5845`).
- Third-party origins: `cdn.jsdelivr.net` (many loaders), `rawcdn.githack.com` (one), `fonts.googleapis.com`, `fonts.gstatic.com`, `googletagmanager.com` (async), `browser.sentry-cdn.com` (Wix's own, async). ESPN, YouTube and `presidente49.github.io` are fetched only by route-specific code.
- Heavy embeds near the 15,000 cap: Sports Home `fdc2127a` 14,991, Post wide canvas `a5452619` 14,999, Post template `14a887e3` 14,983, Light Theme `c66d5b7f` 14,823, Header `7fee4de6` 14,815, Home Styles `1255a4cf` 14,900. 22 enabled embeds use a `MutationObserver` or `setInterval` (for example `79372d76`, `a689dfef`, `96ef5a04`, `756655cf`, `c4b41f6a`, `ca1267d3`, `4ac7e692`); each is a main-thread cost on every page.
- Story pages: the post cover is drawn by the Wix rich-content viewer, not an SSR `<img>`; only 450 px related-post thumbnails are in the HTML.

## Ranked fixes by expected LCP gain

Gains are estimates from PageSpeed's own "est. savings" and from the weight above; none is measured except where stated.

1. **Page-filter route-only embeds** (about 12 of the 42, roughly 90 to 120 KB of inline code per page, plus parse time on a 4.1 to 11.8 s main thread). Expected 0.3 to 1.0 s on LCP and most of the TBT. Needs a per-embed route check at 390 px, because several rely on `gbmroutechange` after SPA navigation. Controller call; not done.
2. **Render-blocking CSS** (est. 0.8 s on every page). The stylesheet links we inject are `site-shell.css` (`c66d5b7f`) and `story-front.css` (`ed872869`). Inline the above-the-fold part or load with preload and swap, and keep the first-paint guard. Risk: a flash of unstyled header (LESSONS first-paint items). Not done.
3. **`/pricing-plans`** (LCP 19.6 s, CLS 0.715, score 11). The Wix Pricing Plans widget loads about 478 KiB unused JS; CLS is a late shift. The Dec. 18 sale and member embeds on that page should be checked for a banner that is inserted after first paint. Best fixed in the Editor (fewer widgets, reserve height). Needs Editor.
4. **Homepage image delivery** (462 KiB) and client render from the feed. Under the Homepage Baseline Lock rules for the lead layout; not touched.
5. **Story images** (219 KiB, est. 0.9 s). Wix serves AVIF/WebP already; the saving is from oversized masters used as covers. The cover-gate tool should reject covers over about 1920 px wide. Content change, not a code change.
6. **Magazine** (LCP 9.9 to 11.3 s). Client-rendered bundle; keep the loader small (the loader is 3,020 chars, good) and preload the hero image in the bundle. Owned by the Magazine desk.
7. **Duplicate font preloads** across four embeds and a Google Fonts stylesheet that duplicates the self-hosted Barlow. Small. Drop the Google stylesheet only after confirming nothing needs its `unicode-range` subsets.

## Live changes made (both read back live, no site publish)

Both are in effect on the public pages: the new code is in the served HTML with no site publish.

| Embed | Rev | Change | Rollback |
| --- | --- | --- | --- |
| `5a1c5845` Native Font Fix | 1 to 2 | Google Fonts Barlow stylesheet now loads with `media="print"` and an onload swap, plus `<noscript>` fallback (585 to 758 chars) | `deploy/speed-20261218/5a1c5845-native-font-fix-rev1.html`, one guarded PATCH |
| `6e6854b7` Sitewide Light Skin | 2 to 3 | `site-light.js` (same pinned commit `c0d8607b`) now loads from `cdn.jsdelivr.net`, with `rawcdn.githack.com` as the `onerror` fallback (806 to 993 chars). Header hiding on story and inner pages waits on this script, so it no longer needs a third origin | `deploy/speed-20261218/6e6854b7-sitewide-light-skin-rev2.html` |

Bytes checked: SHA-256 starting `5cc0434b` on git, githack and jsDelivr (fastly host) for `site-light.js`.

## Before and after (lab, one run each; cache-busted after)

| Page | LCP before | LCP after | Render-blocking before | after |
| --- | --- | --- | --- | --- |
| `/` | 9.1 s | 9.2 s | 790 ms | 800 ms |
| Story | 7.8 s | 8.0 s | 860 ms | 840 ms |
| `/magazine` | 11.3 s | 9.9 s | 850 ms | 820 ms |

**No measurable change.** Differences are inside run-to-run noise (the tool says so; Magazine's 1.4 s drop is not credited). The Google Fonts stylesheet was not the main blocker. The two changes are harmless and reversible, and the githack removal saves one connection on story pages in the field, but they will not move the 4.3 s p75. The wins are items 1 and 2. Field data needs about 3 weeks to reflect any change (performance.md).

## Needs Brenden or the Editor

- Item 3 (Pricing Plans page) is an Editor change.
- Items 1 and 2 are controller decisions; each needs QA at 390 px on `/`, a story, `/magazine`, `/roster`, `/about` before and after.
- Run PageSpeed on a category page and the real GatorBait News page tomorrow when the tool resets.
