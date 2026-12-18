# GatorBait News newspaper front page (Dec. 18, 2026)

Page: `/gatorbait-media-blogs/categories/gatorbait-news` only. Every other `/gatorbait-media-blogs` route still runs the compact list.

- Widget source `sports-live/src/news-front.js`, built by `node sports-live/build-news-front.mjs` into `sports-live/news-front-widget.js` (prints the sha384 SRI value). Offline smoke test: `node deploy/news-front-page-20261218/smoke.mjs <feed.xml> <out-dir>`.
- Live embed `29d559b0` (GBM - News Wire Latest v1), HEAD, ESSENTIAL, loadOnce false: rev 10 (4,634 chars, djb2 `80014522`) to rev 16 (5,511 chars, djb2 `62c4b9b`). `embed.html` is the rev 16 text. The route branch loads the widget from jsDelivr pinned to commit `cb7355f` with SRI; any error, SRI failure or 3.5 s timeout falls back to the compact list (`all-news-compact-widget.js`, unchanged).
- Pin note: the commit is on branch `claude/news-front-page-20261218`, not yet on `main`. Merge the PR, then keep the pin (a merged commit stays fetchable) or re-pin to the merge SHA.
- Also changed: category `bfa28fde` SEO title, description (144 chars) and keyword terms (Wix Blog Update Category).
- Rollback: PATCH `29d559b0` to `rollback/29d559b0.rev10.html` (re-send ESSENTIAL, current revision); category: restore the old description "The daily GatorBait News roundup: ..." and empty `seoData.tags`.
- Data: `/blog-feed.xml` (20 newest) plus the native list on the page; thin sections (under 3) top up from their own category page, one at a time, skipped on save-data or 2G.
- Known limits: sections show only what the feed's 20 newest stories hold unless the top-up runs; More Gators News is hidden when empty.
