# Where we are now

Updated Dec. 29, 2026, by Gator Boss. **Every new chat reads this page first.** It says what is true today; `START-HERE.md` holds the rules.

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
- **The look (approved Dec. 29):** the Oct. 19 near-black homepage with glass score cards, across the whole site, with nothing jarring between pages. Pictures: `deploy/homepage-mobile-style-20261019/qc/before-*`. Restore and improve it; do not redesign. Details and every verdict: [design-taste](learning/design-taste.md).
- **Art style:** Brenden's own thumbnails. Real players in full color from this season; no silhouettes or faded photos. Codex makes that art.
- **Best of the best:** build each part from our best existing version, and carry the learning notes into every job.
- **Gator Boss decides (Brenden, Dec. 29):** "You make all the decisions." "I want you to make every decision." "You can use whatever tools, skills, or whatever you need." Decide and act, then tell him after; do not send him routine questions. Use Wix help and outside research before building. Still tell him first, in one line, before money is spent or anything is permanently deleted. His named bans stay: no Gator Country, no Firecrawl, TinyFish or Symphony.
- **Scheduled jobs:** keep only what is needed, give each an end point, and never delete an old job that ran in a chat we want to keep; turn it off instead.
- **Marlowe also watches writer intake** (the Drive portal and the inbox) and flags new filings on #34 with "@Jarvis intake:". Training is on PR #728, Dec. 29. Gator Boss still does the desk work and publishing.

## How the live site is built
Checked Dec. 29. Wix holds the members, payments, posts and email. Our look sits on top as 79 active custom code blocks in Wix, and many of those load design files, fonts and scores from this GitHub repo. So a change in GitHub is not live until the matching Wix block points to it, and a file the live site uses must never be deleted or moved.

## In progress
| Work | State | Next step |
| --- | --- | --- |
| Story email | Third layout fills the phone screen; members still get the old one | Add three button pictures, send Brenden a test, then install in automation `e4ff0da9` with the old version saved |
| Welcome emails | Waiting | Match the approved story email |
| Spaces app look | Code-made buttons rejected twice | Codex makes two buttons in his thumbnail style (asked on #34, due Dec. 30, 5 p.m. ET); nothing changes in the app before he approves |
| Whole-site look | Brenden liked the demo and asked for splashes of Gator blue, some in button motion, on the near-black base. That blue version is built but not finally checked. Not live | Review `deploy/night-look-20261229/site/`, show him the blue version, then install in small steps that can each be undone |
| Pre-bowl Magazine | Built in the new look with blue. Not live. He has not yet said to release the final version | Files in `deploy/night-look-20261229/magazine/`; content on PR #890. Check cover photo, facts and a real iPhone, then release |
| Checkout price | Fixed Dec. 29: phone checkout shows $49. In about 3 of 17 tests Join Now did not open checkout; cause unknown | Find that cause; test signed in and on an iPhone |
| Design clean-up | Sorted: [DESIGN-INDEX](DESIGN-INDEX.md) names the current version of each design | Improve those versions one at a time, starting with its "Do these first" list |
| Member service | Sign-in and duplicate-account replies partly done | Finish replies; fix 3 to 5 clear duplicates first; merge or delete nothing |
| Locked stories | 101 may not list the current annual plan | Check, then fix |
| Free readers | Plan agreed: breaking news stays free | Test one deeper locked story after the bowl |

## Paused to save usage (Dec. 29, 2:30 p.m. ET)
All saved work is on branch `claude/save-night-look-20261229` (draft PR #903, keep open; not for merging), folder `deploy/night-look-20261229/`; read its README first.

Brenden: usage is at 92%. Do only what has a deadline; no new helpers or designers until it resets.
- News desk check is off; turn it back on after the reset and give it an end date. Member help desk runs once a day, 2:23 p.m. ET.
- Still running: bowl preview about 6:15 p.m. ET Dec. 29 (its own chat holds the timer), show post 8:58 p.m. ET, daily roundup 7:11 a.m. ET. The roundup's fresh chats have had no Wix connection, so it may not publish; check it each morning.
- Not scheduled, so a person or chat must start them: LIU recap, Magazine release, Thursday $49 email.
- `recruiting/portal.json` still says 11 leaving and a Jan. 13 close; correct is 12 and Feb. 8.

## Dates
- **Wed. Dec. 30:** pre-bowl Magazine goes out in the new near-black look, with the bowl guide (who is in and out, roster, portal, how to watch). The old-design release set for Dec. 29 was paused; PR #890 holds the content.
- **Thu. Dec. 31, morning:** one last-chance $49 email (code MEMBER49 ends that day) to non-members only. Same audience rules as the Dec. 26 send: subscribed and valid, no paid or comp plan, no VIP, do-not-email or bounced labels, not already a MEMBER49 buyer. Check the count and the coupon first; send once.
- **Thu. Dec. 31, noon ET:** ReliaQuest Bowl, Florida vs. Nebraska, Tampa, ESPN. Game-day desk covers it.
- Thu., Dec. 31: ReliaQuest Bowl vs. Nebraska, noon ET. Women's basketball vs. Kentucky, 3 p.m. ET. Holiday sale ends 11:59 p.m. ET.
- Mon., Jan. 4: Mailchimp closes.
- Fri., Jan. 15: last day code MEMBER49 works; public copy says Dec. 31.

## Waiting on Brenden
- Verdicts: story email, app look, Year One.
- Chris Spears's SmugMug link, and the Chrome setting that lets Gator Boss use the UF media portal.
