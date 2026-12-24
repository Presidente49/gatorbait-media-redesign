# Roster / schedule anchor: scroll once, no jumping (Dec. 2, 2026)

Status: **prepared on a branch, nothing written to Wix.** For Jarvis (single production writer). Found by the page-transition work, root cause 3 in `deploy/site-transition/README.md`.

## Problem

Menu and footer links "Scores & Schedule" and "Roster" open `/post/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play#schedule` and `#roster`. On that route the roster widget (`72b6a528`, `sports-live/roster-widget.js`) hides the native post and mounts `main#gbm-rosterpage`. The Reference Desk embed adds `#gbm-sched` above it after ESPN answers. Four things then each scrolled or shifted the page on their own:

1. **Links embed `360c9265` `jump()`** scrolled to the *native* `#schedule` / `#roster` headings (hidden a moment later), then again each time its observer re-ran. This also gave those hidden headings the ids, which made Chrome's own fragment scroll go to y≈1025.
2. **Reference Desk `4e41f692` `go()`** scrolled once the schedule was inserted, and again on `hashchange` and link clicks (350 ms late).
3. **Wix's anchor scroll** ran about 9 to 11 s after load (smooth `window.scrollTo`, 15+ calls) and moved the page again.
4. **Layout shifts:** the schedule block (700 to 790 px) was inserted *above* the already-visible roster (CLS ~0.44 at 1366), and the widget moves the Wix site container below the 13,000 px roster, so `#bgLayers_pageBackground_*` jumped (CLS ~0.9 to 1.0 at both widths).

Baseline at 390 / `#schedule`: 5 `scrollIntoView` plus 14 `scrollTo` calls, CLS 1.002, and the page ends with the "2026 Schedule & Results" heading hidden under the sticky phone header.

## The change (two embeds, deployed together)

`make.mjs` derives both candidates from the exact live bodies with exact-match replacements (each must match once). Nothing else in either body changes.

**`4e41f692` Reference Desk, v2 (11,179 chars, under the 15,000 cap)** is now the single owner of the anchor:
- Waits until the schedule has data (or ESPN failed, or 7 s), the target's position has not moved for 250 ms and fonts are not loading, then calls `scrollIntoView` **once**. `#schedule` lands on the visible heading with its existing 100 px scroll margin (below the phone header). `#roster` lands on the roster, `#gbm-opp` on the opponent block.
- Swallows programmatic `window.scrollTo`/`scroll` on this route for 30 s from load, only when the URL has one of the three hashes. That is Wix's late anchor scroll. Any trusted click lifts the guard, and wheel/touch-move/arrow keys also stop our own scroll, so a visitor is never fought. The wrapper is installed only when such a hash is present (same idea as the existing stats scroll guard `cae47218`).
- Inserts a same-height placeholder `#gbm-sched` the moment the roster mounts (MutationObserver on `body` children, roster routes only, stops after 20 s), so ESPN's answer fills it in without pushing the roster down. If ESPN fails (5 errors or 8 s) the placeholder is removed.
- Stores the real block height per viewport width in `localStorage['gbm-sched-h']` after each render. Link clicks and `hashchange` go through the same single `scrollIntoView` (no 350 ms delay).
- Hides `#BACKGROUND_GROUP` when `#gbm-rosterpage` exists. Its colour (244,246,250) equals `<body>`, so nothing visible changes; this removes the CLS-1 background shift.
- Defensive: puts `#gbm-sched` back directly above `#gbm-rosterpage` if a roster remount reorders them.

