# Section pages and Find anything (v1)

Brenden approved both on Dec. 23, 2026.

- `section-pages.js`: photo header, page buttons, filters and story layout on seven category routes (Football, Basketball, Recruiting, Transfer Portal, Women's Basketball, Magazine, The Buddy Martin Show). Stories come from the page's own Wix data plus `/blog-feed.xml`. Each story has one topic, so the filters are writers only and a writer with no stories on the page has no chip. If anything fails, the page falls back to the plain Wix list.
- `find-anything.js`: site map and search panel. Opens from every existing Search link, sitewide, homepage included.
- `embed-*.html`: the two Wix embeds. `__PIN__` is the commit that holds the bundles.
- Edit `src/`, then run `node build.cjs` (needs terser and clean-css; point `./tb/node_modules` at an install).

Rollback: disable either embed. Each is independent and no other embed was edited.

## New look (Football, Basketball, Recruiting, Transfer Portal), Jan. 2, 2027

Owner feedback that set it: no chunky type, no big gaps, no slabs of color, centered photos, easy reading, and email and subscribe spots in the flow.

- `nb:1` on a section in `S` turns it on. Styles: `src/nb.css`. Code: `drawNB`, `buildNB`.
- White page. Blue is for links and buttons, orange for the newest-story time and the live dot only.
- Order: lead story, second column, Latest rail with the free email form, last result, columns, All Access offer, more stories.
- The newest story leads by itself. Its cover is used unless `PH` names a clean photo: `[media id, alt text, focal point]`. Check the crop at 3:2 (lead) and 16:9 (everywhere else).
- The form posts to the same free-email form as the story-end ask. Test it with the network faked, never with a real address.
- The $69 offer ends by itself after Jan. 3 (`SALE`); the regular prices show after that.
- Rollback to the earlier blue opener: pin `fbab8be45a0586e0fcf05c3c46ecdd2576615bc6`.

