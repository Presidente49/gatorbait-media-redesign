# Schedule and results module (Dec. 18, 2026)

Brenden's standing order, Dec. 17: GatorBait never links outside its own site; every category page is a section of a newspaper, each with news, schedule and results, roster and stats. This is the schedule and results section for football, men's basketball, women's basketball and baseball.

- Data: `sports-live/schedule-data/<sport>.json` (football, mens-basketball, womens-basketball, baseball). Results, TV and times come from ESPN's JSON schedule API. The announced 2027 football schedule is a hand-kept file, `tools/schedule/manual/football-2027.json` (Florida Athletics announcement and SEC release, as reported in GatorBait's Dec. 16 story); a manual row drops out when ESPN lists a game on that date. The bowl name is in `tools/schedule/manual/notes.json`. FloridaGators.com blocks this container, so it could not be read directly; ESPN is the live source and the 2027 rows are marked as the school's announcement.
- Widget: `sports-live/src/schedule.{js,css}` built to `sports-live/schedule-widget.js` by `node tools/schedule/build-schedule.mjs`. Barlow only, mobile first, no outside link (only our own `/post/<slug>` recaps and `/pricing-plans`). Sources are credited as plain text.
- Loader embed: `loader.template.html`; `node tools/schedule/build-schedule.mjs --pin <40-hex commit>` writes `loader.html` (under 15,000 characters) with the pin, SHA-384 SRI for the bundle and each data file, and jsDelivr cdn, fastly and gcore fallbacks. It acts only on `/florida-football-schedule`, `/florida-basketball-schedule` and `/florida-baseball-schedule`.
- Promo bar: "All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31." It hides itself after 11:59:59 p.m. ET Dec. 31, 2026.

## Weekly sweep

1. `node tools/schedule/refresh-schedules.mjs` (all sports) or `--sport football`. Add `--posts posts.json` (rows `[firstPublishedDateIso, slug, title]` from a Wix blog query) to auto-match recap stories; fix any miss in `tools/schedule/recap-overrides.json` (`{"<espn game id>": "/post/slug"}`). Existing recap links are kept.
2. `node --test tools/schedule/schedules.test.mjs`.
3. Commit, PR, merge with merge_method `merge`; then `node tools/schedule/build-schedule.mjs --pin <merged commit>` and PATCH the loader embed (guarded at its current revision, category ESSENTIAL re-sent). Data is pinned, so a data refresh needs a new pin.

## Mounting

Wix cannot create pages from the API. Add three blank pages in the Editor (hidden from the menu, or in the sport menus): `/florida-football-schedule`, `/florida-basketball-schedule` (men's and women's tabs), and optionally `/florida-baseball-schedule`. Then create one embed from `loader.html` (custom, HEAD, `loadOnce` false, ESSENTIAL). Rollback: `enabled:false` on that embed. Football basketball and baseball hubs are not touched.
