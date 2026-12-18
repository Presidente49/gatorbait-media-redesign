# Tools, connectors and routines (assessed Nov. 8, 2026)

Read-only assessment by Jarvis. Update this file when a connection changes. Do not store keys here.

## Use first
| Need | Use | Notes |
| --- | --- | --- |
| Site content, embeds, redirects, media | Wix connector (ExecuteWixAPI, docs tools) | Embeds list pages at 50: page with `paging.limit=100` and the cursor (90 embeds on Nov. 8, 99 on Nov. 28; Lesson 115). Coupons query pages at 100 (1,316 on Nov. 28; read `totalResults`). `ExecuteWixAPI` takes the function in `code`, as an async function expression. Drafts have no revision field. |
| Code, PRs, CI, #34 log | GitHub connector | No `gh` CLI in the cloud session. |
| Mail, files, calendar | Gmail, Google Drive, Calendar | Gmail is read and draft only for routines; no subscriber sends without Brenden's yes. |
| Stats | ESPN JSON via `curl`, FloridaGators.com via WebFetch or Exa fetch, College Football Data (free key) | Reconcile team totals to the box score before publishing. `curl` to floridagators.com loops on redirects (seen Dec. 15); read it with WebFetch. |
| Search performance | Windsor connector, Search Console for gatorbaitmedia.com | Connected. Pull pages and queries by date range. |
| Web reading | WebSearch, WebFetch, `curl`, Exa fetch (not connected since Dec. 10), Playwright Chromium | Default `curl` reads the live site's HTML. ESPN HTML can 403; its JSON hosts answer. |
| Live screenshots | Playwright Chromium: `node tools/qa/live-shot.cjs <url> <width> <out.png>` | Reaches www.gatorbaitmedia.com through the session proxy (verified Dec. 15 at 390 and 1366). YouTube and Google Tag Manager are blocked there, so video frames stay empty in captures. A full-page capture paints the cookie banner and sticky bars once, mid-strip. |
| YouTube data | vidIQ | Linked channel is "Brenden Martin" (@brendenmartin-er3ds), not yet The Buddy Martin Show. |

## Do not use, or limited
| Tool | State |
| --- | --- |
| Firecrawl | Banned by Brenden (Nov. 8: "I'm not paying"). Free plan whose credits reset monthly (provider emails Nov. 7 and Nov. 10). Used in error Dec. 10 to 15, about 140 calls (Lesson 135); no charge email in the mailbox. |
| TinyFish | Do not use (low wallet, owner direction Oct. 29). The Jarvis session's startup text still names it; this file and START-HERE win. |
| Parallel Search | Free account connected Dec. 10. Not on the approved list; not used without Brenden's yes. Used in error Dec. 11 to 15, about 90 calls (Lesson 135). |
| OpenRush | No connections; out of credits for audits. |
| Metricool | Only a Facebook brand called "Divorce Club"; no GatorBait accounts. Social goes through Muse/Marlowe. |
| Supermetrics | Every data source unauthenticated. |
| OpusClip | Needs a Pro plan for the connector. |
| Canva, Figma, Adobe | Final artwork comes from regular ChatGPT Pro per the art rule; use for mockups only. |
| Editor tools (`wix-editor-local`) | Mac-only; unavailable in the cloud session (a Nov. 28 call failed for lack of a display and a Wix login). Pages can only be created in the Wix Editor, and the publish that follows pushes saved Editor drafts and rolls back API-set SEO (Lessons 47 and 117). |
| Desktop Commander (`Remote_Desktop_Commander`) | Reaches Brenden's MacBook only while it is Online. Run `list_devices` first; if Offline, ask him to paste the file's top entry (Lesson 124). |
| Facebook Pages | No connector. A native Page draft or post cannot be seen or changed from here, and the Wix Social Publisher only lists items made in Wix (Lesson 125). |

## Routines (enabled; read from the live list Dec. 3, 2026, 9:15 p.m. ET; all fire into the Jarvis session)
- Recruiting Desk: the 7:51 a.m. story, plus breaking sweeps at 1:51 and 7:51 p.m. ET (`trig_01GQxry3oVfQQVjN3pHnkNYJ`).
- Writers portal auto-publish, every three hours from 8:07 a.m. to 11:07 p.m. ET (`trig_01Eco5w2Nzjb3BeUrGbucR1N`).
- Daily social package for Muse, 8:37 a.m. ET (`trig_018gjR5BmKm6fmTxiJssxxkf`).
- Homepage recruiting band check, daily at 10:41 a.m. ET through Dec. 6, then weekly (`trig_0141tEiT94KBLnXKxrTa7H4B`).
- GatorBait Board moderation, 9:23 a.m. and 9:23 p.m. ET (`trig_014hSyC1xHwv59gSUCf8QS5M`).
- Buddy Martin Show live post, Mon-Thu at 8:58 p.m. ET (`trig_01PGWoVDft2ok2FCXeCCUJab`).
  - Brenden moved it here from its own session on Dec. 3.
  - The old routine, `trig_019v2uZFb6WBfzvgY3sRRoZp`, is disabled, not deleted (Lesson 131).
- Signing-week desks: Signing Day, hourly on Dec. 2 (`trig_018qrqCBcF8Nw33bPMnQnD87`), and follow-ups every three hours on Dec. 3-4 (`trig_01NAdhjR7n8FmvSHtqMScBjT`). Both crons repeat every December, so both fire again in 2027 unless someone disables them after this week.
- One-shots:
  - join funnel day-7 review, Dec. 6 (`trig_01UtdaXrZFUT5m5JZWp26cnE`);
  - Lisa Lancaster lifetime-comp check, Oct. 25, 2027 (`trig_01MnK2NmCGi634PQUJ2q5rRn`).

The Newsroom desk, Fact desk, SEC and trending desk and Storyline scout that this list used to name are no longer enabled.

A routine's `last_run: SUCCEEDED` means only that the wake was delivered. Check that the work itself exists (Lesson 131).

## Skills
Reusable newsroom skills live in `skills/` (writer, editorial, intake, publication QC, muse handoff, master control, wix master). A football-analyst skill is being built; see the season-feature work.
