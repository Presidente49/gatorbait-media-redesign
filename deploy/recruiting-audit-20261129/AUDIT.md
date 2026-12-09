# Recruiting Desk audit, Nov. 29, 2026 (not deployed)

Brenden, Nov. 29: "update the recruiting page, make sure it's all correct, the transfer portal stuff is all correct, and that we're going other places besides ESPN."

Every read below was made Nov. 29 between 8:25 and 8:45 p.m. ET, so every `readDate` is `2026-11-29` and `meta.asOf` is unchanged. Nothing on Wix was created or changed. No post, email or GitHub comment was made. Rules: `skills/gatorbait-writer/references/RECRUITING-DESK.md`.

## Result

| | Rows |
|---|---|
| Rows before | 45 |
| Confirmed, no field changed (a second rating service and more sources added) | 27 |
| Changed (a displayed fact corrected, filled in or qualified) | 16 |
| Removed (no longer a Florida target) | 2 |
| Rows after | 43 |
| Wholly unverifiable rows | 0 (unverifiable **fields** are listed below) |

**Source coverage.** Every row now carries at least one non-ESPN outlet, and **31 of 43 rows carry two or more distinct non-ESPN outlets** (before: 29 of 45; the 3 2028 commits and 5 of 6 2028 targets had none).

| Group | Rows | 2+ non-ESPN outlets | 1+ non-ESPN outlet |
|---|---|---|---|
| 2027 commitments | 27 | 27 (247Sports, WRUF, SI) | 27 |
| 2028 commitments | 3 | 0 | 3 (247Sports) |
| Departures | 2 | 2 | 2 |
| 2027 targets | 7 | 1 (Benka-Coker: 247Sports, SI) | 7 (247Sports) |
| 2028 targets | 4 | 1 (Ham: 247Sports, SI) | 4 |

The 12 rows below two non-ESPN outlets are 2028 commits and targets. For them 247Sports was the only non-ESPN service that loaded: On3 and Rivals returned 403, and the Gainesville Sun and Gators Wire returned 402.

## What was read

| Service | Page | Result |
|---|---|---|
| 247Sports | Florida 2027 commit list, 247Sports view and Composite view (`?rankings=composite`) | 27 commits. Name, position, school, city/state, height/weight, commit date and ranks all match the file. Composite view added. |
| 247Sports | Florida 2028 commit list (Composite view; the 247Sports view shows no 2028 ratings) | 3 commits, with commit dates |
| 247Sports | Florida 2027 and 2028 target boards | 65 and 253 prospects, with tiers |
| 247Sports | Georgia 2027 commit list | Kennedee Jackson, Commit 6/13/2026 |
| 247Sports | 2027 Composite and 247Sports team rankings (updated 11/29/26 5:15 p.m. CST) | Florida No. 5 (287.70; 2/18/7) and No. 10 (261.24) |
| 247Sports | Florida 2027 football and basketball portal pages | 0 in, 0 out (football updated 11/29 5:07 p.m. CST; basketball 11/18) |
| ESPN | Recruit records (sports.core.api.espn.com) for all 43 rows plus both removed targets | Every stored ESPN rating matches; every commit still verbal to Florida; every target Undecided |
| WRUF | 2027 recruiting tracker, updated Nov. 17 | All 27 commits listed, with dates matching 247Sports |
| SI (Florida Gators On SI) | Nov. 18 class list (Van Norden story); July tracker; Nov. 19 Benka-Coker; Nov. 20 Ham; Nov. 5 Wright; Nov. 17 and Nov. 24 portal | See changes |
| News4JAX | Nov. 5 Brysen Wright | Verbal to Miami |
| Hail Florida Hail | Nov. 29 Darias Johnson; Nov. 28 and Nov. 29 Jadan Baugh | See changes |
| Gainesville Sun, Orlando Sentinel | Nov. 17, Nov. 28 (Yahoo syndicated copies) | Portal plan; no player named |
| NCAA | Figure 13-1 transfer windows PDF (Last-Modified Oct. 9, 2026) | Unchanged |

**Could not be read:** 247Sports to scripts (JavaScript bot check; read through WebFetch instead), On3 and Rivals (403 on every page), ESPN's class-rankings and school class pages (HTTP 202 with an empty body), Gainesville Sun and Gators Wire directly (402), FloridaGators.com (bot protection). The 247Sports default commit URL sometimes rendered "No Results"; the same list with a query string (`?sortby=rank`, `?rankings=composite`) loaded in full.

