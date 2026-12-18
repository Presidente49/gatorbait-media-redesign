# Around college basketball strip on the Gator Basketball hub (Dec. 18, 2026)

Brenden, Dec. 18: live Florida game plus the other college basketball games tonight, running at the same time.

- **What:** `sports-live/around-basketball.js` adds one block under the hub hero on `/gatorbait-media-blogs/categories/gator-basketball`: Florida's game first, then Live, Upcoming (ranked teams first, then tip times) and Final, men's Division I. Caps (8 / 6 / 4) with "Show all N games". No links. Barlow.
- **Bundle:** `basketball-widget.js` here = the live patched hub bundle (`deploy/no-outbound-links-20261218/bundles/basketball-widget.js`, unchanged) followed by the strip. The hub code is untouched.
- **Data and refresh:** ESPN's public men's scoreboard (`groups=50`), read in each visitor's browser. Every 30 s while a game is live or within 30 min of a tip, else every 2 min; paused in a hidden tab. No data branch or workflow to run. ESPN default slate first, Eastern-date fallback.
- **Fail closed:** no games, a failed read, or data older than 10 minutes after errors draws nothing and the section is `display:none` (no space held). Nothing is stored.
- **Loader:** `loader.template.html` (same as hub loader v2 plus a new bundle path, `integrity` SRI and `crossorigin`; hosts cdn, gcore, fastly). Embed `88f4438b-e4a9-46ff-8f0f-66da381cce0c`, rev 4 before this change, ESSENTIAL.
- **Rollback:** PATCH the embed back to the rev 4 html (saved in `rollback-rev4.html`, pins `4484307d1f0c2d67d53d1cabd622f93d2c234e69`). One step; the strip disappears.
- **Tests:** jsdom against ESPN's live JSON: renders, Florida first, no links, stable (no re-fetch loop), survives a hub repaint, empty feed and failed feed draw nothing.
- **Not done:** women's tab (Florida women do not play tonight), the football-style front-page panel (homepage is locked by HOMEPAGE-BASELINE-LOCK).
