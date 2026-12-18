# Florida game pages (Dec. 18, 2026)

Brenden's standing order: GatorBait never links outside its own site. This is the on-site box score every ESPN gamecast and box-score link used to point to.

## What it is
- ONE page, `/florida-game`, serves every game: `/florida-game?g=<ESPN game id>`. Without `g` it shows a list of all game pages (football, men's, women's basketball).
- Module `sports-live/game-widget.js` (built from `sports-live/src/game.{js,css}` by `node tools/games/build-games.mjs`). Barlow only, mobile first, no outside link. Hides the native page like the schedule module.
- Football: score by quarter, leaders, scoring summary, team stats, passing / rushing / receiving / defense / interceptions / kicking / punting / returns tables, Florida and opponent tabs. Basketball: score by half (men) or quarter (women), leaders, team stats, full player box (starters, bench, did-not-play).
- Venue, attendance, TV, bowl name; our own recap link (`/post/...` only) when one exists; "Box score: ESPN, updated <date>" as plain text; MEMBER49 line.
- Data: `sports-live/game-data/index.json` plus `sports-live/game-data/<sport>/<id>.json`. 38 games today: football 12 finals + the Dec. 31 ReliaQuest Bowl vs. Nebraska placeholder; men's basketball 11 finals + next game; women's basketball 12 finals + next game.
- Source: ESPN's JSON summary API only, never memory. Every file must pass checks before it is written (line score adds up, schedule feed agrees, player yards and points add up to the team, scoring summary ends on the final). Spot cross-check vs FloridaGators.com (Dec. 18, via Firecrawl; the site blocks plain fetches here): FSU game first downs, rushing, passing, comp-att, total offense, penalties, fumbles and attendance match.

## Loader embed
`loader.template.html` -> `loader.html` (under 15,000 chars) via `node tools/games/build-games.mjs --pin <40-hex commit>`. Pinned to a commit SHA, SRI (sha384) on the bundle and on `index.json`; `index.json` holds the SRI of every game file, so the whole chain is verified. jsDelivr hosts tried in order: cdn, gcore, fastly. It acts ONLY on `/florida-game` or any page with the preview switch `?gbmgame=<ESPN game id>`; everywhere else it renders nothing.

## Preview (no new page needed)
Any existing page plus the switch, for example `https://www.gatorbaitmedia.com/?gbmgame=401856759` (Florida 26, Florida State 10). Once the blank page exists, `https://www.gatorbaitmedia.com/florida-game?g=401856759`.

## What the Mac Editor session must add
1. One blank page named "Florida Game", URL slug `florida-game` (so `/florida-game`). Hidden from the menu. No content, no other change. Nothing else in the Editor.
2. Publish the site from the Editor after adding the page (a blank page needs a publish to exist).
That is all. The embed is already created (see the #34 receipt for its id).

## Weekly / after each game
1. `node tools/schedule/refresh-schedules.mjs` (scores, TV, recap links), then `node tools/games/refresh-games.mjs` (all) or `--sport football`, `--game <id>`.
2. `node --test tools/games/games.test.mjs`; `PLAYWRIGHT=/opt/node22/lib/node_modules/playwright node tools/games/qa-games.mjs`.
3. Commit, PR, merge with merge_method `merge` (not squash, so the pin stays reachable); `node tools/games/build-games.mjs --pin <merged sha>`; PATCH the loader embed at its current revision (category ESSENTIAL re-sent, fingerprint check, no site publish). Data is pinned, so a data refresh needs a new pin.

## Rollback
PATCH the game loader embed `enabled:false` (route and preview go back to the native page, 404 for `/florida-game`). Nothing else was written. Copies: `rollback/embed-before.json` (before-state, none existed) and `rollback/embed-created.json` (as created).

## Follow-up patch plan (not done in this pass)
See `followup-patch-plan.md`: schedule rows, stats page, hubs, show live chip and scoreboard link to `/florida-game?g=<id>`.