## Changes (before -> after, with sources)

### Corrections

| Row | Field | Before | After | Source |
|---|---|---|---|---|
| Joshua Benka-Coker (2027 target) | publicNote | "Took an official visit for the Vanderbilt game Nov. 21, per SI." | "Scheduled an official visit for the Vanderbilt game Nov. 21, per SI on Nov. 19. 247Sports lists him on Florida's target board." | SI, Nov. 19, says the visit was *scheduled* (per On3 and 247Sports). No outlet read confirms that it happened. |
| Joshua Benka-Coker | note | "ESPN lists Florida among his schools" | ESPN's record lists six schools, and Florida is not among them | ESPN recruit 274746 |
| Cain Van Norden (departure) | statusDate | 2026-11-17 | 2026-11-18 (the date SI reported it) | SI, Nov. 18, re-read, gives no day. Nov. 17 could not be confirmed (On3 403). |
| Cain Van Norden | publicNote | "Decommitted Nov. 17, per SI." | "SI reported his decommitment Nov. 18; the exact day was not confirmed. 247Sports lists him as an uncommitted prospect and ESPN as undecided." | SI; 247Sports target board ("Interested"); ESPN "Undecided" |
| Kennedee Jackson (flipped) | weight | 300 (ESPN) | 297 (247Sports, per the tracker's size rule) | 247Sports Georgia commit list |
| Darias Johnson (2028 target) | publicNote | "Has Florida in his top eight, per GatorBait's Nov. 18 story." | "Took his first Florida campus visit, and Florida is now a contender, per Hail Florida Hail on Nov. 29. Not on 247Sports' Florida 2028 target board." | No outlet read supports "top eight". Hail Florida Hail, Nov. 29, relays Swamp247. One outlet only, so it stays "Single report, unconfirmed." |
| Samuel Bailey (2028 commit) | city / height / weight / school | null / 6-6 / 300 / "Mae C. Jemison High School" | Huntsville / 6-5.5 / 290 / "Mae Jemison" | 247Sports 2028 list. ESPN's hometown field says Jemison, Ala., which is kept in the note. |
| Cyion Smith (2028 commit) | weight / school | 175 / "Blountstown High School" | 160 / "Blountstown" | 247Sports (S; ESPN lists him as a CB at 175) |
| Armani Strong (2028 commit) | height | 6-0 | 6-1 | 247Sports |

### Filled in

| Row | Field | Before | After | Source |
|---|---|---|---|---|
| Samuel Bailey | verified; Composite rating | false; none | true; 0.9866, No. 28 / OT 5 / AL 1 | 247Sports and ESPN both list him as a Florida commit (Commit 9/28/2026) |
| Cyion Smith | verified; commitDate; Composite | false; null; none | true; 2026-09-26; 0.8900, No. 389 / S 37 / FL 45 | 247Sports + ESPN |
| Armani Strong | verified; commitDate; Composite | false; null; none | true; 2026-06-28; 0.8750, No. 520 / WR 75 / FL 66 | 247Sports + ESPN |
| Kennedee Jackson | 247Sports rating | none | 95, No. 80 / OT 10 / GA 6 | 247Sports Georgia list (the columns read in order as national, position, state) |
| Asher Ghioto (2028 target) | verified; 247Sports rating; tier | false; none | true; 96; "Top Target" | 247Sports 2028 board + ESPN (Florida in his school list) |
| Hudson West (2028 target) | verified; 247Sports rating; tier; school | false; none; "Sarasota High School" | true; 90; "Top Target"; "Sarasota" | 247Sports + ESPN |
| Merrick Ham (2028 target) | 247Sports rating; tier; school | none; "Marietta High School" | 90; "High Choice"; "Marietta" | 247Sports; SI Nov. 20 (final eight) |
| Six 2027 targets (Roberts, Thompson, Aleu, Ellis: "Interested"; Waye, Lyons: "Scout Look") | publicNote | (none, or a school/position note) | Leads with their 247Sports target-board tier, so the page does not overstate Florida's interest | 247Sports 2027 board; ESPN lists Florida among each one's schools |

### Removed

| Row | Reason | Sources |
|---|---|---|
| Brysen Wright (2028 target) | Verbally committed to **Miami** on Nov. 5, 2026, over Florida and Texas. News4JAX says he will reclassify to 2027; SI lists him as 2028. | [SI](https://www.si.com/high-school/florida/brysen-wright-commits-to-miami-five-star-picks-hurricanes-over-florida-texas-01m6pdr63nyx), [News4JAX](https://www.news4jax.com/sports/2026/11/05/the-u-brysen-wright-makes-college-decision-official-chooses-hurricanes/) |
| Kendrick Harris (2028 target) | No named outlet read reports Florida interest. He is not on 247Sports' Florida 2028 board. ESPN only lists Florida among 23 schools. The only claim ("recently offered") was GatorBait's own Nov. 18 post. On3's Florida offer list returned 403. | ESPN 271407; 247Sports 2028 board |

Both are recorded in `meta.excluded`, which the page prints under Sources and method.

### Every 2027 commitment (all 27): confirmed, a second rating service added

The name, position, school, city/state, height/weight, verbal status and commit date of each matched on 247Sports, and the commit date also matched WRUF's tracker. Each now carries a 247Sports Composite rating beside the existing 247Sports and ESPN ratings, plus sources from WRUF (updated Nov. 17) and SI's Nov. 18 class list. The ESPN rating, overall rank and position rank were unchanged for every player.

| Player | Commit date | 247Sports Composite (rating, nat'l / pos / state) |
|---|---|---|
| Maxwell Hiller | Apr. 8 | 0.9990, 4 / 1 / 1 |
| Easton Royal | Oct. 11 | 0.9961, 7 / 1 / 1 |
| Raheem Floyd | July 7 | 0.9713, 64 / 5 / 4 |
| Elias Pearl | May 19 | 0.9563, 100 / 18 / 13 |
| Peyton Miller | Apr. 27 | 0.9544, 104 / 5 / 13 |
| Elijah Hutcheson | May 5 | 0.9518, 109 / 14 / 2 |
| Aamaury Fountain | Apr. 11 | 0.9363, 150 / 20 / 11 |
| Tramond Collins | Mar. 11 | 0.9360, 151 / 26 / 17 |
| Davin Davidson | Apr. 9 | 0.9341, 161 / 11 / 18 |
| Andrew Beard II | May 8 | 0.9281, 175 / 12 / 14 |
| Cahron Wheeler | June 5 | 0.9253, 189 / 17 / 4 |
| Ja'Bios Smith | May 29 | 0.9242, 197 / 19 / 18 |
| Amare Nugent | Jan. 24 | 0.9137, 258 / 29 / 23 |
| Zahmar Tookes | June 3 | 0.9075, 290 / 31 / 1 |
| Anthony Jennings | Apr. 25 | 0.9027, 324 / 42 / 29 |
| Kamarion Johnson | June 5 | 0.9003, 335 / 29 / 38 |
| Kailib Dillard | May 5 | 0.8951, 393 / 34 / 11 |
| Ellis McGaskin | June 6 | 0.8933, 416 / 36 / 19 |
| Tommy Douglas | Apr. 16 | 0.8933, 417 / 24 / 8 |
| Jackson Ballinger | Feb. 24 | 0.8911, 450 / 26 / 18 |
| Robert Geathers III | June 18 | 0.8822, 633 / 60 / 22 |
| De'Voun Kendrick | Apr. 27 | 0.8811, 668 / 78 / 58 |
| Kamauri Whitfield | July 6 | 0.8800, 699 / 76 / 61 |
| Terrance Grant Jr. | Nov. 17 | 0.8744, 901 / 66 / 22 |
| Moreno Fisher | Nov. 12 | 0.8656, 1198 / 97 / 38 |
| Aaron McWilliams | June 22 | 0.8256, 2266 / 5 / 232 |
| Jaydee Lane | June 8 | 0.8000, 2387 / 3 / 55 |

Integrity check: the Composite ratings split 2 at 0.9834 or above, 18 at 0.89 or above and 7 below, which reproduces the 2/18/7 star split on 247Sports' team page.

Sources for every row are in its `sources` and, new, its `sourceLog`: 247Sports commit list, ESPN player page, WRUF tracker and the SI Nov. 18 story.

### Class ranks (meta.classRanks)

| Service | Rank | Status |
|---|---|---|
| 247Sports Composite | No. 5: 27 commits, 287.70 points, 91.18 average, 2/18/7 | Confirmed; page updated 11/29 5:15 p.m. CST |
| 247Sports (own) | No. 10: 27 commits, 261.24 points, 89.59 average | Confirmed |
| ESPN | No. 4, secondhand (SI, Oct. 16) | **Unverifiable**: ESPN's class-rankings page returned empty to every reader. The page still shows it as "reported by SI, Oct. 16." |
| On3 | null | **Unverifiable** (403). The Nov. 12 figure in GatorBait's Nov. 16 post was not confirmed. |
| Rivals | null | **Unverifiable** (403). No dated secondhand report from the last week was found. |

### Latest moves (new, meta.latestMoves)

The class summary shows the two newest, each sourced:

- "Van Norden decommitted, reported Nov. 18 (SI)"
- "Grant flipped from Maryland, Nov. 17 (WRUF)"

Fisher committing Nov. 12 (WRUF) is stored but not shown.

## Transfer portal (recruiting/portal.json)

- **Windows:** re-read the NCAA Figure 13-1 PDF (Last-Modified Oct. 9, 2026). Football Jan. 4-13, 2027; men's basketball April 6-20; women's basketball April 5-19. All unchanged.
- **Moves:** 0 leaving, 0 coming in, 0 portal targets, confirmed on 247Sports (football updated 5:07 p.m. CST Nov. 29; basketball Nov. 18), on ESPN's three Florida news feeds (no portal item since Nov. 20), on SI, and in the Orlando Sentinel (Nov. 28).
- **Leads kept out as rumor:**
  - Heavy (Nov. 29) says Tramell Jones Jr. is "expected to enter." That is one outlet, and he has not announced.
  - Jadan Baugh is weighing the NFL draft (Hail Florida Hail, Nov. 28 and 29; deadline Jan. 13). That is not a portal move.
  - Muizz Tounkara's entry (SI, Dec. 8, 2025) was the previous cycle.
- **Notes added for Florida's stated plan** (`meta.status`, group `targets`):
  - "Coach Jon Sumrall said Nov. 17 he wants to add 10 to 12 'difference makers' from the portal rather than about 30 players, per SI and the Gainesville Sun." Sources: SI (Cam Parker, Nov. 17) and the Gainesville Sun (Kevin Brockway, Nov. 17), both read on Yahoo's syndicated copies. This replaces the Gainesville Sun-only note.
  - "SI wrote Nov. 24 that adding an experienced running back through the portal 'could make sense' for Florida. It named three backs to watch and said none is a confirmed Florida target." Source: SI (Michael Gaither, Nov. 24).
  - **Deviation from the brief:** the brief cited this as "expected to look for a veteran RB (SI via Hail Florida Hail, Nov. 29)." I could not find that Hail Florida Hail story. Its Nov. 28 and Nov. 29 Baugh stories do not mention it. SI's own wording is "could make sense," not "expected," so the note uses SI's wording and credits SI.

## Basketball

The recruits tracker covers football only; the page says so. The portal section covers men's and women's basketball, and was audited above. **Gap for the controller:** SI (Nov. 13) reports two signed Florida men's basketball 2027 recruits, Kamsi Awaka and Ian Condon. Adding basketball recruiting is a scope decision, so it was not added.

## Unverifiable fields

- Van Norden's exact decommitment day: shown as SI's report date, Nov. 18.
- ESPN, On3 and Rivals class ranks: see above.
- School conflicts kept as public notes:
  - Hutcheson: Roanoke Catholic per 247Sports and ESPN; North Cross per WRUF and SI.
  - Fountain: Dodge County per 247Sports and ESPN; Northside per WRUF and SI.
  - Majay Thompson: Crest per 247Sports; Shelby per ESPN.
- Florida's actual interest in the six 2027 targets beyond their 247Sports board tier ("Interested" or "Scout Look"). No outlet read today reports more for Roberts, Thompson, Waye, Aleu, Ellis or Lyons.
- No player's own X or Instagram post was read directly. WRUF quotes Royal's, Lane's and McWilliams' posts.
- A possible new 2028 target, Tyree Manning Jr. (SI, Nov. 11: Florida in his final three), was not added. Adding rows was outside "make sure it's correct."

## Schema and validator (backward compatible)

- `recruits[].sourceLog` (optional) holds `[{service, url, readDate, published?, read?}]`. `validate.mjs` checks the service, an https URL that must also appear in `sources`, and a read date no later than `meta.asOf`. `sources` stays a plain URL list, so the bundle pinned today (4d1a6a07) still accepts the live JSON. `sourceLog` is in the page's DROP list, so it never reaches the page.
- `meta.latestMoves` (optional) holds `[{text, date, reported?, source, url, readDate}]`. The validator checks the dates, the source and URL, and that the text carries no ranking.
- New tests: the sourceLog rules (and that rows without one still pass), and that every 2027 commit carries two or more non-ESPN outlets.

## Customer-QC page fixes (added by Jarvis to this PR)

1. **Deep link on live:** `jump()` now scrolls the element that actually scrolls: `document.body` when the body scrolls, otherwise `document.scrollingElement`. It no longer uses `window.scrollTo` and `window.scrollY`. The harness gained `?bodyscroll=1`, which reproduces the live body scroller. QA now checks that `body.scrollTop > 0`, that `scrollY` stays 0, and that the section lands 8 px under the top at every width.
2. **Under 1180 px,** the Transfer Portal follows the 2027 commitments. This is CSS only: `display: contents` on the two stacks plus `order`. Desktop is unchanged. QA checks the order at 320, 390, 430 and 1024 px, and the left column at 1366 and 1920.
3. **Portal empty state:** "Football portal window: Jan. 4-13. No Florida moves yet; every entry and commitment will be listed here." The basketball windows and the NCAA credit sit on a 13 px second line. Empty groups are hidden until they have rows. Notes for hidden groups go in one closed "Florida's portal plan" group. The portal group is now "Portal targets"; the recruit group is "High school targets."
4. **Plain intro** replaces the kicker: "Every Florida football commitment and target for 2027 and 2028, with the source for each." The years come from the data.
5. **Rank tiles:** "247Sports Composite (blend of all services)" and "247Sports' own ranking."
6. **The Verified badge is gone.** A badge shows only for "Single report, unconfirmed." The method and target text was reworded to match.
7. **Per-card "Read" dates** show only when they differ from the page's "As of" date. On cards, tiles and portal notes, none differ today.
8. **Tap targets:**
   - Summaries and Open all are at least 44 px tall (QA-checked).
   - Inline source links get `padding-block: 4px`.
   - The 12 px labels are now 13 px: badges, dt labels, tile class labels and tile small text.
9. **Source labels:** "GatorBait 1/2" is now "GatorBait, Nov. 16" / "GatorBait, Nov. 18", from `meta.stories` dates.
10. **Latest moves** line in the class summary; see above.

**Height budgets are kept:**
- 390 px: 1,394 px against a budget of 1,400. It was 1,449 before trimming.
- 1366 px: 666 px against a budget of 670.

To fit, Latest moves shows the two newest moves with last names (the brief's own style), the intro runs on into "As of," and the hero and signing-box padding drop by 2 px each.

## Checks run

- `node tools/recruiting/validate.mjs`: ok. `node tools/recruiting/validate-portal.mjs`: ok.
- `node --test tools/recruiting/test-recruiting.mjs tools/recruiting/test-portal.mjs`: 22 pass, 0 fail.
- `node tools/recruiting/build-recruiting.mjs --check`: bundle current, 108,844 characters (cap 150,000).
- `PLAYWRIGHT=/opt/node-tools/node_modules/playwright node tools/recruiting/qa-recruiting.mjs deploy/recruiting-audit-20261129`: **ok** at 320, 390, 430, 1024 (new), 1366 and 1920 px, and on the fixture at 320, 390 and 1366.
  - Every group opens and closes from the keyboard with the no-jump rule held.
  - No horizontal overflow; Barlow only.
  - The window-scroll and body-scroll deep links both work.
  - The screenshots in this folder come from this run.

## Deploy (for Jarvis; nothing done)

1. Merge the PR and take the merge commit SHA on `main`.
2. Check that `https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@<SHA>/sports-live/recruiting-tracker.js` returns 200 and contains `function scroller()`.
3. **Guarded SHA swap on embed 334a3a8d.**
   - Re-read the embed. Proceed only if it still pins `4d1a6a07633167cc5cd55723d2a00744a6104298` in both `__SHA__` positions.
   - Replace both with the merge SHA. No other change: the loader template is unchanged (tested).
   - Rollback is the same swap back to 4d1a6a07.
4. Verify on `/recruiting#portal` at 390 and 1366:
   - the page lands on Transfer Portal 8 px under the header (the body is the scroller live);
   - at 390 the portal follows the 2027 commitments;
   - every group is closed;
   - the section's first story starts within about 1,830 px (phone) and 1,144 px (desktop);
   - `scrollWidth` equals `clientWidth`.
5. **Until the swap, the live page fetches the new JSON through the old bundle.** That works but looks dated:
   - it still shows Verified badges;
   - Composite ratings appear as extra rating lines;
   - the two new portal notes appear inside the old Targets group;
   - Latest moves does not show.
