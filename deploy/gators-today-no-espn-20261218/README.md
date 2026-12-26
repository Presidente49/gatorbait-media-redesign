# Gators Today embed 3d82f3f3: ESPN fetch removed (Dec. 18, 2026)

Brenden, Dec. 18: nothing leaves the site, links or loads.

- Object: custom embed `3d82f3f3-9327-402c-9650-e273968c4a44` ("GBM - Gators Today v1"), HEAD, enabled, loadOnce, ESSENTIAL, homepage only (pathname check). Live revision 3 before the change.
- Change: the box no longer calls `site.web.api.espn.com`. It reads our own pinned schedule files (`sports-live/schedule-data/{football,mens-basketball,womens-basketball,baseball}.json`) from jsDelivr at main commit `80eacc0ab506c4fcc9408c8df48885125dcff03b` (fastly.jsdelivr.net as fallback). Layout, CSS, slot mount (`#gbm-score-slot`) and the "Gators today" / "Next game" rule from Dec. 13 are unchanged.
- Dropped: live scores and the "ESPN Gamecast" link (outside link). A pinned file cannot be live. Today's games show date, time, TV and site, stay up for 5 hours after the start, and show a final score only if the pinned file has one.
- Added: plain-text credit "Source: ESPN, FloridaGators.com" in the box header. A "Schedule and results" link to `/florida-football-schedule` on football rows only (curl 200 on Dec. 18); the basketball and baseball schedule pages return 404, so no link there.
- Gap: volleyball, softball, soccer and lacrosse are not in the pinned data and no longer appear. Data refresh = `node tools/schedule/refresh-schedules.mjs`, merge, then re-pin this embed to the new commit.
- Files: `embed-after.html` (sent), `rollback-rev3.html` (rev 3 as it was live). Rollback: PATCH `rollback-rev3.html` back at the then-current revision, category ESSENTIAL.
- Guard: `node tools/check-no-outbound-links.mjs embed-after.html` returns 0 findings.
