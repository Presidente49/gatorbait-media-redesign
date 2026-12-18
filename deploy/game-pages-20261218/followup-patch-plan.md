# Follow-up patch plan: link results to the game page (do NOT apply in the game-pages pass)

Target URL form: `/florida-game?g=<ESPN game id>` (internal; ids are the `id` fields already in each feed). Each patch is a guarded PATCH at the then-current revision, category ESSENTIAL re-sent, fingerprint check, no site publish, with before/after copies in `deploy/game-pages-<date>/`. Do these only after the `/florida-game` page exists and a game-page embed is live. Edit hub files after PR #803 (no outbound links) merges; the strings below are the post-#803 text.

| Surface | Object | Change |
|---|---|---|
| Schedule rows | `sports-live/src/schedule.js` `rowHtml`: the result block (`s-res`, `W/L` + score) | Wrap the score in `<a class="s-recap" href="/florida-game?g=' + g.id + '">Box score</a>` for `g.st==='post'` or `'in'` and for the football bowl placeholder; keep Recap link. Rebuild with `tools/schedule/build-schedule.mjs --pin`, re-pin the schedule loader. Only for ids in `sports-live/game-data/index.json` (the module can fetch the index, or the refresh step can write `gp:1` into schedule-data rows). |
| Stats page | embed `756655cf` ("GBM - Florida Football Stats v1"), game log: after #803 each result is `<span aria-label=...>W 26</span>` | Replace that span with `<a href="/florida-game?g='+encodeURIComponent(g.id)+'">...</a>` (g.id is the ESPN id, same as before #803 `BOX+g.id`). |
| Show live strip | embed `79372d76` | #803 pointed the chip at `/gatorbait-media-blogs/categories/gator-football|gator-basketball`; change both `u=` and `a.href=` to `'/florida-game?g='+LS.id`. |
| Football hub | bundle `sport-hub-football.js` (`gamecast(id)`, "Follow on ESPN", "Box score on ESPN") | `gamecast = function(id){return '/florida-game?g='+encodeURIComponent(id)}`; labels "Game page" and "Box score". Same function in the gymnastics hub is not used (no game data). |
| Basketball hubs | `basketball-widget.js` (men's), `sport-hub-womens-basketball.js` | Same `gamecast(id)` replacement. |
| Home scoreboard | `home-scoreboard.js` Gamecast link | Same URL form. Homepage is under the baseline lock: do not touch without Jarvis. |
| Magazine / Muse issues | `magazine-*.js` "Box score" reference links | Replace with `/florida-game?g=<id>` text links only where an issue names a game; no change to PR #788/#798 branches. |

Order: schedule rows, stats page, hubs, show chip. Rollback is each patch's before copy. A live game's page is a snapshot (data is pinned), so during a live game the chip should keep opening the hub until the final is built.
