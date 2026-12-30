# Native Font Fix v1 self-hosted, Dec. 18, 2026

Embed `5a1c5845-c7b5-494b-a7c0-c61d780a5b54` (GBM - Native Font Fix v1, HEAD, enabled, all pages). Brenden, Dec. 18: nothing leaves the site.

- **Before (rev 2):** the Barlow rule plus a `fonts.googleapis.com` stylesheet link and its noscript twin. `rollback-rev2.html`, 758 chars, djb2 `57a855f5`.
- **After (rev 3):** same Barlow rule, Google links removed, three `@font-face` rules (400, 500, 700, `font-display:swap`) loading our own `assets/weather/Barlow-*.woff2` from jsDelivr pinned to main commit `795ad4be4b8870b96984cea73717dcf9b5c6bb08`. `new.html`, 1,217 chars, djb2 `a43edb89`. Weight 600 resolves to the 700 face.
- PATCH in place at rev 2, category `ESSENTIAL` re-sent from the same GET, no site publish.
- **Verified:** `tools/check-no-outbound-links.mjs` 0 findings; jsDelivr serves all three files 200 with `access-control-allow-origin: *`; live home and blog HTML carry the new rules and zero `fonts.googleapis.com`; 390 and 1366 screenshots render Barlow, cookie banner included.
- **Rollback:** PATCH the embed with `rollback-rev2.html` as `embedData.html`, current revision, `ESSENTIAL`.
- Other loaders that still pull Google fonts, if any, are separate objects and were not touched.
