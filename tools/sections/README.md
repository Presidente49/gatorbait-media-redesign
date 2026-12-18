# Section modules: roster + season stats (Dec. 18, 2026)

Our own pages, no outbound links (Brenden, Dec. 17). One renderer (`sports-live/src/section-module.js` -> `sports-live/section-module.js`), one JSON per sport (`sports-live/section-data/<sport>.json`), square headshots in `sports-live/section-data/img/<sport>/` (official Florida Athletics portraits; credit is plain text). One loader embed for all sports (`deploy/sections-20261218/loader.template.html`), pinned to a commit with SRI on the bundle and each JSON, jsDelivr cdn -> gcore -> fastly.

Data rules: roster = cached FloridaGators.com roster (`sports-live/hub-data/*-roster.json`; floridagators.com answers 403 to plain fetches here) checked against ESPN's current roster; a player missing from ESPN's current roster is shown as former, not on the roster. Season stats = sums of ESPN final box scores (the sum of player points must equal each final score or the refresh aborts). Record, standing, AP rank = ESPN. Stories = our own `/post/` slugs from our blog sitemap, link text is the date.

Commands: `tools/sections/sweep.sh [sport ...]` (refresh, build, tests, browser check). `node tools/sections/make-loader.mjs <sha>` builds the embed. `--offline` rebuilds from saved ESPN JSON in `tools/sections/.raw`.

Adding a sport: save a FloridaGators.com roster scrape with `tools/sport-hub/parse-roster-md.mjs` to the `ufCache` path named in `tools/sections/sports.mjs` (volleyball, soccer, softball, baseball, swimming-diving, track-field, tennis and golf are listed and waiting). ESPN has no usable Florida roster for those sports.

Pages: each sport needs a blank Wix page at its `page` path in `sports.mjs`; the loader only mounts on those routes.
