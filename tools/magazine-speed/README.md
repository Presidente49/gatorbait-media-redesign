# Magazine speed trial, Dec. 24, 2026 (released the same day: loader embed `1dd74333` rev 215, then the new edition in rev 216)

Goal: the /magazine cover ready sooner on a slow phone (390 px, slow 4G, 4x slower processor), same look and content.

| | Before | After |
|---|---|---|
| Phone, cover ready | 14.3 s | 6.4 s |
| Desktop on the same slow line | 6.0 s | 5.7 s |

These are lab numbers from a sealed copy. The two accidental loads below had the real cover file arriving at 8.3 s and the page drawing at about 9.7 s, so expect a smaller gain on the live page.

| Run | Change | Result |
|---|---|---|
| 1 | Baseline | 14,259 ms |
| 2 | High priority for the page code | dropped, 14,206 |
| 3 | Hold Wix's hidden blog-list photos while the magazine shows | **kept**, 7,988 |
| 4 | Page code from the connected host, cloned backup tag | failed checks: backup never ran |
| 5 | Same, backup built correctly | dropped, 8,169 |
| 6 | AVIF cover, WebP as backup | **kept**, 6,360 |
| 7 | Draw as soon as the container exists | dropped: 7,462, and the page jumped (CLS 0.73) |
| 8 | Run 2 again after run 3 | dropped, 6,484 |

An independent review then found two gaps (photos not held on a second visit; an old photo could be restored). Both are fixed and tested. Final re-measure: 6,347 ms.

Not tried: reserving 307 px above the magazine so run 7 would not jump. Most of that height is the $49 sale box, which ends Dec. 31.

**Incident:** the first draft of the benchmark relied on browser flags to stay local. They were ignored and the browser loaded the live /magazine page twice, analytics included. Nothing was written. `sealed.sh` now runs everything in a network with no route out and refuses to start if one exists.

Run: `BENCH_CACHE=<dir> SNAP=<saved page source> ./autoresearch.sh`, then `./autoresearch.checks.sh`. Fill the cache with `fill.sh`.
