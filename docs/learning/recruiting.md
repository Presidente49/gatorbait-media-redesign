# Peer loop: Recruiting facts (reviewer: independent re-check agent)

First cycle, Dec. 11, 2026. Sample: the 7:51 a.m. Notebook, the 1:51 p.m. breaking sweep, the Wilson watch runs, the Google Alerts read.

## Log

- 2026-12-11 WIN: 1:51 p.m. sweep found nothing new and posted nothing; checked against the live blog feed so it did not repeat Dec. 10 stories.
- 2026-12-11 MISS (watch tool): portal-gap-check parsed the headline "Gators Get Amazing QB News Prior to the Portal Opening" as a player named "News Prior". It also flagged DJ Lagway as "leaving" though he is at Baylor.
- 2026-12-11 NEAR MISS: StickToTheModel's tracker listed Dallas Wilson as "plans to enter" (Dec. 8) from one unvetted X account. WRUF (Dec. 9) and the Gainesville Sun (Dec. 7) did not list him. Held under the two-outlet rule.
- 2026-12-11 WIN: Google Alerts (Brenden's Gmail) cross-checked against our coverage; the Collins firing (Dec. 8) was already ours Dec. 9. One alert pointed to Gator Country and was ignored per rule.
- 2026-12-11 OPEN: the stadium financing story has two figures ($1.45 billion on FloridaGators.com and Yahoo; $1.373 billion in the Orlando Sentinel). Do not publish until reconciled against the school's own release.

## Change one thing (this cycle)

Add Google Alerts (Brenden's Gmail, sender googlealerts-noreply@google.com) as a read-only lead source in every Recruiting Desk and Master Control sweep. Leads only; facts still need two named outlets.

## Proposed (needs a tool PR, not made here)

portal-gap-check: skip names that contain no capitalized first and last name, and skip players whose current team is not Florida. Aggregator trackers (one X account as source) never count as an outlet.

## Next cycle

Re-sample five sweeps. Score: stories that repeat a prior day (target 0), single-source items published (target 0), false-positive names from the gap check. Close after two clean cycles.

## Log (Dec. 13)

- Dec. 13 sample: repeats of a prior day 0; single-source items published 0 (Abrams and Hester worded "plans to enter," two outlets named; DJ Coleman tackle count taken from ESPN's 41 after On3 and Gators Wire said 42). False-positive names from the gap check: 0 seen. Tracker embed repinned so /recruiting shows Abrams, Hester, Bronaugh.
- Dec. 13: Notebook posts are the strongest recruiting traffic (about 117 to 212 sessions per post within a day). Clean cycle 1 of 2.

## Log (Dec. 14)

- Dec. 14 sample: repeats of a prior day 0 (Hester and Abrams left out on purpose); single-source items published 0 (On3's two Martenson stories read as summaries only and labeled that way). False-positive names from the gap check: 2 ("News Prior" is a headline fragment, "DJ Lagway" is a Baylor QB). Clean cycle 2 for repeats and single-source; not clean for false positives.
- Dec. 14 change one thing: recruiting/portal-gap-ignore.json plus an `ignore` argument in tools/recruiting/portal-gap-check.mjs (with a test), so known false positives stop appearing. Cooper Martenson added to the tracker as a 2028 Target (PR #769, merged). Re-sample next cycle: false positives target 0.

## Log (Dec. 16)

- Dec. 16 sample: repeats of a prior day 0; single-source items published 0 (Evan Chieca's return rests on Sports Illustrated and Hail Florida Hail, both citing his own post). False-positive names from the gap check: 0 with the ignore list. One stale story caught by hand: a Yahoo "DJ Lagway" headline in the search results was dated Dec. 15, 2025, and was dropped. Every quote was matched word for word against the saved page before it went in. One open lead (a Dec. 14 "former four-star recruit" item with no name) was left out and goes to the afternoon sweep.
- Dec. 16 near miss: the first parse of ESPN's game log showed 0 yards a game because the labels and the numbers were zipped out of order. Re-read from the raw stat arrays before writing (Vanderbilt 1 catch, 19 yards; Missouri 1 catch, 11 yards). Rule: when a parsed stat looks wrong, print the raw array beside its labels before trusting or dropping it.
- Dec. 16 change one thing: read the date line of every outlet story before it enters the sources file; a headline with no 2026 date on the page is not used. The cover was picked during research (frame 38, jerseys 85 and 9 readable), so the publish did not wait on art. Clean cycle 1 of 2 for false positives.
- Dec. 16, 1:51 p.m. ET sweep: nothing breaking, so no post. The feed (read 1:41 p.m.) shows no commitment, flip, decommitment or signing in 24 hours, the class at 27 and 3 on ESPN, and no football or basketball portal move. Run from the feed and the gap check without a research agent, to save usage after the morning's limit. Open leads for the next Notebook, not yet read by the desk: Florida volleyball's two portal additions and Becca Kelley's signing (Gators Wire and FloridaGators.com headlines, Dec. 15) and two outside hitters reported to be leaving (WRUF, Dec. 15). Left out on purpose: a single-outlet arrest report about a former commit (football facts only).
- Dec. 16, 7:51 p.m. sweep, no post. Class unchanged (the watch saw no commitment, flip, decommitment or signing in 24 hours) and the portal tracker already lists ten players who plan to leave, TJ Abrams among them. Open lead for the Dec. 17 Notebook, sourcing met: linebacker Ty Jackson announced on X on Dec. 16 that he re-signed for 2027 (On3, 3:35 p.m.; SI's Cam Parker, 6:51 p.m., who counts him as the sixth returnee after Jayden Woods, Aaron Philo, Bailey Stockton, DJ Coleman and Evan Chieca). Check the tackle count before it runs: SI says 26 tackles, two for loss, one sack and two forced fumbles in 11 games; ESPN's player page read at 7:55 p.m. says 25 tackles, one sack and two forced fumbles. Use one source and name it. Held to the morning on purpose: Coleman's and Chieca's returns ran as Notebook leads, and the site had already sent six new-post emails on Dec. 16. Not confirmed and not to run alone: Heavy's "linked to" items (Tarleton State lineman Seven Cloud, Duke running back Nate Sheppard, a former Miami tackle recruit).
- Dec. 17 morning run: the Notebook led with two linebackers re-signing, Ty Jackson and Aaron Chiles, and was live at 7:59 a.m. It was built directly from the watch feed and a handful of fetches, with no research agent (the Dec. 16 usage rule). The outlets disagreed with each other and with ESPN: SI and Hail Florida Hail named different games for Jackson's starts, SI's tackle totals ran one higher than ESPN's for both players, and SI called Chiles the sixth returnee while its own list made him the seventh. The story used ESPN for every number, counted the returnees from the list and left the starts out.
- Dec. 17 homepage order: the Notebook was published, then moved to 12:28Z with one `UPDATE_PUBLISH` (`firstPublishedDate`), five minutes behind Franz Beard's column, and the homepage lead was read in the browser afterward. That is the Dec. 9 rule for notebooks. The guard refuses to write when no Franz or Buddy post is newer than the planned time.
- Dec. 17 change one thing: when two outlets disagree on a detail and ESPN or FloridaGators.com cannot settle it, the detail stays out and the receipt says so.
