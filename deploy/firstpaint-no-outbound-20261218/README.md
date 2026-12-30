# First-paint guard: no outside font preloads, Dec. 18, 2026

Embed `0e55ea65-0080-4fbc-8b3d-3bd8b24ff71a` (GBM - First-paint guard v1, HEAD, enabled, all pages). Brenden, Dec. 18: nothing leaves the site.

- **Before (rev 1):** five font preloads, three from the npm Fontsource package on jsDelivr and two from fonts.gstatic.com. `rollback-rev1.html`, 2,760 chars.
- **After (rev 2):** one preload of our own `assets/weather/Barlow-700.woff2` from jsDelivr pinned to main `795ad4be4b8870b96984cea73717dcf9b5c6bb08` (the file the Native Font Fix serves). `new.html`, 2,185 chars. Feed hold script, label colors and UF accent CSS unchanged.
- PATCH in place at rev 1, category `ESSENTIAL` re-sent from the same GET, no site publish.
- **Verified:** `tools/check-no-outbound-links.mjs` 0 findings; font file 200 with CORS open; live home and blog HTML carry zero `fonts.gstatic.com`; 390 and 1366 homepage screenshots render normally.
- **Rollback:** PATCH the embed with `rollback-rev1.html` as `embedData.html`, current revision, `ESSENTIAL`.
- **Not mine:** other embeds still reference `cdn.jsdelivr.net/npm/@fontsource` (Barlow Condensed): the page loaders with `gbm-np-hold`, "GB Broadcast" and the dynamic font-face builder. Owners please take them; there is no self-hosted Barlow Condensed file in the repo yet.
