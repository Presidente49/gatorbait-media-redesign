# Story Light Header embed a689dfef: ESPN ticker removed (Dec. 18, 2026)

- Object: custom embed `a689dfef-6bfb-4c1d-b02c-d918bf0dc78b`, HEAD, enabled, ESSENTIAL.
- Live change: revision 9 to 10, one PATCH. Removed the score ticker bar (fetch of the ESPN scoreboard JSON) and the CSS that only styled it, including the 37 px top-margin reserve. Story header light theme, Barlow title rule and `gbm-story-hero-v1` unchanged.
- Files: `embed-after.html` (sent), `rollback-rev9.html` (rev 9, PATCH this back at the then-current revision with category ESSENTIAL).
- Guard: `node tools/check-no-outbound-links.mjs embed-after.html` returns 0 findings.
- Not in this object: the `gbm-lsb` live scores bar and the `gbm-gt-js` and `gbm-ref-v1` embeds still fetch ESPN.
