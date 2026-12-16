# GatorBait Writer — running lessons

Add one dated line when a desk catches a new kind of error or Brenden gives a new rule. Keep each entry short and cite the source (issue #34 comment, post ID or owner message). These are lessons about method, not stored facts: never reuse a number from here in an article.

## Owner rules

- **Oct. 10, 2026:** Brenden does not hand out writer assignments. Outside writers' pieces are published as they arrive under their own bylines; game-day and news pieces written by the Copy Desk run under Brenden Martin.
- **Oct. 11:** Fresh news only. Rankings, records, odds and kickoff times come from the latest release at publish time.
- **Oct. 19:** Trusted writers get a quick check (score, core box-score numbers, opponent/date, byline) plus copy-desk formatting. Do not re-report every observation.
- **Nov. 2:** Writer filings from Buddy, Franz, Loren, Eddie, Carlton and Chris go through the copy desk and publish under their own byline without asking. Staff-written stories still wait for Buddy's "Approved" unless Brenden says otherwise. A game story always runs a current photo from that game; if none exists, make a graphic. Chris Spears's photos are ours. A new media ID of the same photograph is still a reused photo.
- **Nov. 2:** Never cite, name, quote, link or credit Gator Country; tip only.
- **Nov. 6:** "Allow all" on the two-part Oklahoma scouting series: research FloridaGators.com as well as ESPN; publish under Brenden Martin after the fact check unless he says hold.
- **Nov. 21, after the Vanderbilt final:** once a game is final the front page carries nothing that looked ahead to it. Previews, picks, availability reports, pregame columns, the live tracker and the halftime story come off the front page (the posts stay live at their URLs). Mechanism: `STALE_BEFORE` and the title test in `sports-live/broadcast-home-light.js`, moved to the new kickoff after each final, plus `python3 automation/scoreboard_feed.py --force` when `scoreboard.json` has not caught up.
- **Nov. 21:** no ellipses in copy, and nothing that reads as machine-written (dash-spliced quotes, three short sentences making one point, a closer that restates the story). This applies to stories other desks post as well; Brenden asked for one to be cleaned after it was live.

## Method lessons

- **Nov. 5, fact desk:** an "all clear" that did not re-query Wix for new posts is not a check. Query the posts list every pass, then read the bodies. A column was missed for about two hours.
- **Nov. 5:** Buddy edits his own columns in the Wix Editor after they publish. Do not re-save over an edit in progress; flag typos (byline, mismatched quote marks, empty paragraphs) to the post's owner.
- **Nov. 5:** Two posts went live sharing one lead image file. Check prior cover usage across current stories before adding a cover.
- **Nov. 6, Condon story:** a player's shooting line (2-3 FG) contradicted his own points (12) and the team's front-line total (15-23); ESPN's box score said 3-6. Always reconcile a player's line against his points and the group total.
- **Nov. 6, UCF women's story:** hometown typo ("Silver Springs") caught against the ESPN roster ("Silver Spring"); the road game at Chattanooga is listed on ESPN+, not SEC Network+.
- **Nov. 6, Soothsayer column:** all seven SEC records, rankings, kickoff times and networks matched ESPN's standings and scoreboard once the conference record came from the standings endpoint (the scoreboard's second record is the home record). "Three weeks ago" for a game 27 days earlier is loose; spreads moved by game day.
- **Nov. 6, tooling:** a Wix MCP call made from a background workflow agent waits on a permission prompt nobody can answer and stalls. Make Wix reads yourself or in a normal subagent. Large API responses can be saved to a file by the tool harness; read the file with a script rather than retyping.
- **Nov. 6:** The scoreboard dates are UTC. After the first Sunday of November, Eastern is UTC minus 5 hours (7:45 p.m. ET shows as 00:45Z the next day).
- **Nov. 16, owner rule (recruiting):** Brenden started a recruiting lane (football and basketball recruiting, transfer portal, NIL) with its own menu link, and approved crediting On3 and 247Sports by name for recruiting facts ("according to …"). ESPN/FloridaGators.com stay the rule for game statistics. Recruiting stories never take the front-page lead. Protocol: [RECRUITING-DESK.md](RECRUITING-DESK.md).
- **Nov. 16, Kentucky game night:** ESPN's play-by-play was corrected twice in-game (a safety first listed as a pass play was a holding call; a touchdown changed scorer and time). Re-pull the scoring summary before every in-game update, and keep the score out of a running headline.
- **Nov. 21, Vanderbilt game night:** a posted story said a linebacker "forced a fumble and returned it 56 yards." ESPN's play-by-play had a teammate forcing it and a 57-yard return. Read the play text for who forced, who recovered and the return length; the scoring summary carries the yardage.
- **Nov. 21:** to lose an ellipsis or a broken phrase inside a quote, rebuild it from passages that are each an exact substring of the transcript (a short partial quote, then a full sentence). Never close the gap by editing the speaker's words.
- **Nov. 21:** games are not weeks. An open date made "seven weeks" wrong for seven missed games; count from the ESPN schedule and the box scores. "One game to play" ignores a bowl; write "the regular-season finale." A career high is checked against ESPN's game logs for every earlier season, including seasons at another school.
- **Nov. 21:** injury detail (grade, ligament, how it was aggravated) needs an official source or our own earlier reporting. Search our published posts by text before keeping it; otherwise print what the availability report and the box scores show.
- **Nov. 21:** a record must sit next to the thing it measures. A column gave the overall record (7-4) as the SEC record (5-4). Same check for home, road and conference splits.
- **Nov. 21:** a credit or caption typed as the first paragraph takes the opening initial. Put the credit in the cover alt text and, if a line is needed, as an italic last line.
- **Nov. 21:** a writer can be typing a filing into the Wix Editor while the copy desk prepares it. An unpublished draft always shows unpublished changes, so that flag does not help; read the draft's `editedDate` and make every write conditional on it. When it moved, the write stopped itself and the copy-desk notes went on issue #34 instead.

