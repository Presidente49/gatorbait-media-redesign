# Desktop widths and homepage speed, Dec. 23, 2026

Brenden: "some pages seem to fill the screen and some pages are cropped" and "We got to speed it up on the homepage. and the magazine page."

## Live now

- `518e8bcf` r6: desktop pages (1,101 px and wider) share one 1,264 px column. Homepage, Latest, stories, shows, roster, schedule and section pages. Story pages lose the gray surround. Story headlines are 46 px on desktop and 24 to 30 px on phones.
- `0e55ea65` r9: the homepage draws as soon as its data arrives instead of waiting for the whole page.

Roll back by restoring the matching file in `rollback/` to that embed, with the current revision and category ESSENTIAL. No publish.

## Speed, Google PageSpeed phone test

| Page | Before | After |
|---|---|---|
| Homepage main content | 7.8 s | 8.4 s, then 8.0 s |
| Magazine main content | 8.9 s | 7.0 s, then 7.4 s |
| Magazine score | 51 | 38, then 31 |
| Magazine layout shift | not kept | 0.895 on the last run |

Local slow-phone tests had shown the homepage going from 9.0 s to between 5.6 and 8.0 s. **Google's test does not confirm a homepage gain.** The Magazine change (`1dd74333` r213) was rolled back the same afternoon; r214 matches `deploy/magazine-20261223/1dd74333-new.html`.

Google names the next two fixes: server response (about 1.9 s) and render-blocking files (about 0.9 s). Both come from the size of the Wix page, about 2.6 MB of HTML, so the next real gain is removing unused page content and unused Wix apps.

## Follow-up: menu text (518e8bcf r7)

The "Free email" text sat high in its box and "Store" printed at 16 px next to 13 px items. A menu rule in `gbm-nav-v2` with five placeholder IDs outranked ours. r7 uses a stronger selector, desktop only (1101 px and up). Rollback: `518e8bcf-r6.html`.

## Follow-up: desktop photo crops (518e8bcf r8)

At 1101 px and up the lead photo and the two "From the desk" photos show at 16:9. The old side box was 376x139, which cut off heads and headline art. Rollback: `518e8bcf-r7.html`.
