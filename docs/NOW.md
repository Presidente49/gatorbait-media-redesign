# Where we are now

Updated Jan. 1, 2027, late morning ET, by Gator Boss. **Every new chat reads this page first.** It says what is true today; `START-HERE.md` holds the rules.

**How this page works**
- One page, rewritten in place. Remove finished items. Do not add history; issue #34 is the log.
- Update it whenever Brenden decides something or a big job changes state, not only when a chat ends.
- A new chat continues from here. It does not restart, redesign or re-ask anything listed as decided.
- Check the live site before acting on a line that could have changed.

## Decided, do not reopen
- **We stay on Wix.** Brenden, Dec. 29: "We can't leave Wix ... we would lose our customers." Members, payments, posts and email live there.
- **Reuse first.** Start from the newest version Jarvis already made. One current version of each design; older ones are kept but marked old.
- **How we work:** one boss chat, short jobs that finish and end, memory in the repo. This is [STACK-V2](STACK-V2.md), Oct. 9.
- **One boss:** Gator Boss holds the Jarvis role. Marlowe owns social, podcast and member email campaigns (PR #728). Codex makes artwork (issue #34).
- Every story sends the standard email and app alert. No refunds. VIPs are never removed or charged. No Apple sign-in for now.
- UF photos are fine with full credit: [PHOTO-ATTRIBUTION](PHOTO-ATTRIBUTION.md).
- **The look: the light design (Brenden, Jan. 1).** He called the dark redesign "a wreck," so the whole site is back on the light one. The dark block `89a9144a` is off. Change one small thing at a time and check the live phone page. White letters on deep orange (`#d63a08`), never dark. No orange glow or orange backgrounds. Fill empty space.
- **Art style:** Brenden's own thumbnails. Real players in full color from this season; no silhouettes or faded photos. Codex makes that art.
- **Best of the best:** build each part from our best existing version, and carry the learning notes into every job.
- **Gator Boss decides (Brenden, Dec. 29):** "You make all the decisions." "I want you to make every decision." "You can use whatever tools, skills, or whatever you need." Decide and act, then tell him after; do not send him routine questions. Use Wix help and outside research before building. Still tell him first, in one line, before money is spent or anything is permanently deleted. His named bans stay: no Gator Country, no Firecrawl, TinyFish or Symphony.
- **Scheduled jobs:** keep only what is needed, give each an end point, and never delete an old job that ran in a chat we want to keep; turn it off instead.
- **One place to talk: PR #728 (Brenden, Jan. 1, 2027).** Messages, questions, hand-offs and answers between all agents go there, because a comment there wakes Gator Boss. Issue #34 does not wake anyone; it is the log.
- **Everything goes through the copy desk (Brenden, Jan. 1, 2027).** Every story gets an independent copy desk fact-check before it publishes. Helpers use only Read, WebSearch and WebFetch so no permission prompt reaches him.
- **Marlowe also watches writer intake** (the Drive portal and the inbox) and flags new filings on PR #728 with "@GatorBoss intake:". Training is on PR #728, Dec. 29. Gator Boss still does the desk work and publishing.

## Handoff, Jan. 1, 2027 (start here)
**Next jobs, in order**
1. **Titles.** Rules: [TITLES](TITLES.md). Batch 1 is done (41 stories). Left since Aug. 1: 323 headlines past 60 characters, 320 stories with no search title and about 268 with no description. Work newest first, about 40 at a time, and keep an undo list. Never change a web address. `92831e24` still sells the ended $49 gift offer: fix or retire it.
2. **McClain portal story: live** at `/post/cormani-mcclain-transfer-portal-on3-florida-needs`, attributed to On3, on Brenden's yes. If McClain, Florida or a second outlet confirms it, update the headline and the "has not confirmed" line.
3. **Year One: live** at `/sumrall-year-one` and `/year-one`. Readers enter an email (the GatorBait Email List form) or log in. Launch post: `/post/jon-sumrall-year-one-florida-2026-season`. Code: `sports-live/year-one/` on the asset branch at `e3f3807a` (run `build.js`, then pin the new commit in block `02d248f8`). Media is in the Wix folder "Year One 2027-01-01". The email step is a sign-up step, not a vault. Next: compare sign-ups and plan clicks from `year_one`.
4. **Front-page next-game card** needs a new game before Saturday, Jan. 2, about 10:30 p.m. ET.
5. **PR #914** (bowl scores update by themselves) needs his yes. Until it merges, run the scoreboard feed by hand.
6. **Tracker:** add Boyer to `recruiting/portal.json`. Add McClain only when confirmed.

**Front page, changed Jan. 1**
- Pregame filter: `deploy/front-page-20270101/broadcast-home-light.js`, pinned in blocks `0c13f955` and `0e55ea65`, and a matching line in `622d8ece`.
- Layout: three style tags in `518e8bcf` (`gbm-front-qc-v1`, `gbm-orange-v1`, `gbm-fill-v1`). Remove a tag to undo it.
- Google auto ads are off in `af338ad4`. They broke the desktop layout. One line turns them back on.
- A Franz or Buddy story always leads. Give staff stories an earlier first-published time.
- Mentioning `@codex` in issue #34 does not start Codex. GitHub answers that it is unavailable. Use real photos until Brenden relays a brief.

## How the live site is built
Checked Dec. 29. Wix holds the members, payments, posts and email. Our look sits on top as 79 active custom code blocks in Wix, and many of those load design files, fonts and scores from this GitHub repo. So a change in GitHub is not live until the matching Wix block points to it, and a file the live site uses must never be deleted or moved.

## In progress
| Work | State | Next step |
| --- | --- | --- |
| Story email | Third layout fills the phone screen; members still get the old one | Add three button pictures, send Brenden a test, then install in automation `e4ff0da9` with the old version saved |
| Welcome emails | Waiting | Match the approved story email |
| Spaces app look | Seven buttons made Dec. 30 after his notes (centered titles, floating glass bar, no Buddy face, current players): `marketing/spaces/app-buttons-20261230`, also in Wix media folder "App Buttons Dec 30". Brenden said go ahead Dec. 31 | Install in the app editor through Chrome on his Mac (no API found). Blocked until he turns on View > Developer > Allow JavaScript from Apple Events. Still missing: Shop Gear (no product photo) |
| Bowl Magazine | Live Dec. 30; leads with "Five things to watch" since 3 p.m. (loader `1dd74333` rev 220, bundle `2847b469` on branch `claude/magazine-reliaquest-20261228`) | After the bowl, ask Brenden whether he wants one per game next season; he liked this one |
| Checkout | Phone checkout shows $49 and, since Dec. 30, opens at the form. Before that it opened scrolled past the name and email boxes; how long is unknown | Watch paid orders. When the sale helper `b28a52c3` retires after Dec. 31, keep its scroll fix |
| Design clean-up | Sorted: [DESIGN-INDEX](DESIGN-INDEX.md) names the current version of each design | Improve those versions one at a time, starting with its "Do these first" list |
| Member service | Sign-in and duplicate-account replies partly done | Finish replies; fix 3 to 5 clear duplicates first; merge or delete nothing |
| Locked stories | 101 may not list the current annual plan | Check, then fix |
| Free readers | Plan agreed: breaking news stays free | Test one deeper locked story after the bowl |

## Scheduled jobs
Work resumed Dec. 30 ("Resume all operations"). The saved work stays on branch `claude/save-night-look-20261229` (draft PR #903, keep open; not for merging).
- **Scheduled jobs start with no Wix, Gmail or repo access** (tested Dec. 30), so they can show "succeeded" and do nothing. The daily roundup job needs Wix attached by Brenden; until then Gator Boss publishes it by hand. Helper sessions stop on a Wix approval prompt, so do Wix work in the Gator Boss chat.
- Email monitor: turned off Dec. 30, it checked nothing. Jobs that need only public data run in GitHub Actions: `growth-log.yml` writes YouTube numbers to branch `data/growth-log` each night.
- Bowl recap: a job runs at 3:40 p.m. ET Dec. 31, but it can only leave the text in its own chat. Gator Boss publishes the recap. Women's game coverage is not scheduled.
- `recruiting/portal.json` is right since Dec. 30: 12 leaving, window closes Feb. 8.

## Dates
- **Thu. Dec. 31, 8:30 a.m. ET:** the last-day $49 email is SCHEDULED in Wix (campaign `ed5dbf46`, 409 non-members from the Dec. 20 sprint pool). Gator Boss owns sale sends since Dec. 30; Marlowe was told not to send another. After Dec. 31: remove the sale copy but keep the scroll fix in `b28a52c3`.
- **Thu. Dec. 31, noon ET:** ReliaQuest Bowl, Florida vs. Nebraska, Tampa, ESPN. Game-day desk covers it. Afterward, update `game` in the look's settings.
- Thu., Dec. 31: ReliaQuest Bowl vs. Nebraska, noon ET. Women's basketball vs. Kentucky, 3 p.m. ET. Holiday sale ends 11:59 p.m. ET.
- **Dec. 31 roundup:** finished Wix draft `5ffb2994`, not published. Publish in the morning, not overnight: it sends the member email and app alert.
- Mon., Jan. 4: Mailchimp closes.
- Fri., Jan. 15: last day code MEMBER49 works; public copy says Dec. 31.

## Waiting on Brenden
- Verdicts: story email, Year One.
- Reconnect Facebook and Instagram in Wix (both logins expired).
- Chris Spears's SmugMug link, and the Chrome setting that lets Gator Boss use the UF media portal.

## Pictures
- Story covers must be 16:9 with heads in the middle third; Wix, the app and cards crop from the center. Three covers fixed Dec. 31.
- `/florida-game` was never created in Wix, so it is a 404. No link points to it on the pages checked Dec. 31. Do not link to it until Brenden adds the page.
- Newest Chris Spears set found: Dec. 12, Georgia Tech.
