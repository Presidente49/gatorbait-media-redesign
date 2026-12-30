# 2027 Florida football schedule, printable PDF: sources and SEO

Built Dec. 24, 2026. Nothing here is live: no Wix write, no upload, no push. Rebuild with
`NODE_PATH=/opt/node-tools/node_modules node deploy/schedule-2027-pdf/build.cjs`.

## Files

- `index.html`: the page (Barlow and Barlow Condensed embedded as base64, no links, no images, no scripts).
- `florida-gators-2027-football-schedule.pdf`: US Letter portrait, one page, tagged, fonts embedded, 80 KB.
- `share.png`: 1200x630 preview image.
- `build.cjs`: builds all three; it fails if the page overflows the sheet.

## Sources

- S1: https://floridagators.com/sports/football/schedule/2027 (official schedule page). Read twice on Dec. 24, 2026:
  through Parallel web_fetch at 20:26 UTC (that copy was captured by the fetcher on Dec. 17) and live through
  Firecrawl (`maxAge: 0`) at about 20:30 UTC. Both show the same 12 games. Gives date, day, vs/at and city.
- S2: https://floridagators.com/news/2026/12/16/florida-football-announces-2027-schedule (Florida Athletics
  announcement, Dec. 16, 2026). Read Dec. 24, 2026, 20:28 UTC through Parallel web_fetch (copy captured Dec. 20).
  Gives the SEC games (asterisks), seven home games, Raymond James Stadium for Georgia, Ben Hill Griffin Stadium,
  and "Television time windows and network designations will be announced at a later time."

| Date | Opponent | Site | Time / TV | Source |
| --- | --- | --- | --- | --- |
| Aug. 28 | South Alabama | Home, Gainesville, Fla. | TBA | S1, S2 |
| Sept. 4 | Texas A&M (SEC) | Home, Gainesville, Fla. | TBA | S1, S2 |
| Sept. 11 | Charleston Southern | Home, Gainesville, Fla. | TBA | S1, S2 |
| Sept. 18 | at Mississippi State (SEC) | Away, Starkville, Miss. | TBA | S1, S2 |
| Sept. 25 | Open date | | | derived |
| Oct. 2 | LSU (SEC) | Home, Gainesville, Fla. | TBA | S1, S2 |
| Oct. 9 | at Tennessee (SEC) | Away, Knoxville, Tenn. | TBA | S1, S2 |
| Oct. 16 | Kentucky (SEC) | Home, Gainesville, Fla. | TBA | S1, S2 |
| Oct. 23 | Open date | | | derived |
| Oct. 30 | vs. Georgia (SEC) | Neutral, Tampa, Fla., Raymond James Stadium | TBA | S1, S2 (stadium: S2) |
| Nov. 6 | at South Carolina (SEC) | Away, Columbia, S.C. | TBA | S1, S2 |
| Nov. 13 | Arkansas (SEC) | Home, Gainesville, Fla. | TBA | S1, S2 |
| Nov. 20 | at Alabama (SEC) | Away, Tuscaloosa, Ala. | TBA | S1, S2 |
| Nov. 27 | Florida State | Home, Gainesville, Fla. | TBA | S1, S2 |

Notes

- TBA: every kickoff time and every TV assignment. S1 lists only general time windows; S2 says they come later.
- The two open dates are not printed by Florida. They are the Saturdays with no game between Aug. 28 and
  Nov. 27 (S1 gives every game as a Saturday). Our Dec. 16 story lists the same two. To drop them, remove the two
  `site: 'O'` rows in `build.cjs` and rebuild.
- "All games are on Saturdays" is from S1 (every row is "Sat").
- The Dec. 17 copy of S1 spelled one opponent "Charleson Southern"; the live page and S2 say Charleston Southern.
- Not used: ESPN's schedule API for season 2027 returned no events on Dec. 24, 2026, 20:26 UTC. The text-only
  schedule URL on FloridaGators.com came back through the fetcher as another school's page, so it was discarded.

## Our published story

- Post id `a652d332-a860-48ad-957b-5c865134d636`, site `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`.
- Title: Florida’s 2027 football schedule opens SEC play against Texas A&M, sends Georgia game to Tampa
- Slug: `florida-gators-2027-football-schedule-dates` (path `/post/florida-gators-2027-football-schedule-dates`)
- First published 2026-12-16T19:04:00Z, last published 2026-12-18T22:07:05Z.
- SEO title now: "Florida 2027 football schedule: Texas A&M opens SEC play"
- Meta description now: "Florida hosts seven games in 2027. See all 12 dates, the SEC opener against Texas A&M, the
  Georgia game in Tampa and the full schedule." No keywords set.
- Read-only query on Dec. 24, 2026. All 12 dates, opponents, sites, the two open dates, the Tampa venue and the
  "first since 1919" line match S1 and S2. No mismatch found.
- The post body already has a line "View and download the standalone 2027 Florida Gators football schedule".
  Its link target was not read (plain text only); check where it points before adding a second download line.

## SEO proposal (text only, not applied)

- SEO title (52 characters): Florida Gators 2027 Football Schedule: Printable PDF
- Meta description (149 characters): Florida Gators 2027 football schedule: all 12 dates, seven home games and
  Georgia in Tampa. Download the printable one-page PDF from GatorBait Media.
- Line for the post: Download the printable 2027 Florida Gators football schedule (PDF)
- PDF file name: `florida-gators-2027-football-schedule.pdf`
- Alt text for the preview image: 2027 Florida Gators football schedule graphic listing all 12 games, from South
  Alabama on Aug. 28 to Florida State on Nov. 27. Graphic by GatorBait Media.
- Focus keyword: Florida Gators 2027 football schedule. Secondary: printable Florida Gators schedule.
- The PDF's own document title is "2027 Florida Gators Football Schedule (Printable PDF) | GatorBait Media".

## Not verified

- Kickoff times, TV, and whether any date moves (Florida says times are subject to change).
- How the PDF will be hosted on Wix and what URL it gets.
- Rendering on a physical printer; checked on screen in colour and grayscale only.
