# Front page speed, Dec. 23, 2026

The lead photo waited about 7 seconds on a slow phone because the page fetched the story feed twice and only asked for the photo after its scripts ran.

| Embed | Live | Change | Rollback |
|---|---|---|---|
| 0e55ea65 | r7 | fetch the feed early, preload the lead photo (front page only) | `rollback/0e55ea65-r6.html` |
| 622d8ece | r80 | use that early feed once, then fetch as before | `rollback/622d8ece-r79.html` |
| 7ca45db7 | r8 | Magazine card background 290 KB to 32 KB | `rollback/7ca45db7-r7.html` |

Lab replay of a saved page (390px, 1.6 Mbps, 4x CPU, median of 4): largest paint 10.96 s to 7.32 s, first paint 3.14 s to 3.39 s. Real reader times are not measured yet. `ab.js` is the replay script. The live 622d8ece differs slightly from the tested file: it clears the early feed after one use and keeps the unused `gbgz-styles` block.

Next, not shipped:
- Move ten embeds the front page does not appear to need onto their own pages (about 0.4 s in the lab).
- Draw the page before DOMContentLoaded (about 4.0 s in the lab). It made the layout jump and added a stray email row, so that order needs fixing first.
