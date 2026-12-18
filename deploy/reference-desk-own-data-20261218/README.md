# Reference Desk embed 4e41f692: own data, nothing leaves the site (Dec. 18, 2026)

Brenden, Dec. 18: nothing ever leaves the site. The Reference Desk embed (`4e41f692-8f37-4ef5-b2ec-7771f0b29f93`, BODY_END, loadOnce, ESSENTIAL) fetched Florida's schedule and the next opponent's roster from ESPN's JSON API (`site.web.api.espn.com`) in the visitor's browser.

## What changed
- Schedule and results now read `sports-live/schedule-data/football.json`, pinned on jsDelivr at commit `24c73852` (the same pin and SHA-384 the live schedule module uses), with cdn, fastly and gcore fallbacks. Source credited as plain text: "Source: ESPN and FloridaGators.com."
- The next-opponent roster block and its "roster" link are removed. We hold no opponent roster data of our own. Gap to rebuild on our own site: opponent roster data file (Nebraska for the Dec. 31 ReliaQuest Bowl) if Brenden wants it.
- Still acts only where `#gbm-rosterpage` exists (the old roster widget). The live `/florida-football-roster` section does not draw that id, so on the live site this embed is dormant. No outside host appears in the code any more.
- `embed.html` is the new body (5.3k chars). `rollback-rev2-embed.html` is the rev 2 body (ESPN version).

## Rollback
PATCH the embed back to `rollback-rev2-embed.html` at the then-current revision, category ESSENTIAL re-sent. Or `enabled:false`.
