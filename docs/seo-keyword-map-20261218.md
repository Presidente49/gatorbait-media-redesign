# SEO keyword map and internal-link plan, Dec. 18, 2026

Read-only research for the GatorBait News front page and our category pages. Nothing on the live site was changed. Every suggested link is internal. Outside sources are named in plain text only.

## What this is and what it is not

- **No search-volume numbers are in this file.** OpenRush returned HTTP 402 (out of credits) on every call. OpenSEO has 500 credits but no project exists for gatorbaitmedia.com, and creating one is a write to Brenden's account, so it was not done. Google Ads keyword data (adcopilot) is not connected. Demand is shown as a judgment tier (A high, B medium, C low) from how crowded the results page is and how the queries behave in season. Treat the tier as unmeasured.
- **To get real volumes:** add OpenRush credits, or create an OpenSEO project for gatorbaitmedia.com (about 54 credits per seed), then run `get_keyword_metrics` on the query column below. The map does not change shape, only the order.
- **Page facts below were read live today** (curl, status codes, title tags, meta descriptions, sitemap). Results-page evidence came from Firecrawl instant search, four queries.

## What exists today (verified Dec. 18)

| URL | Status | Title tag now | Meta description now |
|---|---|---|---|
| `/` | 200 | GatorBait Media \| Florida Gators News, Recruiting & Analysis | Present |
| `/florida-football-schedule` | 200 | Florida Football Schedule \| GatorBait Media \| Florida Gator News | **Missing** |
| `/florida-football-roster` | 200 | Florida Football Roster \| GatorBait Media \| Florida Gator News | **Missing** |
| `/2027-florida-gators-football-schedule` | 200 | Florida Gators 2027 Football Schedule \| GatorBait Media | Present |
| `/gatorbait-media-blogs` | 200 | Latest Florida Gators News & Analysis \| GatorBait Media | Present, plus max-image-preview |
| `.../categories/gator-football` | 200 | Gator Football | Present |
| `.../categories/gator-basketball` | 200 | Gator Basketball | Present |
| `.../categories/gator-womens-basketball` | 200 | Gator Women's Basketball | Present |
| `.../categories/gator-recruiting` | 200 | Florida Gator Football Recruiting News | Present |
| `.../categories/gatorbait-news` | 200 | GatorBait News | Present |
| `.../categories/gator-breaking-news` | 200 | Gator Breaking News | Present |
| `/the-buddy-martin-show` | 200 | not read | Present |
| `/recruiting` | 301 to the recruiting category | n/a | n/a |
| `/transfer-portal` | 301 to `.../gator-recruiting?portal=` | n/a | n/a |
| `/news` | 301 to `/gatorbait-media-blogs` | n/a | n/a |
| `/florida-football-stats` | 301 to **`/groups`** | n/a | n/a |
| `/gatorbait-news`, `/stats`, `/scores`, `/recruiting-tracker`, `/transfer-portal-tracker`, `/florida-basketball-schedule`, `/florida-basketball-roster`, `/florida-basketball-stats` | **404** | n/a | n/a |

The pages sitemap lists only 18 pages: no stats, scores, basketball or tracker page is in it.

## What the results pages look like (Firecrawl, Dec. 18)

- **Schedule queries:** Instagram, Facebook answers, Saturday Down South, 247Sports and the school's own release lead. A fast, complete, dated schedule page can compete; thin pages cannot.
- **Transfer portal tracker:** 247Sports, Sports Illustrated, WRUF, Gators Wire, Gainesville Sun, On3. Every one is a single running, dated tracker page updated daily. We run the tracker inside the recruiting category page behind a query string, so it has no URL of its own to rank.
- **Basketball roster, schedule, scores:** the school's official pages, Sports Reference, ESPN, Hoops Nightly, Sofascore. This is a stats-first results page. A news category page will not rank for it.
- **Recruiting class:** On3, 247Sports, USA Today, ESPN, Alligator, Yahoo. Class-list pages dominate; we have the signee board but it sits inside a category page.

## Keyword map

Title tags are 60 characters or fewer and carry no site name (house rule). Meta descriptions are 120 to 160. "Exists" means live today. "BUILD" means no in-house page owns it. Internal links listed are links to add, from the named source page, to the owner page.

