# GatorBait Studio rebuild: Phase 1 plan (Dec. 2, 2026)

Owner decision: Brenden said yes on Dec. 2 to rebuilding gatorbaitmedia.com as one clean Wix Studio design instead of the classic-Editor site plus stacked custom-code embeds. This supersedes the Nov. 29 "stay on embeds through the season" line in `skills/wix-master/SKILL.md`. Controller and production writer: Jarvis. This plan was written read-only: nothing on the live site (`18fb3a4e-d7f6-414a-aeb9-3047db3ea115`) was changed, and no Wix site, branch or plan was created.

## Recommendation, in one paragraph

Build the new design as a **Wix Studio branch of the existing site**, not as a new site. Wix now lets a Premium classic-Editor site get a "Studio version" (a branch) that **shares the same dashboard and data**: members, paid plans and their subscriptions, blog posts and comments, groups, contacts, email lists and automations, redirects and the domain. The old design does not carry over (we want that), the live site stays up while we build, and on cutover day publishing the Studio branch unpublishes the Editor one with no domain move. A brand-new Studio site would start with zero members and zero subscriptions; Wix has no way to move active paid subscriptions between sites, so that path would break every paying member. Cost: publishing the branch needs a Wix Studio site plan (Brenden's money call). Catch: once the Studio branch is published, Wix cannot republish the Editor branch, so the rollback is fix-forward, and the branch gets a long preview QA before cutover.

**Controller check:** #34 comment 7353282421 says "a separate build on a separate Studio site." The evidence below says a branch of the same site is safer for members, payments and SEO. Exactly what I would create, after the controller confirms: one Studio branch ("Wix studio version") on site `18fb3a4e…` via Sites, Site Actions, "Create a version on Studio". It is free, publishes nothing and touches no live data. Nothing else.

## 1. What the site is today (read-only inventory, Dec. 2, ~1 p.m. ET)

Sources: Wix REST reads through the Wix connector (embeds, blog, plans, members, groups, redirects, media) and the public sitemaps.

| Area | What exists | Carries over on a branch? |
|---|---|---|
| Site | Classic Wix Editor, Premium, custom domain, Velo enabled | Same site ID and domain |
| Pages (sitemap) | `/` , `/about`, `/contact`, `/magazine`, `/magazine/2022`, `/2021-gatorbait-magazine`, `/the-buddy-martin-show`, `/gatorbait-media-blogs`, `/groups`, `/members`, `/event-list`, `/tags`, `/policies`, plus app pages: `/post/<slug>`, blog category pages, `/pricing-plans`, `/account/*`, store, group pages. Routes drawn by embeds: `/recruiting`, `/roster`, stats on `/groups` (redirect from `/florida-football-stats`) | Page design does not carry over; slugs are matched automatically on branches made after mid-February 2026 (Wix help) |
| Blog | 4,884 posts, 30 categories (largest: Gator Recruiting 1,380, Gator Football 1,055, Featured Article 707, Gator Basketball 677, GatorBait Magazine 621, Franz Beard 474, Gator Breaking News 416); 8 archive categories are empty or near-empty | Yes, shared data; post URLs unchanged |
| Post template | Native Blog Post page restyled by 6 enabled embeds (template, normalizer, wide canvas, header, story front, Keep Reading) | Rebuilt natively as the Studio Blog Post page |
| Members Area | 2,648 members | Yes, shared |
| Pricing Plans | 11 plans (4 public: All Access annual/monthly, Magazine annual/monthly; 7 hidden incl. Gold, specialty rate, three Support tiers, VIP comp, free reader). 614 active plan orders right now, the bulk on All Access Annual and the legacy GatorBait Annual | Yes, shared; checkout inherits the Studio theme |
| GatorBait Board | Wix Groups: 9 groups (1 public "The GatorBait Board", 8 secret), all small | Yes, shared |
| Email | Blog new-post automation `e4ff0da9` (email + Spaces push), Email Marketing lists and campaigns | Site-level, shared; templates unchanged |
| Redirects | 118 (most from the 2024 import, `REDIRECTOR` source) | Site-level SEO data, shared; verify on preview |
| SEO | Page SEO set by API (`docs/PAGE-SEO-2026-09-28.json`), blog SEO patterns, robots.txt with the AI-crawler group, llms.txt, sitemaps, NewsArticle JSON-LD from embeds | Dashboard SEO shared; page SEO re-entered in Studio pages; JSON-LD rebuilt (below) |
| Other installed apps | eCommerce, Stores (V3), Events, Restaurants Menus and Orders, Forms, Forms & Payments, Invoices, Pay Links, Payments | Shared; Restaurants and Events look unused, keep untouched |
| Media bin | Years of staff photos, folders by game (for example `11.27.26 Florida football vs FSU`, 76 Chris Spears files) | Shared |

Also on the account: a Studio Two draft site "My Site" (`968d9bfa…`, created Nov. 21, free, unpublished). It is not part of this plan and is not touched.

## 2. Custom code today and where each piece goes

105 custom embeds exist; **59 are enabled** (about 404,000 characters of code, nearly all HEAD and ESSENTIAL), 46 disabled. The disabled ones are being archived by the parallel cleanup task (`deploy/wix-embed-archive-20261202/`, per #34 comment 7353282421) and are all **retire** here. The enabled 59 sort like this:

**A. Becomes native Studio design (37).** Site Styles, header, footer, sections and app widget design replace them outright.
- Shell and theme: Site Fixer v7.2, Compact Logo + Header v12, Light Theme v1, Sitewide Light Skin, Inner Page UI Layer, Sitewide Barlow Typography, Native Font Fix, First-paint guard, Readability and speed fixes, Page Transition v5, Universal Utility Footer v13, Policies & Compliance, Sign in opens the login box.
- Homepage: Sports Home v4 core, Home Styles, Home Code (Gazette), Home Backup Stories, Sports Feed Cards v11, TV + News Images v9.1, Visible bylines and distinct photography, Our Story + Support band, Site Pages v1.
- Sections: Section nav + SEO, Gator Football / Basketball / Women's Basketball / Gymnastics hubs, Staff and About directory.
- Article: Post template v1, Post header compact, Post wide canvas, Story Light Header + Live Scores (header part), Story front v1, Keep Reading.
- Membership: Join Funnel, Pricing Terms Note, Renewal clarity + membership phone fix (text and design move onto the Pricing Plans page and widget settings).

**B. Becomes a Velo/code component or a CMS collection (15).** These carry live data; they come back as Studio sections fed by CMS collections or Velo, and the data jobs that update them keep running from this repo.
- Magazine Live Issue (`1dd74333`) and Magazine PDF utility: a Magazine page with a CMS "Editions" collection; the edition renderer becomes a custom element or Velo page code. Paid PDF access moves to a Pricing Plans perk/page permission.
- Recruiting Tracker (`334a3a8d`) and Home Recruiting Band: CMS "Recruits" collection (from `recruiting/recruits.json`) with repeaters; the desk updates rows by API instead of repinning embeds.
- Florida Football Stats, Football Roster (`/roster`), Permanent Roster and Schedule Links, Reference Desk schedule: CMS collections and real pages (`/florida-football-stats` becomes a real page; the `/groups` stand-in, its redirect and the Stats Scroll Guard go away).
- Front page Top 25 scoreboard, the live-score strip inside Story Light Header (counted in A), Game-day weather loader, Show Live Strip, Buddy Martin Show page, News Wire Latest: Velo (`wix-fetch` from backend) or custom elements with the same data sources.
- Gators Game Graph (homepage JSON-LD) and News SEO (NewsArticle): structured data through Velo SEO APIs on the pages that need it, after checking what the native Blog already emits.

**C. Becomes a native integration (3).** GA4, Facebook Pixel ViewContent, AdSense verification: dashboard Marketing Integrations or one small site-level custom code entry each. Keep IDs unchanged.

**D. Retire (4 enabled, plus all 46 disabled).** Stats Scroll Guard (a real stats page removes the need), Retired season book link (one redirect instead), Post formatting normalizer (fix at the copy desk), Share GatorBait (native share).

Target after cutover: zero presentation embeds; at most a handful of site-level code entries (analytics and pixels), each with one owner.

## 3. Build path and what carries over, with sources

| Question | Answer | Source |
|---|---|---|
| Can the Editor site be converted in place? | Not converted; a **Studio branch** is created beside it. Design is not copied | [Creating a Studio version of a Wix Editor site](https://support.wix.com/en/article/studio-editor-creating-a-studio-version-of-a-wix-editor-site) |
| Is our site eligible? | Yes: Premium plan required, and the site is Premium | same |
| What data is shared? | "The new version of your site shares the dashboard with the original site": business tools and data (members, plans, blog, contacts and so on). Old Wix Forms submissions are not transferred | [About Studio branches](https://support.wix.com/en/article/studio-editor-about-studio-branches-of-wix-editor-sites) |
| Downtime? | None while building; publishing the Studio branch automatically unpublishes the Editor branch | same |
| Domain? | Assigned to whichever branch is published | same |
| SEO? | Rankings are based on the live branch; keep the same page titles, menus, slugs and on-page text. Slugs match automatically for branches made after mid-February 2026 | same, "Maintain site exposure" |
| Rollback? | After publishing the Studio branch, the Editor branch **cannot be republished**. Wix suggests duplicating the site first, but a duplicate is a new site with no shared data | same, "Important information about the Wix Editor branch" |
| Cost to publish? | Requires a Wix Studio site plan; only the owner (or billing-permitted contributor) can upgrade | Creating a Studio version, "Publishing the Studio Editor branch" |
| Unsupported apps? | None of ours are on Wix's unsupported list | About Studio branches, "Show me unsupported apps" |
| Why not a new Studio site? | A new site has its own members, plans and subscriptions; site duplicates "don't share the original site's dashboard or data." Paying members, comments, group members and SEO history would not follow | About Studio branches |

**Not yet verified (check on day 1 of the branch, read-only):** whether dashboard custom code (our 59 embeds) also injects into the Studio branch preview. If it does, the old embeds will paint over the new design in preview; then the build runs with page filters or the QA is done knowing they will be disabled at cutover. Also verify: Velo code is per branch, page-level SEO panels are per branch, redirects and robots.txt are site-level.

## 4. Pages and templates (Studio build list)

Global: header (silver/chrome wordmark, orange-glow Join, section nav, login), footer, Site Styles (colors and text themes below), one breakpoint set (desktop full width, tablet, phone with one type scale).

| Page / template | Studio approach | Notes |
|---|---|---|
| Home `/` | Sections: lead + three side stories, live band (recruiting or game day), Latest grid, columnists, Magazine promo, membership band | Story order stays Brenden's Oct. 27 rule; built with Velo over the Blog API so the order rule and no-duplicate-photo rule are code, not hand placement |
| Blog Post page (every `/post/…`) | Native Post page widget restyled; headline, dek, byline, cover with credit, white reading sheet, pull quote style, Keep Reading, newsletter rail | One template for all 4,884 posts. Paywall, comments, share and email/push automation stay native |
| Blog feed and category pages | Native feed widget in photo-card style; category headers for Football, Basketball, Women's Basketball, Gymnastics, Baseball, Softball, Recruiting | Replace the four hub embeds |
| Magazine `/magazine` | Magazine page: cover spread, In This Issue index, white story sheets, live counts | Signing Day Magazine (PR #683) is the reference look |
| Recruiting `/recruiting` | CMS board (signed / committed / targets), class ranks with read dates | Same data rules as today |
| Stats `/florida-football-stats`, Roster `/roster`, Schedule | Real pages + CMS | Ends the `/groups` stand-in |
| Buddy Martin Show `/the-buddy-martin-show` | Video section + show strip | |
| Board `/groups` | Native Groups pages, styled | Returns to being the Board |
| Pricing `/pricing-plans`, checkout, Members Area, login | Native widgets, Site Styles, plan text from the pricing-note embed | Checkout inherits theme only |
| About, Contact, Policies, 404 | Native pages | About rewrite already drafted |

## 5. Design system (from the mockups)

- Colors: ground `#061e4d`, scale dark `#00103c`, Gators blue `#0021a5` / `#1d4fd8`, blue glow `#6985ae`, bright orange `#f94000` with `#ff7a3d` highlight; brushed-silver gradient for the wordmark. No navy-black panels, no burnt orange.
- Background: Brenden's gator-scale image (`assets/brand/gatorbait-background-gator-scales-1920x1080.jpg`, Wix copy `d3cfa5_df821397…`) behind header and hero, fading into the ground.
- Type: Barlow (body 400/500, UI 700) and Barlow Condensed (display 800). Phone scale 12/14/16/18 body steps, headings 20 to 40; desktop grows through clamp. Spacing 4/8/12/16/24/32.
- Depth: photo cards with gradient light and an orange edge, layered text shadow on display type, orange gradient numerals, white reading sheets. Graphic covers that already carry type sit above their headline, never under it.
- Real photos first: Chris Spears and staff folders in the media bin, credit on the image.

Mockups (static HTML, real posts and photos, not live): `mockups/home.html`, `mockups/article.html`, `mockups/magazine.html`, shared `mockups/studio.css`. Screenshots at 390 and 1366 px in `mockups/shots/`. All six render with no horizontal overflow, every image loaded, and only Barlow / Barlow Condensed computed.

## 6. Migration steps

1. **Controller confirms the path** (branch, not new site). Brenden confirms the account is on the Wix Studio workspace (branches only show there; the account already has a Partner dashboard).
2. **Create the Studio branch** (dashboard click, free, no publish). Day-1 read-only checks from section 3.
3. **Site Styles and global sections** (Studio Editor, visual): colors, text themes, header, footer, breakpoints. Brenden or a desktop session with his login does the clicks; this repo carries the exact values and the mockups.
4. **CMS collections and data jobs** (API): Editions, Recruits, Roster, Schedule, Stats, Scoreboard. Repo jobs that today repin embeds switch to writing collection rows.
5. **Velo/code components** (Wix CLI or Studio code panel, code kept in this repo): homepage story query, Magazine renderer, live strips, JSON-LD.
6. **Templates**: Blog Post page, feed and category pages, Pricing and Members pages, static pages. Page titles, slugs and menu match the live site.
7. **Preview QA for at least a week of normal publishing**: 390, 430 and 1366 px; every page type; a real post published on the live site shows correctly on the branch preview; login, plan page and checkout start (no purchase); Board; redirects; sitemap; structured data; Barlow only; Core Web Vitals lab numbers against today's.
8. **Cutover plan written and dry-run** (section 7).

## 7. Cutover (after the bowl game) and rollback

Window: the first quiet weekday after Florida's bowl game, morning ET, no game, no planned publish or send. The bowl date is not set here; take it from ESPN or FloridaGators.com when scheduling.

Before: freeze Editor saves and embed edits for 48 hours; export the enabled-embed set and page SEO (already in repo); duplicate the Editor site as a design-only reference; confirm the new-post automation state and that no post is scheduled for the window; Studio plan in place (Brenden).

Cutover (about 1 hour):
1. Publish the Studio branch (Brenden or authorized contributor).
2. Within minutes, disable the A, B and D embed groups from section 2 (prepared list of IDs, guarded, one writer). Keep group C.
3. Re-apply any API page SEO the publish reset (Lesson 47), check robots.txt and llms.txt, fetch the sitemaps.
4. Verify live at 320, 390, 430, 1366 and 1920: home, newest post, a 2019 post, a category, Magazine, Recruiting, Stats, Pricing, login, My Account, Board, five redirects, a 404.
5. Search Console: submit the sitemap, inspect the homepage and newest post (Brenden's sign-in).

Rollback: Wix will not republish the Editor branch, so rollback is layered:
- Minutes: re-enable the old embeds (they are disabled, not deleted) where a native piece fails, and fix forward in the Studio branch; Site History restores an earlier Studio publish.
- Hours: any broken template is rebuilt from the prior Studio revision; data never moved, so members, plans and posts are not at risk.
- Last resort only: the duplicate Editor site is a design reference, not a live fallback (it has no members or subscriptions).

## 8. What Brenden does himself, and what we do

| Brenden (visual, account or money) | Jarvis and workers (API, CLI, repo) |
|---|---|
| Confirm the account is on the Wix Studio workspace | Inventory, plan, mockups, specs (this PR) |
| Click "Create a version on Studio" | CMS collections and data writes by API |
| Studio Editor visual work, or sit with a desktop session: Site Styles, header, footer, page layouts, Blog Post page design, widget design panels | Velo and custom-element code in the repo, deployed by CLI or the code panel |
| Buy the Wix Studio site plan at publish | Redirects, SEO settings, page SEO lists, structured data |
| Publish the branch on cutover day | Embed disable list and guarded disables at cutover |
| Search Console and Google sign-ins | Preview QA with Playwright, live QA, receipts in #34 |

## 9. Rough time

- Branch setup and day-1 checks: half a day.
- Site Styles, header, footer, home and article templates: 3 to 5 working sessions in the Studio Editor (the visual part sets the pace).
- CMS collections, data jobs and code components: 4 to 6 sessions, in parallel.
- Remaining pages, membership and Board styling: 2 to 3 sessions.
- Preview QA: one week of real publishing.
- Cutover: one morning.

About three to four weeks of calendar time, which lands the cutover after the bowl game.

## 10. Risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Members and payments | 614 active plan orders and 2,648 members must keep working | Branch shares the dashboard; no data moves. Test login, My Account, plan page and checkout start on preview; no test purchase without Brenden's yes |
| Checkout look | Pricing Plans checkout cannot be custom-designed; it inherits theme colors and fonts | Set Site Styles to Barlow and the palette first |
| SEO | 4,884 posts and 118 redirects carry the rankings | Post URLs unchanged (shared Blog); match page titles, slugs, menus and on-page text; keep redirects; sitemap and Search Console on cutover day |
| Email and push | Every post publish emails subscribers and pushes to Spaces | Automation is site-level and untouched; no publishing during the cutover hour; templates unchanged |
| No Editor republish | Wix blocks going back | Long preview QA; layered fix-forward rollback; old embeds kept disabled, not deleted, for a month |
| Old embeds in preview | If site-level custom code also runs on the branch preview, it can hide or restyle the new pages | Day-1 check; page filters or QA with that in mind; disable at cutover |
| Studio Editor is visual | Claude cannot click it from the cloud | Exact specs and mockups in the repo; Brenden or a desktop session drives the Editor |
| Plan cost | Studio site plan replaces the current Premium plan | Brenden's decision; nothing is bought by this plan |
| Live data jobs | Recruiting, Magazine and stats jobs repin embeds today | Move each to CMS writes before cutover; run both paths during preview |

## Evidence and receipts

- Live reads, Dec. 2, about 12:50 to 1:15 p.m. ET: custom embeds (105 total, 59 enabled), blog posts and categories, plans, members count, active plan orders by plan, groups, redirects, newest posts, media folder `06e9a26d00c54fd3892ce5817f4ad576`. All reads; no write call was made.
- Wix Help Center articles linked in section 3 (last updated May 11, 2026).
- Mockup render check: Playwright Chromium, 390 x 844 at 2x and 1366 x 900 at 1x, full-page.