**`360c9265` Roster/Schedule links, v7 (7,695 chars):**
- `jump()` does nothing when the roster page owns the route (`window.__GBMR_LOADER__` or `#gbm-rosterpage`), and never scrolls to a hidden element. The native fallback is unchanged if the roster loader is absent.
- Does not give ids to native headings inside `#SITE_PAGES` when the loader is present (they are hidden; the ids drew Chrome's own early fragment scroll). The visible schedule heading still gets `id="schedule"`.
- Reserves the schedule's space in the head (CSS only): `#gbm-rosterpage` gets a top margin equal to today's block (700 px; 730 at ≤420 px, 765 at ≤375, 785 at ≤340, or the stored real height) until `#gbm-sched` exists. This is in the head embed because the roster can mount before the body-end embed runs (seen in tests). A 12 s safety lifts it if no schedule ever appears.

Refresh the reserve constants (`--gbm-sched-h`, at the top of `360c9265-v7.html`'s style) if the schedule grows (bowl row, "Next:" line). A wrong value only causes a small one-time shift; the stored height fixes it on return visits.

## Test results (Chromium, live post with only these two embed bodies swapped by a Playwright route; no Wix writes)

`probe.mjs` wraps `Element.prototype.scrollIntoView`, `scrollTo`, `scroll`, `scrollBy`, records `layout-shift` entries and samples the anchor every 100 ms for 14 s. Raw JSON is in `out/`. "After" is two full runs (A and B) with identical results.

| Case | Scroll calls before → after | CLS before → after | Anchor drift after the scroll |
|---|---|---|---|
| 390 `#schedule` | 5 + 14 → **1** | 1.002 → **0.003** | 0 px |
| 390 `#roster` | 5 → **1** | 1.003 → **0.003** | 0 px |
| 1366 `#schedule` | 4 + 24 → **1** | 1.000 → **0** | 0 px |
| 1366 `#roster` | 5 → **1** | 1.004 → **0** | 0 px |
| 1366 no hash (plain `/post/...`) | n/a | 1.31 → **0** | n/a |
| 390 no hash | n/a | n/a → 0.003 | n/a |

The 0.003 at 390 is a header shift in `.gbm-ms-*`, unrelated. The scroll lands at about 3.5 to 5.5 s (it waits for ESPN, then 250 ms of stable layout). `flows.mjs` (1366 and 390): a plain load makes no scroll; clicking an in-page `#roster` or `#schedule` link makes one `scrollIntoView` (baseline: 3 to 25 calls); a wheel scroll and a later `scrollTo(0,0)` still work.

Partial deploys (`links-only`, `ref-only` in `out/`) are safe but do not fix it: with only `360c9265`, Wix's late scroll and the bg shift remain; with only `4e41f692`, the old native jumps remain. Deploy both.

**Not tested:** WebKit/Safari (not installed in this sandbox, and Safari has no layout-shift API), the Wix mobile app, slow phones. Please check on an iPhone after deploy.

## Deploy (Jarvis): two guarded in-place PATCHes

Site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`. Read on Dec. 2, 2026 (read-only GET). Apply both, in either order. Custom embeds apply on save; no publish needed.

For each embed: GET `https://www.wixapis.com/embeds/v1/custom-embeds/<id>`; proceed only if every field below matches `embedData.html` exactly as returned (no trim, UTF-16 units). Otherwise stop and re-read; do not PATCH from this README. Then PATCH with `revision` = the revision read, `embedData.html` = the candidate file verbatim, `embedData.category` re-sent as read (`ESSENTIAL`), and `position`, `loadOnce`, `enabled` unchanged.

| | `360c9265-3d33-4c5f-99d3-71ac79d011aa` | `4e41f692-8f37-4ef5-b2ec-7771f0b29f93` |
|---|---|---|
| Name | GBM - Permanent Football Roster and Schedule Links | GBM - Reference Desk: schedule + next-opponent roster v1 |
| Expected now | rev **6**, HEAD, loadOnce true, enabled | rev **2**, BODY_END, loadOnce true, enabled |
| Live length / djb2 (hex) / djb2xor | 6888 / `a925989` / 2448027605 | 8189 / `c2440d4b` / 3671837911 |
| Live sha256 | `a0b3a1b5f763440f6b24de7e61a6377f8a7e5f4241451505385b2a1298db9c1e` | `2afde59a79a124967d39a03d0fcf97850712a591d9ea1d164161a64cdb63a007` |
| Rollback copy | `360c9265-live.html` | `4e41f692-live.html` |
| Candidate | `360c9265-v7.html` | `4e41f692-v2.html` |
| Candidate length / djb2 / djb2xor | 7695 / `1c3dcf38` / 2662848876 | 11179 / `1ded6ab9` / 3921090641 |
| Candidate sha256 | `c3d741a79211a59c00fd22ec63c46b28dd5cec125ed88816c46188d916c4bddd` | `7952d590a975215ef3fec70d95120eceaed1c545ba1e59a3919072cbd415e8a2` |

(djb2: `h=5381; h=h*33+c`, 32-bit unsigned, hex. djb2xor: `h=(h*33)^c`, decimal.) Guard strings: `360c9265 rev6 len6888 djb2 a925989` and `4e41f692 rev2 len8189 djb2 c2440d4b`.

Verify after each PATCH: GET shows revision +1 and the candidate length/djb2. Then, with `?cb=<n>` on a phone first and at 1366, open `…/post/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play#schedule` and `#roster` from the menu and the footer:
- The page shows the roster title area, then moves **once** to the anchor and stays (watch for a second move around 9 to 11 s: there should be none).
- Plain `/roster`: no push-down when the schedule appears.
- Homepage, Magazine and article pages unchanged; the homepage "Know the Gators" card still links to both anchors.
- Rerun the probe against live (`node probe.mjs out/live.json 390 schedule`).

## Rollback

PATCH each embed at its then-current revision with its `*-live.html` body (re-send category as read). Disabling `4e41f692` removes the schedule and opponent blocks entirely, so restore rather than disable. The roster page keeps working with either one rolled back.

## Noticed, not changed

- `4e41f692` never refreshes the schedule after its first render: `data-t` is compared with `D.st`, which is never set. The README's "refreshes every five minutes" is not true today. Results added after a visitor loads the page need a reload.
- The roster widget can still show a small intermittent shift (~0.26 at 1366, `.r-avail`/`.r-list`) when Barlow loads late and the roster hero is in view. That is inside the pinned bundle (`16df2e79`), not these embeds. The bundle's embedded snapshot matches the live feed (`updated` 2026-11-27T12:12:42Z), so it is not a remount.
- The native post (`aeb4f5a5`) still carries its own copy of the schedule (hidden on this route); its table needs a hand refresh after each game.

## Files

`make.mjs` (builds candidates; run `node make.mjs`), `probe.mjs` (anchor probe; `node probe.mjs <out.json> <390|1366> <schedule|roster|""> [swap.json]`), `run-matrix.sh`, `flows.mjs`, `bg.mjs` (shows the bg layer moving), `swap.json`, `out/` (evidence), `*-live.html` (rollback), `*-v7.html` / `*-v2.html` (candidates).
