# Gators Today live box (Dec. 12, 2026)

Custom embed `3d82f3f3-9327-402c-9650-e273968c4a44` ("GBM - Gators Today v1"), HEAD, ESSENTIAL, rev 1, 6,250 chars. Source: `embed.html`.

- Homepage only. Reads ESPN's public scoreboard feeds (`site.web.api.espn.com`) for every Florida game today (team id 57) across men's and women's basketball, football, volleyball, baseball, softball, soccer and lacrosse.
- Shows sport, opponent (with rank), venue, TV, score, clock or start time, and the ESPN Gamecast link when ESPN supplies one. Refreshes every 20 seconds. Removes itself when Florida has no game that day.
- Inserted above the Top 25 scoreboard (`#gbm-lsb`), falling back to `#gbm-live`.
- Note: `site.api.espn.com` failed CORS through the test proxy; `site.web.api.espn.com` works and is what the football board uses.
- Verified live at 390, 430 and 1366: box present, no horizontal scroll, not on /magazine.
- Rollback: disable or delete the embed.