| # | Query (head term) | Demand tier | Owner page | Status | Title tag suggestion | Meta description suggestion | Internal links to add |
|---|---|---|---|---|---|---|---|
| 1 | florida gators football schedule | A, spikes at kickoff and on schedule release | `/florida-football-schedule` | Exists, **no meta, weak title** | Florida Gators Football Schedule 2026 and 2027 | Every Florida Gators football game with date, time, TV and result, plus the 2027 SEC schedule, from the GatorBait Media newsroom. | From the home page nav and the Gator Football category header; from `/2027-florida-gators-football-schedule` and every schedule story (Dec. 9-10 stories) to this page with anchor "full Florida football schedule" |
| 2 | florida gators 2027 football schedule | A until the 2027 season | `/2027-florida-gators-football-schedule` | Exists, good meta | Florida Gators 2027 Football Schedule: Dates and Opponents | Florida's 2027 football schedule: seven home games, the SEC slate, open dates and the Georgia game in Tampa. Download the schedule. | Link to and from #1; link from the 2027 schedule stories and from `/florida-football-roster` ("who is back for 2027") |
| 3 | florida gators football roster | A, peaks in August and after the portal | `/florida-football-roster` | Exists, **no meta, weak title** | Florida Gators Football Roster 2026: Every Player | The complete 2026 Florida Gators football roster by number, position, class and hometown. Updated after every portal and signing change. | From every recruiting and portal story to the player's roster line; from the signee board; from #1 |
| 4 | florida gators football (news) | A | `.../categories/gator-football` | Exists, **title is two words** | Florida Gators Football News, Analysis and Columns | Daily Florida Gators football news, game recaps, SEC analysis and columns from Buddy Martin, Franz Beard and the GatorBait Media staff. | From home page lead stories; from every football story's category chip; from #1 and #3 |
| 5 | florida gators transfer portal | A, huge Dec. 1 to Jan. 13 | **BUILD** a stand-alone tracker URL, `/florida-gators-transfer-portal-tracker` (today `/transfer-portal` 301s to a query string on the recruiting category page) | Gap | Florida Gators Transfer Portal Tracker: Ins and Outs | A running list of every Florida Gators transfer portal entry and addition, with position, class and status. Updated daily. | From all portal stories (Dec. 1 to 17 set) with anchor "Florida transfer portal tracker"; from the Gator Football and Recruiting category headers; from the roster page |
| 6 | florida gators recruiting 2027 class | A, B outside signing windows | **BUILD** a stand-alone page for the signee board, `/florida-gators-2027-recruiting-class` | Gap (board lives in the category page) | Florida Gators 2027 Recruiting Class: All 27 Signees | Every member of Florida's 2027 football class with position, hometown and rating, plus what the signing day haul means for the Gators. | From the signing-day stories and the class story ("What Florida's 2027 class fixes"); from the Recruiting category header and the magazine page |
| 7 | florida gators recruiting news | B | `.../categories/gator-recruiting` | Exists | Florida Gators Recruiting News and Commitments | Florida Gators recruiting news, commitments, signing day and transfer portal coverage from GatorBait Media's recruiting desk. | From each Recruiting Notebook post; to #5 and #6; to `/ask` if live |
| 8 | florida gators basketball | A in season | `.../categories/gator-basketball` | Exists, **title is two words** | Florida Gators Basketball News, Scores and Analysis | Florida Gators men's basketball game recaps, player analysis, SEC coverage and recruiting news from GatorBait Media, updated after every game. | From basketball stories (Duke, Georgia Tech, Vermont set); from the home page basketball row; to #9 to #11 once built |
| 9 | florida gators basketball schedule | A in season | **BUILD** `/florida-gators-basketball-schedule` (404 today) | Gap | Florida Gators Basketball Schedule 2026-27 | The full 2026-27 Florida Gators men's basketball schedule with tip times, TV channels and final scores, updated after every game this season. | From basketball stories and the category header; from #8 |
| 10 | florida gators basketball roster | B | **BUILD** `/florida-gators-basketball-roster` (404 today) | Gap | Florida Gators Men's Basketball Roster 2026-27 | The 2026-27 Florida men's basketball roster with number, position, class and height, plus the six signees joining for 2027. | From the signees story ("The ink is dry") and "two rosters compared"; from #8 and #9 |
| 11 | florida gators scores | A on game days | **BUILD** one scores page, `/florida-gators-scores`, for all sports (404 today) | Gap | Florida Gators Scores and Results: Football, Basketball | Latest Florida Gators scores and results across football and basketball, with a link to each game's GatorBait recap and box score details. | From every recap to the scores page; from the home page scoreboard strip; from #1 and #9 |
| 12 | florida gators stats | B | **BUILD** `/florida-gators-football-stats` (today `/florida-football-stats` 301s to the Groups feed) | Gap, and a broken URL | Florida Gators Football Stats 2026: Team and Players | Florida Gators 2026 football team and player statistics, leaders by category and game results. Stats from ESPN and FloridaGators.com. | From recaps that cite numbers; from the roster page; from the Gator Football header |
| 13 | florida gators women's basketball | B | `.../categories/gator-womens-basketball` | Exists | Florida Gators Women's Basketball News and Recaps | Florida Gators women's basketball game recaps, results, player news and season coverage from GatorBait Media, updated after every game. | From each women's basketball recap; to a women's roster and schedule page if built |
| 14 | florida gators breaking news | B, news spikes | `.../categories/gator-breaking-news` | Exists | Florida Gators Breaking News: Latest Updates | Breaking news and urgent updates on Florida Gators football, basketball and recruiting, reported and checked by the GatorBait Media newsroom. | From every breaking item; from the News front page lead block |
| 15 | gatorbait news / florida gators news today | B, brand plus daily | `.../categories/gatorbait-news` (today `/gatorbait-news` is 404) | Exists as category; short URL missing | GatorBait News: Florida Gators Daily Roundup | The daily GatorBait News roundup of Florida Gators football, basketball, recruiting and the Buddy Martin Show, with our full story on every item. | From the home page and nav; from each daily roundup post; add a 301 `/gatorbait-news` to the category |
| 16 | buddy martin show | B, brand | `/the-buddy-martin-show` | Exists | The Buddy Martin Show: Florida Gators Live Show | Watch The Buddy Martin Show live and catch the latest episodes on Florida Gators football, recruiting and SEC news, with Buddy Martin and guests. | From every "LIVE NOW" post and the show category; from the News front page |

