# Florida vs. Duke pregame Magazine, Tue., Dec. 1, 2026 (ESPN event 401906775)

Worker build for Jarvis. **Nothing here touches Wix, sends mail or posts.** The controller pins and deploys after QC. Nothing in this folder is live.

## What shipped (branch `jarvis/duke-pregame-magazine-20261201`)

- `sports-live/magazine-issue-duke.json` (issue), `sports-live/magazine-duke.js` (built bundle), `sports-live/magazine-duke-frame.html` (QA fixture), built by `MAG_VARIANT=duke node sports-live/build-magazine.mjs` (`--check` verifies). Source: `sports-live/src/magazine-duke.{js,css}`; `build-magazine.mjs` gained a `DUKE` branch (other editions build exactly as before).
- **Bundle: `sports-live/magazine-duke.js`, 179,512 bytes** (sha256 `f38b002846a79e3a44de38ce4fc642734b76d484ee22e111ac35434c34d4f22b`). Pregame cap in the build script is 216 KB (221,184 bytes); the Duke edition also fits under the older 188,416-byte figure (8,904 bytes to spare). The 15,000-character limit applies to the loader only (about 2,760 characters).
- `deploy/duke-pregame-magazine-20261201/`: `build_issue.py` (reads ESPN, writes the issue; stops if the game started, a roster changed size, a starter is missing, or a derived claim no longer matches), `copy.json` (the desk's words), `receipt.json` (read time and URLs), `make-loader.py`, `qa.mjs`, `render-cover.mjs`.
- `assets/magazine/duke-pregame-20261201/`: the cover rendered from the bundle itself, 1600x900, 1200x630 (share card), 1080x1350 (4:5) and 390x488 (phone thumbnail). New Claude-made design (logos, type, shapes; no photos). Logos are ESPN's `a.espncdn.com` team logos, the same files the Game Center uses.

### Page order
Ticker with tip countdown, masthead, **cover** (`#pm-cover`), **Game Center band** (`#dk-gc`), jump strip, game info + "what to know tonight", injury and availability report, **lead story** (Franz Beard), two more Florida-Duke stories, projected starters, size and experience (computed in the browser from the roster tables), tale of the tape, AP and Coaches top 25, SEC-ACC Challenge slate (Tue. and Wed.), four more GatorBait stories (newest first), both rosters, both schedules, reference footer.

### Articles (retitled display headline and dek; each links once, to the real post; the original title is the link's `title`)
Lead Franz Beard (wait is over); GatorBait Staff (rosters compared); Franz Beard (defense); then newest first: Franz Beard (Signing Day eve), Buddy Martin (LSU), Recruiting Notebook, Retention Week. Thumbnails are each live post's own image (Wix ids; `ae876a_` and `16b519_` prefixes work in the renderer). The lead and roster cards use the posts' own graphics (the pregame-cover and skyline-ledger art), as instructed; the new cover is not one of them.

## Evening update, Dec. 1 (branch `jarvis/duke-magazine-update-20261201`)

Three content changes only; no new styling. Everything is in `copy.json` and the source, and the issue and bundle were rebuilt (`build_issue.py` re-read ESPN with no warnings and no data-check stops).
1. **Cover.** Brenden's finished cover (Wix `d3cfa5_f29787599c7a4bc59477451af8e41cc1~mv2.png`, 1086x1448) replaces the generated cover art. `cover.image` in `copy.json`; shown whole (object-fit contain, a 520 px portrait block, full width on phones) with the supplied alt text. `#pm-cover`, `.pg-wrap.pm-wrap`, the headline, the "Read Franz Beard's preview" button and "Open the Game Center" are unchanged. The CSS-built art (and its team logos and data) was removed from the source, so the bundle shrank. The homepage Magazine card (`window.__GBM_MAG_EDITION__`) now also picks this cover up.
2. **Roster card (958a5414).** New title "Seven seniors, six freshmen: Florida and Duke, roster by roster", Chris Spears photo `16b519_42ed85d3056d4115bc41187e34fc1fc0~mv2.jpg` with the credit "Photo: Chris Spears, GatorBait Media". The skyline-ledger graphic is gone from the Magazine. The title claims are checked against the rosters by `build_issue.py` (seven Florida seniors, six Duke freshmen).
3. **New story** at the top of "More from GatorBait": the Kiyomi McMiller dismissal post, photo "Photo: UAA Communications".

`rollback/1dd74333-rev188.html` is the live loader read Dec. 1 (rev 188, 2,763 characters, djb2 `30c56b11`), pinned to `f32b646c`, the pre-update Duke edition. `make-loader.py f32b646ce69cef958e049821460f6883e2c8f8f7` reproduces it byte for byte.

## Game Center (separate embed `bd00e5e4`; not edited)
`game-center.js` mounts only when `#gbm-magazine-page` has `#pm-cover` (or `.pm-capb`) and `.pm-wrap`. This edition keeps both: the cover section is `#pm-cover` and the page wrapper is `.pg-wrap.pm-wrap`. Tested with the real `game-center.built.js` from PR #643 and the clock set to 6 p.m. ET: `#gbgc` is inserted **immediately after the cover (`#pm-cover`), above my Game Center band**, inside `.pm-wrap`, and `#gbgc-bar` goes in front of `.pm-wrap`. My band's "Open the Game Center" button (`href="#gbgc"`) scrolls to it; before it mounts, the button shows "The Game Center opens on this page at 5 p.m. ET." One style rule here (`#gbgc{margin:0}` under the page selector) cancels the page's 44-px section margin so the Game Center sits flush under the cover. Board link: `/group/the-gatorbait-board/discussion`.

## Sources and read dates (all read Dec. 1, 2026, 7:13 to 7:16 a.m. ET; the page prints the read time)
| Item | Source |
|---|---|
| Tip 9:30 p.m. ET, ESPN, records 7-1 and 5-2, No. 3 and No. 13 | ESPN summary `.../mens-college-basketball/summary?event=401906775` |
| Venue **Tower Hill Arena**, Gainesville | ESPN summary and FloridaGators.com schedule (facility link `/facilities/tower-hill-arena`). Franz Beard's column says "O-Dome"; the Staff post and the brief say O'Connell Center. Both primary sources say Tower Hill Arena, so the page does. |
| Rosters, heights, weights, classes, hometowns (15 each, coaches Golden and Scheyer) | ESPN `teams/57/roster`, `teams/150/roster` (matches `rosters.json` from PR #643 player for player) |
| Team leaders (Haugh 17.4 ppg; Condon 8.4 rpg, 4.5 apg; Ngongba II 15.7 ppg, 7.9 rpg; Boozer 4.0 apg) | ESPN summary `leaders` |
| Season averages (tape) | ESPN `teams/{57,150}/statistics` |
| AP Top 25 and Coaches Poll, week 5, Nov. 30 | ESPN `rankings` (AP updated Nov. 30, 4:11 p.m. ET; Coaches 3:54 p.m. ET). apnews.com returned 403 from the container, so the AP page itself was not read. Matches Franz Beard's lists (ESPN also shows ties at 15 and 25 in the Coaches poll). |
| SEC-ACC Challenge slate (11 games Tue., 5 Wed.) | ESPN scoreboards `dates=20261201` and `20261202` (times, TV, ranks, records); identical to Franz Beard's lists |
| Both schedules and results | ESPN `teams/{57,150}/schedule` |
| Injuries | ESPN `teams/57/injuries`, `teams/150/injuries` and summary `injuries`: empty for both when read. Duke Athletics (goduke.com) returned 403, so the Duke line says "None reported by ESPN as of Dec. 1, 7:13 a.m. ET". Boogie Fland (right shoulder, missed the last two games, "Still trying to figure it out") and CJ Ingram ("getting close") are from Todd Golden's Monday press conference as reported by Franz Beard's Dec. 1 column. |
| Projected starters | Franz Beard's Dec. 1 column; heights and classes from ESPN |
| Stakes bullets (students, Haugh pizza, 67-66 last season, "treating it like a huge game") | Franz Beard's Dec. 1 column, attributed on the page |

Differences found and handled: Franz Beard lists Condon at 7-0 (ESPN 6-11; the page uses ESPN and says so), Aberdeen as "5th" (ESPN: SR), "Nognongba" and "Boumtje-Boumtje" (ESPN: Ngongba II, Boumtje Boumtje), and **Duke's loss to Michigan State as 77-73 (ESPN: 79-73; the page uses ESPN)**. Franz's column also calls the LSU vote Wednesday while the Buddy Martin post's description says Thursday; the page avoids the day.

## QA run (this branch)
`node deploy/duke-pregame-magazine-20261201/qa.mjs OUTDIR --game-center game-center.built.js` (Chromium, real Wix photos and ESPN logos): 320, 390, 430, 1366, 1920 px: no horizontal overflow, nothing outside a scroll box, one h1, every section id present, all images load, fonts are Barlow and Barlow Condensed only, every article URL appears once, anchors resolve, polls table scrolls inside its own box, jump strip scrolls inside itself, Game Center mounts correctly at 390 and 1366. Post URLs and the Board link return 200 from the container.

## Pinning (controller)
The live Magazine embed `1dd74333-ee02-40da-9c93-cf8fd787c129` loader pins an older commit (rev 184, pin `f77f6f23`, the postgame "The Win" edition). Rollback pins, newest first: `f77f6f23` (current live), `e698dba7`, `0667bc89`. LESSONS 120s rule: never rebase or force-push a branch holding a live pin; merge with a merge commit (or land on `main` first) and pin the `main` commit.
1. Merge the PR (merge commit). Take the full 40-hex SHA of the commit that contains `sports-live/magazine-duke.js`.
2. `python3 deploy/duke-pregame-magazine-20261201/make-loader.py <sha> > /tmp/duke-loader.html`. It prints the loader (dark splash, eight-second fallback; only the two pins, bundle name and marker comment differ from the live shape) and on stderr its length, fingerprints, the bundle's size and sha256 at that commit, and the CDN check. If `cdn.jsdelivr.net` answers 403 (package size), re-run with `--host fastly.jsdelivr.net`.
3. `curl -sS <printed URL> | sha256sum` must equal the printed sha256 (`f38b0028...` for this build).
4. GET embed `1dd74333`, save its live HTML as the rollback, then guarded in-place PATCH at the current revision changing only `embedData.html`; no site publish. Keep the Game Center loader `bd00e5e4` as is.
5. Verify live at 390 and 1366: `#gbm-magazine-page.pg[data-issue="2026-12-01-duke-at-florida"]` once, the cover shows No. 3 Florida against No. 13 Duke, no overflow, and `#gbgc` appears under the cover from 5 p.m. ET.
6. **Rollback:** re-pin to the previous loader HTML you saved, or rebuild it with `deploy/magazine-2026/postgame-fsu/make-loader.py <full sha of f77f6f23>` (then `e698dba7`, `0667bc89`; find the full SHAs with `git rev-parse`).

## Refreshing before ship
`python3 deploy/duke-pregame-magazine-20261201/build_issue.py && MAG_VARIANT=duke node sports-live/build-magazine.mjs` re-reads ESPN (leaders, polls, injuries, schedules) and rewrites the read stamp; it warns if ESPN now lists an injury or the leaders changed. Commit the regenerated issue and bundle (the CDN serves committed bytes only). Optionally upload `cover-1600x900.png` to Wix media and put its id in `cover.image` of `copy.json` so the homepage Magazine card (`window.__GBM_MAG_EDITION__`) gets a cover image; none is set now, so the card has no cover image from this edition.

## Not done / limits
No Wix writes, no uploads, no sends. The AP poll page and Duke Athletics were unreachable (403). The cover is a pre-rendered PNG set plus the same art in the page; no Chris Spears basketball photo was found in the repo, so there are no photos of people on the cover. Older editions' committed bundles are already out of date against the current build script on `main` (same with the unmodified script); not touched here.
