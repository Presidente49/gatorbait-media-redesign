# GatorBait operating system: lean, always on (Nov. 30, 2026)

Brenden, Nov. 29: "design the system that's gonna work the best, that's gonna not token us out ... and it's gonna be what other people are doing."

## The model newsrooms use
Cheap code watches all the time. AI runs only when something changes. A person (Brenden) handles money and anything new.

| Layer | Runs on | Cost | Jobs |
|---|---|---|---|
| 0. Watchers | GitHub Actions (free on a public repo) and site embeds | $0, no AI | Recruiting Watch every 20 min, site health and uptime, RSS and data refresh, tracker data builds |
| 1. Desk routines | Scheduled Claude runs, short prompts, exit early when nothing is new | Low | Copy desk, Recruiting Desk, social package, members and board checks, learning loops |
| 2. Controller (Jarvis) | This session | Highest per turn | Brenden's requests, decisions, deploys, receipts |
| 3. Builders | One focused agent per job, only when building | One-off | New pages, features, audits |

## Rules that keep tokens down
1. **Signal first.** Every routine starts with a cheap check: a Gmail search, a Drive search, or the watch feed's NEW.md. If nothing is new, it stops in one step and says nothing.
2. **Cadence fits the news.** The copy desk checks every 3 hours from 8 a.m. to 11 p.m.; writers aren't filing overnight. Brenden can say "post X" for an immediate run. Recruiting runs at 7:51 a.m. plus two sweeps. Signing Day is hourly on Dec. 2 only.
3. **One agent per job, never duplicated.** The cheaper model handles mechanical checks; the stronger model handles writing and judgment.
4. **Code over AI for repeat work.** Scrapers, validators, builds and QA scripts live in the repo and run for free. AI writes and decides.
5. **Next step: fresh-session routines.** Recurring routines move from this long-running session to fresh sessions that carry only the connectors they need (Gmail, Wix, Drive), so each run starts small. Pilot with the copy desk after Signing Day week, verify it publishes end to end, then move the rest. Lesson 142: a routine without connectors fails silently, so always pass connectors and check the first run.
6. **Receipts.** Write #34 receipts only when something changed.

## Current schedule (Nov. 30)
- **Every 20 min:** Recruiting Watch (GitHub Actions, free).
- **Every 3 h, 8:07 a.m.-11:07 p.m.:** copy desk (writers portal).
- **7:51 a.m., 1:51 p.m., 7:51 p.m.:** Recruiting Desk (story plus breaking sweeps).
- **8:37 a.m.:** Facebook-group package for Muse.
- **10:41 a.m.:** homepage band learning loop (until Dec. 6).
- **Mon-Thu 8:58 p.m.:** Buddy Martin Show live post.
- **Dec. 2:** hourly Signing Day desk. **Dec. 3-4:** every 3 hours.
- **One-offs:** Monday stories, Tuesday's Duke preview, promo removal Dec. 2, join funnel review Dec. 6.
- **Pending:** hourly board moderation once the API supports it.
