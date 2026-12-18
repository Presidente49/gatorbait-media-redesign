# Speed pass, Nov. 29, 2026 (prepared, not live)

Brenden's stop order (Nov. 29) limits this pass to code and branch work: no Wix write was made.
Three guarded embed changes are ready for the controller. Each was tested against production by
rewriting the request in the browser (`measure.js`, `SWAP=` for jsDelivr pins, `DOCREPL=` for inline embed HTML).

## Lab baseline (live, medians of 3; phone 390x844, 4x CPU, 1.6 Mbps/150 ms; desktop 1366 unthrottled)

| Page | Phone LCP / CLS / TBT / KB | Desktop LCP / CLS / TBT / KB |
|---|---|---|
| / | 8.5 s / 0.048 / 2.18 s / 4,702 | 0.93 s / 0.234 / 223 ms / 4,235 |
| /magazine | 14.2 s / 0.060 / 1.55 s / 4,379 | 0.73 s / 0.002 / 69 ms / 3,855 |
| /post/florida-won-both-halves-at-florida-state | 6.8 s / 0.048 / 5.23 s / 3,602 | 0.71 s / 0.004 / 201 ms / 3,363 |
| /pricing-plans | 5.2 s / 0.700 / 1.16 s / 2,902 | 3.56 s / 0.113 / 51 ms / 2,663 |
| /gatorbait-media-blogs/categories/gator-recruiting | 2.5 s / 0.001 / 2.72 s / 3,160 | 0.97 s / 0.330 / 333 ms / 3,475 |

Raw: `before-summary.json`. Phone home LCP element is the Cyber Weekend band text (embed 6e7b2d79, expires Dec. 2);
desktop home CLS is the known boot race (static shell, then the renderer re-lays the lead) plus a 0.03 scoreboard shift.

## Ready to apply (one at a time; re-GET, assert revision + djb2 + exact old string, PATCH with category ESSENTIAL)

| Embed | Live rev | Live len / djb2 | Send | New len / djb2 | Tested effect |
|---|---|---|---|---|---|
| 0c13f955 home stories loader | 47 | 788 / 1651385239 | `0c13f955-v2.html` (pin dc6ecddd -> 20d3bb10) | 788 / 499350487 | with ca1267d3: phone 4,702 -> 4,360 KB, desktop 4,235 -> 3,789 KB; LCP/TBT/CLS within noise; screenshots identical |
| ca1267d3 Top 25 scoreboard loader | 5 | 1234 / 1589320174 | `ca1267d3-v2.html` (pin 90fc7f02 -> 20d3bb10) | 1234 / 2858472430 | logos 500 px PNG (37-59 KB) -> 44 px combiner (2 KB) |
| a689dfef story header + hero | 8 | 6607 / 2090884082 | `a689dfef-v2.html` (hero srcset 640/960/1400, enc_auto, fetchpriority high) | 6832 / 2505860370 | hero 236 KB JPEG -> 66 KB (phone) / 85 KB (desktop) AVIF; same crop; screenshots identical |

Bundle commit `20d3bb10262f672cae26884401c405606256e006` (branch `jarvis/speed-20261129`): sha256 on cdn and fastly
jsDelivr matches the repo for `sports-live/broadcast-home-light.js` (dcedd659...) and `sports-live/home-scoreboard.js` (dc7b0b1d...).
Keep the branch unrebased while a pin points at it (LESSONS 121).

Rollback: PATCH the matching `*-live.html` back at the then-current revision.
