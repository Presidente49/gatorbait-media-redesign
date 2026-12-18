# Section modules, Dec. 18, 2026 (nothing live yet)

Built and verified on a local harness and end to end from jsDelivr (SRI on bundle and data passes on cdn, gcore and fastly). No Wix object was touched: the building session had no Wix write access.

To go live (Mac session / Jarvis):
1. Add three blank pages, no header content, same shell as other module pages: `/florida-mens-basketball-roster`, `/florida-womens-basketball-roster`, `/florida-gymnastics-roster`. Each needs a real page title and SEO description (the module sets `document.title` only).
2. Create one custom embed from `loader.live-candidate.html` (HEAD, loadOnce false, category ESSENTIAL, 2,224 chars, pinned to commit 1a9dd51b). Rollback: set the embed `enabled:false`; the pages return to blank.
3. Weekly: `tools/sections/sweep.sh`, merge, then `node tools/sections/make-loader.mjs <merge sha>` and one guarded PATCH of that embed.

Not used: the existing hub embeds (88f4438b men's, 57a3da8f women's, 1dc6f0b2 gymnastics). They carry Nov. 3 snapshots and floridagators.com links; leave them to the link-strip worker.
