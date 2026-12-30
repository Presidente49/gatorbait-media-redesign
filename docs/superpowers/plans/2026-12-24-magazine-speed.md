# Magazine Speed Trial Plan

**Goal:** Show the /magazine cover sooner on a phone, with the page looking and reading the same.

**Architecture:** A local HTTPS server stands in for every host the page uses, so real browser networking applies and the live site is never contacted. Autoresearch changes one thing at a time and keeps only measured wins.

**Spec:** Brenden, Dec. 23, 2026: try Autoresearch on the magazine page test copy, then "Try them all" (the five projects in the reel).

## Global Constraints
- Test copy only. No Wix write, no site publish, no live pin change.
- Copy, links, photos and layout stay the same. Barlow only.
- Stop after 12 experiments or a wall.

## Review Focus
- Script blocked or slow: the page must still fall back after 8 seconds.
- Font arrives late: text stays readable and nothing jumps.
- Wide desktop: a bigger cover file is still chosen.
- Photos below the fold still load on scroll.
- In-site navigation to and from /magazine still mounts and unmounts.

## Tasks
- [ ] 1. Benchmark `autoresearch.sh`: 5 cold loads at 390 px, slow 4G, 4x CPU; print median LCP, FCP, CLS, bytes.
- [ ] 2. Checks `autoresearch.checks.sh`: deterministic build plus `deploy/magazine-20261223/qa.mjs` at five widths.
- [ ] 3. Run the loop on `sports-live/src/magazine-rulebook.{js,css}`, `sports-live/build-magazine.mjs`, `tools/magazine-speed/loader.html`, cover art.
- [ ] 4. Independent evaluator pass (cookbook evaluator pattern) on the winning diff.
- [ ] 5. Fresh before/after measurement and phone/desktop pictures.
