# Gators Today live box (Dec. 12, 2026)

Custom embed `3d82f3f3-9327-402c-9650-e273968c4a44` ("GBM - Gators Today v1"), HEAD, ESSENTIAL, rev 1, 6,250 chars. Source: `embed.html`.

- Homepage only. Reads ESPN's public scoreboard feeds (`site.web.api.espn.com`) for every Florida game today (team id 57) across men's and women's basketball, football, volleyball, baseball, softball, soccer and lacrosse.
- Shows sport, opponent (with rank), venue, TV, score, clock or start time, and the ESPN Gamecast link when ESPN supplies one. Refreshes every 20 seconds. Removes itself when Florida has no game that day.
- Inserted above the Top 25 scoreboard (`#gbm-lsb`), falling back to `#gbm-live`.
- Note: `site.api.espn.com` failed CORS through the test proxy; `site.web.api.espn.com` works and is what the football board uses.
- Verified live at 390, 430 and 1366: box present, no horizontal scroll, not on /magazine.
- Rollback: disable or delete the embed.

## Same day: six-tab menu and footer link (embeds, no Editor)

The live top menu and footer are custom embeds, so the Dec. 10 "needs the Mac Editor" note in `deploy/site-layout-20261210/README.md` was wrong for items 1 and 2.

- Header `7fee4de6` rev 40 -> 41 (14,742 -> 14,707): menu array `M` was Front Page, Latest, Recruiting, Magazine, TV & Podcasts, Scores & Schedule, Roster, Stats, Message Board; now Football, Basketball, Recruiting (the three blog categories), More Sports (`/gatorbait-media-blogs`, no category of its own yet), Shows (`/the-buddy-martin-show`), Magazine. Drives the desktop inner-page nav and the phone drawer.
- Homepage code `622d8ece` rev 75 -> 76 (14,788 -> 14,850): nav was Front Page, Latest, Magazine, GatorBait TV, Podcasts, Board, then Search, Store, Sign in; the first six are now the same six tabs.
- Footer `f8b950c9` rev 35 -> 36 (8,080 -> 8,138): added Message Board after Policies.
- Verified live at 390 and 1366 on `/` and a story page. Not confirmed: `/magazine` (its own shell; probe found no nav), Stats in the footer (its flag is off), and the 404 page, which is Wix's default page and runs no custom code.
- Rollback: swap the strings back with the same guarded PATCH.
