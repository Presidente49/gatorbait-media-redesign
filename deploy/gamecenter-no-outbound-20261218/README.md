# Game Center extras embed, no outside links, Dec. 18, 2026

Embed `fdf0a3e3-a260-45f3-a298-7820eeaddbef` (GBM - Game Center v1 extras, HEAD, **disabled**, ESSENTIAL). Brenden, Dec. 18: nothing leaves the site.

- **Before (rev 6):** 12,862 chars, sha256 `7434d17f...`. Six `target=_blank` anchors (ESPN gamecast, scoreboard, rankings, FloridaGators.com game center, thevarsitynetwork.com, ESPN headlines) and fetches to `site.web.api.espn.com` / `site.api.espn.com` for scoreboard, rankings and news. `rollback-rev6.html`.
- **After (rev 7):** 8,056 chars. Fetch loop, SEC scoreboard, rankings, news, ticker and "More Ways To Follow" removed. Field Tracker and the in-house Fan Board links (`/groups/...`) kept. `new.html`.
- No in-house replacement link added: `/football`, `/scores` and similar return 404 today. `/florida-football-stats` returns 200 but is not a live-game page.
- Embed left **disabled**; no site publish. Guard `tools/check-no-outbound-links.mjs`: 0 findings. JS parses and field/more run under a node stub.
- Not render-verified on the live site because the embed is disabled and nothing draws it. Re-enabling needs the game-center loader that calls `__GBM_GCX__` and a fresh matchup (it still says Florida vs Missouri).
- **Rollback:** PATCH `rollback-rev6.html` as `embedData.html` at the then-current revision, `ESSENTIAL`.