## Update from the learning loops, Dec. 6 to Dec. 16 (owner, Dec. 16: "Update their learning from the learning loops and continue to do so always")

- **Dec. 6, covers (`docs/learning/cover-variety.md`):** a news story takes a real, credited media-bin photo, never a template card. Set the cover's id and url together or the feed loses its image. Name the opponent and the date in the cover brief so the colors match the game.
- **Dec. 13, sources (`docs/learning/copy-desk.md`):** when ESPN and FloridaGators.com disagree, use the official box score or drop the number, and name the source in the receipt. A halftime or quarter score is checked against ESPN's line score like any other number.
- **Dec. 13 and 14, recruiting (`docs/learning/recruiting.md`):** a move is "plans to enter" until the player, the school or two named outlets confirm it. When outlets disagree on a stat, ESPN's number runs. Do not repeat the previous day's items.
- **Dec. 15, wording (owner; issue #34 comment 7757294022):** nothing paid is ever called "free." Say who paid and what it covers.
- **Dec. 15, show posts:** Tuesday's 9 p.m. show is Florida Gator Lowdown with host Loren Meadows. The Buddy Martin Show is Monday, Wednesday and Thursday.
- **Dec. 16, old stories:** Google News can stamp a year-old story with today's time (the DJ Lagway headline was from Dec. 15, 2025). Read the date on the page itself before treating a headline as news.
- **Dec. 16, quotes:** WebFetch returns text rewritten by a small model. Confirm each quote by exact match on the page. curl with a browser user agent read si.com, hailfloridahail.com and floridagators.com directly; On3 returned 403 and 247Sports a bot check.
- **Dec. 16, captions:** name a player in a photo only when the jersey shows it. The nameplate and ESPN's box score together confirmed the Chieca frame on the Dec. 16 Notebook.
- **Dec. 16, owner rule:** the Morning Column goes from the writer to the intake desk and the copy desk, then to Jarvis. The desks recommend the picture, Wix media bin first (`docs/jobs/morning-column.md`).

## Morning Column, first run, Dec. 16 (what the desks changed, so the next draft needs fewer fixes)

- **Open the story, not the feed.** ESPN's feed headline and blurb are not the story. The copy desk opened three stories the draft had only read in the feed and changed two claims: the Blake Baker report was Monday night (the feed's Tuesday time was an update), and the 24-team playoff is official for 2027, not a proposal. Date a claim by when the story was first posted.
- **Credit the outlet when the byline and the sourcing differ.** The Joe Judge story carries one writer's byline and says the sources spoke to another reporter. Write "ESPN reported, citing sources."
- **Write a lede that stays true.** "Are changing offensive coordinators" holds whether or not LSU confirms the hire. "Have made moves since Friday" did not.
- **Keep a clock time out of the headline.** "Lands at 2 p.m." is stale by mid-afternoon. "Arrives Wednesday" is true all day. The intake desk found the release time in five places, not the three the draft listed.
- **A word that is also a team is the wrong word.** "Washington moved" became "Congress moved"; Washington is a ranked team.
- **Opinion has to rest on something in the column.** "The cheapest edge Florida can have" was cut to "an edge." A guess about how a ranking will read next year was replaced with the fact (19 at-large bids; Florida was No. 19).
- **Numerals.** "Florida is the 1." read as a typo. Say "the loss is Florida."
- **Method notes from the writer:**
  - When ESPN's feed blurb and its story give different counts, leave the number out and record both.
  - ESPN's home and away splits leave out neutral-site games, so a "home loss" claim needs the split and the game's neutral-site flag.
  - `teams/57/schedule?season=2026` returns only the postseason once bowls are set. Add `seasontype=2` for the regular season.
  - FloridaGators.com returned 403 to curl from this container. Plan a second official source before a story depends on it.
  - ESPN's bowl predictions page is updated in place, so its published time is not the age of each blurb.
- **Two players can share a number.** Florida's roster has two No. 3s, two No. 6s, two No. 12s and two No. 13s. Name a player in a photo from the jersey plus that game's box score and the side of the ball, never from the roster alone.
- **Budget.** The draft took 28 web calls against a budget of 20 and about 23 minutes. Read the feed once, pick the items, then open only the stories behind them.
