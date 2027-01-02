# Section pages and Find anything (v1)

Brenden approved both on Dec. 23, 2026.

- `section-pages.js`: photo header, page buttons, filters and story layout on seven category routes (Football, Basketball, Recruiting, Transfer Portal, Women's Basketball, Magazine, The Buddy Martin Show). Stories come from the page's own Wix data plus `/blog-feed.xml`. Each story has one topic, so the filters are writers only and a writer with no stories on the page has no chip. If anything fails, the page falls back to the plain Wix list.
- `find-anything.js`: site map and search panel. Opens from every existing Search link, sitewide, homepage included.
- `embed-*.html`: the two Wix embeds. `__PIN__` is the commit that holds the bundles.
- Edit `src/`, then run `node build.cjs` (needs terser and clean-css; point `./tb/node_modules` at an install).

Rollback: disable either embed. Each is independent and no other embed was edited.

## New look (Jan. 2, 2027, Football, Basketball, Recruiting and Transfer Portal)

Brenden approved it on Jan. 2. A section with `nb:1` in `S` uses `src/nb.css` and `drawNB()`; the others are untouched.

- `OPS`: one opener per section. The player steps out of the photo. It leads until a football story newer than `t` runs; then the newest story leads by itself. To set a new one, upload a field photo and a same-size cutout and change `u`, `t`, `bg`, `cut`, `alt`, `w` and `h`. Tune where it sits with `v`, and check 390, 820, 1024, 1440 and 1920 px so nothing touches the headline.
- `PH`: clean photos for stories whose covers have lettering. Without one, the whole cover shows uncropped.
- `SC`: the last result. It stops showing after `end`.

Rollback: set the embed's pin back to `fa3b83fa035f61db35d2fce74c21c959a83eb1d2`.
