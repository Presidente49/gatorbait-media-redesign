# Section pages and Find anything (v1)

Brenden approved both on Dec. 23, 2026.

- `section-pages.js`: photo header, page buttons, filters and story layout on seven category routes (Football, Basketball, Recruiting, Transfer Portal, Women's Basketball, Magazine, The Buddy Martin Show). Stories come from the page's own Wix data plus `/blog-feed.xml`. Each story has one topic, so the filters are writers only and a writer with no stories on the page has no chip. If anything fails, the page falls back to the plain Wix list.
- `find-anything.js`: site map and search panel. Opens from every existing Search link, sitewide, homepage included.
- `embed-*.html`: the two Wix embeds. `__PIN__` is the commit that holds the bundles.
- Edit `src/`, then run `node build.cjs` (needs terser and clean-css; point `./tb/node_modules` at an install).

Rollback: disable either embed. Each is independent and no other embed was edited.