Reading the demand tier: A means a head term with a crowded results page and strong seasonality, B means a narrower or brand query. These are not measured.

## The 10 best moves, in order

1. **Add meta descriptions and real titles to `/florida-football-schedule` and `/florida-football-roster`.** Both have none and both carry a 66-character title with the site name. This is the cheapest fix and hits two tier A queries. Wix SEO settings, no embed.
2. **Build a stand-alone portal tracker URL** (`/florida-gators-transfer-portal-tracker`). Every competitor ranks with one running page; ours hides behind a query string on the recruiting category page. The window is Jan. 4 to 13, so this has about two weeks of lead time.
3. **Build a stand-alone 2027 class page** from the existing signee board and link every signing-day story to it.
4. **Fix `/florida-football-stats`.** It redirects to the Groups feed. Point it at a real stats page or remove the URL from every page that links it.
5. **Retitle the five category pages** that carry two-word titles (Football, Basketball, Women's Basketball, Breaking News, GatorBait News) using the table above. Text only, no layout change.
6. **Build the basketball trio** (schedule, roster, scores) under the "own newspaper sections" work. Basketball is in season now and all three URLs return 404.
7. **Add `/gatorbait-news` as a 301 to the GatorBait News category,** and add the new pages to the Wix sitemap by creating them as real pages, not embeds on a category route.
8. **Link every recap and portal story to the owning page** with plain keyword anchors: schedule, roster, scores, tracker, class. This is the largest internal-link gain and costs only copy desk habit. Add a line to the house rules.
9. **Make the News front page link outward to our pages only:** each section header links to its category, each roster or score mention links to the owner page. No external links, per the standing order.
10. **Get real numbers, then reorder.** Add OpenRush credits or create an OpenSEO project, run `get_keyword_metrics` on the query column, and connect Search Console (house rules item G) so the map can be checked against our own impressions instead of tiers.

## Rules to keep (house rules, Dec. 18)

- SEO title 60 characters or fewer, no site name. Meta 120 to 160 characters.
- No outside link on any page. Sources are plain text ("per ESPN", "per FloridaGators.com").
- Stats only from ESPN and FloridaGators.com.
- Opinion is labeled and recruiting items need two outlets.

## Not done

- No volumes, no rank data and no backlink data (tools out of credits or not set up, see the top).
- No Wix write of any kind. All title and meta changes above are proposals for Jarvis and need Brenden's yes where they change public pages.
- The News front page widget itself was not touched.
