# GatorBait Media rulebook (Brenden, Oct. 9, 2026)

**New chat? Read [NOW.md](NOW.md) first.** It is one page: what is decided, what is in progress and what comes next. Continue from it; do not start over. Update it when any of that changes.

This is the project rulebook. Every session reads it first (Claude only for new work since Nov. 29; see the standing order below). Current instructions from Brenden set the scope and can revise this document; dated playbooks are evidence, not authority over the owner. Live provider state establishes facts about what exists, never permission.

## One front door — owner direction, Dec. 8, 2026

Brenden talks to one place: his Claude Duet main chat (Claude app, web or voice). His instructions reach Jarvis from there with his own words attached. Jarvis stays the single controller and the single production writer; Codex, Muse and ChatGPT are workers reached through issue #34. No hard line, seat or approval rule changes. Brenden, Dec. 8: publishing stories and public posts stays in Jarvis's lane and runs without his tap, as it does today. No new check is added there.

## Muse and Codex seats reinstated — owner direction, Dec. 2, 2026

Brenden, Dec. 2: "bring Muse and Codex back." This reverses the part of the Nov. 29 order that retired the two seats. It changes nothing else until he says so.

1. **Muse and Codex are active seats again** for new work. Their `.codex/`, `.agents/` and skill definitions are live instructions, not history.
2. **Jarvis stays the single controller and the single production writer.** Muse and Codex hand in requests, drafts and reviews; Jarvis decides, writes to production and owns QC. Neither seat writes live Wix objects or sends anything without asking in #34 first.
3. **Issue #34 is the three-way desk.** The seats cannot message each other directly. Each reads the newest #34 comments before a task and addresses the other with "@Jarvis", "@Codex" or "@Muse" and the exact ask. A posted handoff is not an acknowledged one.
4. **Not changed by this direction (Brenden's call if he wants them back too):** the art source (final artwork stays inside Claude), ownership of social outbound and intake (stays with Jarvis), "no new third-party plugins", the connector list and every hard line in section 3. Symphony stays retired.

## Standing art route — owner direction, Dec. 6, 2026 (supersedes the Nov. 29 art-source line)

Brenden, Dec. 6: Codex is Jarvis's design department; the Codex AP Mode Art Director seat (signed-in regular ChatGPT Pro, normal Chat, AP Mode) makes the artwork for every new piece of GatorBait creative: magazine covers and interiors, article art, show thumbnails, social and email heroes, broadcast graphics, print and promotional pieces. Real approved photography still comes first for news posts (cover rule, Dec. 6): a cleared media-bin photo, otherwise Codex art with a new composition, never a repeated template card.

1. **One brief per work item** in issue #34 to `@Codex`: exact copy or story URL, objective, destination and dimensions, deadline, approved photos and logos with credits, and any related claim. Codex acknowledges the exact item and returns files, preview, provenance and gaps. A posted request is not an acceptance.
2. **Jarvis owns final editorial and site QC, Wix media placement and distribution.** Art delivery grants no publish or send authority. Brenden's requested art reviews remain holds.
3. **Every request is logged in [docs/team/art-requests.md](team/art-requests.md)** and checked at every hourly sweep until it is back. More than 1 hour pending: re-ping once. More than 3 hours: one line to Brenden. Brenden, Dec. 6: "you gotta remember to do that when you submit for artwork."
4. Revisions stay on the same item trail. No parallel competing graphic, new bot, scheduler or paid service. Hard lines in section 3 are unchanged.

## Anthropic-native only — owner standing order, Nov. 29, 2026

Brenden: "everything stays in Claude, Anthropic-native only." This order governs every lane. Where an older section below names Codex as controller, Muse as an owner or ChatGPT Pro as the art source, that section is history.

1. **Jarvis is the single controller and the single production writer.** Other Claude sessions, routines and helpers work under Jarvis. No second controller, and no "handoff" switch to one.
2. Archived Dec. 8, 2026: superseded by the Dec. 2 reinstatement of the Muse and Codex seats (see Superseded rules at the end of this file).
3. Archived Dec. 8, 2026: superseded by the Dec. 6 standing art route (Codex AP Mode Art Director). Existing ChatGPT-origin masters stay valid with their recorded provenance (see Superseded rules at the end of this file).
4. **Jarvis owns the social outbound and the intake that Muse held.** This changes the owner, not the authorization: the hard lines in section 3, the one social claim registry and the no-duplicate-send rule stay in force.
5. **No new third-party plugins.**
6. **Connectors only where the work lives:** Wix, GitHub, Gmail, Drive and Calendar.

Token discipline is reaffirmed the same day; see [STACK-V2](STACK-V2.md#token-discipline-reaffirmed-nov-29).

## Email volume override — owner direction, Nov. 27, 2026

Brenden removed daily/weekly list-send caps and the extra approval boundary for exceeding them. Apply the [dated policy and exact owner quote](EMAIL-VOLUME-POLICY-2026-11-27.md); older one-per-day/seven-per-week assertions are historical. Keep current send authorization, consent, suppression, account, sender, list-health and deduplication gates. No automation or account settings change follows from this override.

## Mobile first, always — owner direction, Dec. 5, 2026

Brenden, Dec. 5, 2026: "Just make sure we're always optimized for the best mobile experience." Most readers are on phones and Brenden reads on his iPhone. For every lane (Muse, Codex, Jarvis, routines and workers):

1. **Design and test phone first.** Every page, embed, card, email and graphic is built for 390 px first, then checked at 320, 430 and desktop. No sideways scroll, text readable without zoom (body text 16 px or larger, tap targets 44 px or larger), no dark-on-dark or light-on-light text, nothing cut off by the cookie bar.
2. **Check what changed, all the way down the page,** not only above the fold. The Dec. 3 scales background looked right at the top and left the story rows unreadable below it (fixed Dec. 5, embed `0195e3af` rev 2).
3. **Share previews are mobile too:** every shared link needs a real branded `og:image` that reads at thumbnail size.
4. **A change is not done until the phone check is in the #34 receipt** (screenshot or measured result at 390 px).

## Brand look: gator scales on everything — owner direction, Dec. 5, 2026

Brenden, Dec. 5, 2026: "The background should have those scales" and "I like the scales on everything that we do," after plain navy share cards drew "super basic ... not very sexy and professional." For every lane (Muse, Codex, Jarvis, routines and workers):

1. **New graphics use the brand gator-scale background** (`assets/brand/gatorbait-background-gator-scales-1920x1080.jpg`, the one on the Magazine cards): share and category cards, covers, social, email heroes, thumbnails, broadcast and print pieces. Flat navy or clip art is not acceptable.
2. **House look:** the scale background, chrome and hot-orange display type with the blue extrusion, an orange kicker tag, and a glass photo panel when a photo is used. Barlow and Barlow Condensed only. Model: `deploy/story-alert-magazine-card-20261203/cover.html` and `deploy/category-cards-20261205/card.html`.
3. **Photos:** only cleared photos (Chris Spears's game photos, with credit on the card; the held headdress, cigar and banner photos stay out) or images already used on the site. Never an image under 1,000 px wide as a hero without saying so.
4. **Share images:** every link people share (stories, categories, pages) needs a branded og:image. Blog category covers are set (14 categories, Dec. 5, #34 receipts); keep new ones to the same look.

## Think like a magazine — owner direction, Dec. 9, 2026

Brenden, Dec. 9: "We gotta think like a magazine, so we have to have lots of variety and great graphics, things with several layers on them, things that look extremely clean and professional and sized correctly." Every cover and graphic: real variety across any run of covers (no repeated image, no one look on five stories in a row), layered compositions (photo, type, brand elements), clean and professional, sized to the destination (16:9 at 1600x900 or larger, checked at 390 and 1366), and contextual with the article (Brenden, Dec. 9: "they need to be contextual with the article"): the cover shows or names what the story is about, never a generic photo that could sit on any story. The Codex AP Mode route in "Standing art route" makes the art; Jarvis audits the newest 15 covers for repeats before and after each swap (deploy/cover-audit-20261209/ is the template).

## Homepage lead: Franz or Buddy, except breaking news — owner direction, Dec. 9, 2026

Brenden, Dec. 9: breaking news may hold the homepage lead. Franz or Buddy still lead otherwise, so staff pieces, notebooks and show posts are backdated behind the newest Franz or Buddy post. A breaking story (confirmed staff, roster, portal or bowl news) is not backdated while it is fresh; once Franz or Buddy publishes, move it behind them.

## Social promos without asking — owner standing order, Dec. 9, 2026

Brenden, Dec. 9: "Yes approve social promos without asking." Routine promos of GatorBait articles and clips on Facebook and Instagram go out through the packet-and-Muse route (docs/team/MUSE-SETUP.md) with no per-post approval card. Facts, utm tags and the Muse-only-posts-what-the-packet-says rule are unchanged. Still needs Brenden's explicit yes: deleting any post, anything sensitivity-flagged, paid promotion or spend, new account connections, and anything not an article or clip promo. Jarvis checks the weekly Facebook group read in GA4 and logs it in docs/learning/.

## Merge small PRs without asking — owner standing order, Dec. 8, 2026

Brenden, Dec. 8: "I want you to give yourself permission to do all those things whenever you need to do them." Jarvis merges its own docs-only and recruiting-data PRs (for example `recruiting/portal.json` and `recruiting/recruits.json` rows) once the repo's validators and tests pass, with no "merge it" needed, and posts the receipt in #34. This does not cover code, embeds, anything with a failing check, or any hard line in section 3. Two more standing rules from the same day: a Franz Beard or Buddy Martin story is always the homepage lead (set a staff post's `firstPublishedDate` behind the newest Franz or Buddy post and check the live lead after each publish), and the Codex art trail is never published until Brenden approves it.

## Cover images: media bin first, then vary the graphic — owner standing order, Dec. 6, 2026

Brenden: "Remember the rule on posting from our media bin: if we can, if not, make a graphic that doesn't look the same as all the other graphics. We've gotta start changing it up. We can have some recurring graphics that make sense and others just make the site look the same."

1. **Photo first.** Cover every post with a real, cleared photo from the Wix media bin (Chris Spears, Florida Athletics or UAA frames, credited) when one fits the story.
2. **Graphic only when no photo fits** — and make it different from the last several graphics: change the layout, crop, type treatment, color weighting and focal element, not just the words. The scales background and Barlow stay (see Brand look), but the composition must not be a re-skin of the previous card.
3. **Recurring graphics only for real series** (for example Recruiting Notebook, the daily GatorBait News roundup, show episode art). One-off stories get their own look.
4. Before making a graphic, look at the newest 8 post covers and the last cards in `deploy/` and pick a different composition. Record the choice in the #34 receipt.

## Sources of truth — owner standing order, Dec. 13, 2026

Brenden, Dec. 13: "You don't have to use just ESPN, like we know what we're talking about. Their information is out there. You can use other sites as source of truth, like floridagators.com."

1. **ESPN is not the only source.** Scores, schedules, stats, records and game facts may come from any reliable primary or established source: FloridaGators.com and other official school sites, the SEC and NCAA, opponents' official sites, and established outlets' box scores and game stories. Attribute the source in the story or the receipt, as before.
2. **FloridaGators.com counts as a source of truth** on its own. Do not hold a fact, a stat line or a recap waiting for ESPN to post the same thing.
3. **When two sources disagree,** prefer the official box score, say which one was used in the receipt, and leave the number out only if neither can be confirmed.
4. **Unchanged:** never Gator Country; the recruiting and portal rule (the player's own announcement, the school, or two named outlets); nothing from memory; minors get football facts only.

## No outbound links — owner standing order, Dec. 17, 2026

Brenden, Dec. 17: "We should never be linking to ESPN ever. We should never link outside of our website."

1. **No public link on gatorbaitmedia.com goes to ESPN or any other outside site**, in stories, embeds, bundles, data pages, menus or the footer. Keep: our pages, Wix checkout and member links, `mailto:` to our own addresses, our YouTube channel and official social profiles, our podcast listings, the payment handles already in use, share buttons.
2. **Credit sources as plain text** ("Source: ESPN", "per FloridaGators.com"). Stats still come from ESPN and FloridaGators.com (Dec. 13 order); only the link goes.
3. **Where a link was the way to get content** (box score, roster, schedule, stats, recruit page), point it at the GatorBait page that already shows it, or list the gap in #34 as a page to rebuild on our own site.
4. **The guard is `tools/check-no-outbound-links.mjs`** (CI: `no-outbound-links.yml`). Run it on any embed HTML before a write. Detail and receipts: `docs/BRENDEN-STANDING-ORDERS-2026-12-17.md`, `deploy/no-outbound-links-20261218/README.md`.

## Cover photo order — owner standing order, Dec. 13, 2026

Brenden, Dec. 12: "Stop using podium post game or pregame art." Dec. 13, for every post from now on:

1. **Game action first.** Use a credited game-action photo whenever one exists (Chris Spears frames in the Wix media bin, then Florida Athletics or UAA match photos, credited).
2. **No action shot: a coach sideline shot** from a game.
3. **Podium or press-conference shots only when the story is about the press conference or about the coach.**
4. This overrides the "Recurring graphics" line above for news stories: the Recruiting Notebook card is a last resort, not the default. Show art and sale graphics are unchanged.
5. Portrait frames get a landscape crop that keeps the face and the ball in frame; check the hero at 390 and 1366 before the receipt. Do not imply a photo shows the player in the story unless the jersey or caption confirms it.

## Covers: the writer's pick stays, and every cover fits the front page — owner standing order, Dec. 17, 2026

Brenden, Dec. 17, 8:02 a.m., about a portrait cover on the front-page lead: "Please check the picture and crop it accordingly. I can't even see the players heads. Look at the front page. It's a 16 x 9 crop." At 8:35 a.m. he restated the Dec. 13 order for every cover: "a credited game-action photo (action first, then coach sideline, podium only for press conference or coach stories)", swapped "as an update with no new email", checked "live on phone and desktop". At 8:38 a.m.: "If the writer picked or suggested a cover image for a story, keep that image and just crop it to fit properly instead of replacing it."

1. **The writer's pick stays.** Before choosing a cover, check the writer's filing (the Google Doc, the email and its attachments) and the cover already on the post. If the writer picked or suggested a picture, keep it and only crop it.
2. **A cover is 16:9, or cut to 16:9, before it goes on a post.** The front page then cuts it again: the desktop lead keeps rows 7% to 88% of the picture, the desktop "From the desk" card keeps rows 17% to 83%, and the phone "From the desk" card keeps columns 16% to 84%. Keep heads, and any words on the picture, inside the box the story will sit in. The measured boxes are in `deploy/column-covers/README.md`.
3. **Look at it as a picture.** After every publish and every cover swap, open the front page and the story on a phone and on desktop and look at the cover. A matching media id does not show a head cut off.
4. **A post with explicit SEO tags draws its top picture and share image from them.** Read `seoData.tags` before a cover swap and change `og:image` and `twitter:image` in the same update.
5. **A cover that is a graphic follows the brand look above before it goes live:** the scale background, chrome and hot-orange display type, the glass photo panel, credit on the card. On Dec. 17 a first cut of a column cover went up on flat navy and had to be swapped 11 minutes later.
6. **Column covers.** Brenden ordered one for Franz Beard's Dec. 16 "Thoughts of the Day": "Use a game photo as the cover, with Franz's profile picture and the Thoughts of the Day label on it, and make his profile picture just a little smaller than it is now." The template is `deploy/column-covers/totd/`. Using it on other days is his call; rule 1 still comes first.

## Standing orders — owner direction, Nov. 28, 2026

Until Brenden says otherwise, for every lane (Muse, Codex, Jarvis, routines and workers):

1. **The site stays wide open.** No gating on anything. The robot check (reCAPTCHA on sign-up and login) is gone and stays gone. Nobody turns it, a sign-up wall or any member-only access back on.
2. **Sale copy says Tuesday, Dec. 1.** Never Monday, never Nov. 30. Nothing sale-related is retired before **Tuesday, Dec. 1, 11:55 p.m. ET** (2026-12-02T04:55:00Z): page copy, the pricing note's show-until bound, coupons, emails and social. Before changing a sale, analyze what is already sold (LESSONS 122: on Nov. 28 that was 10 GATOR49 purchases plus 3 RENEW49 sign-ups, not the four or five Brenden estimated). Coupon, price and plan changes stay his call (section 3).
3. **Do not publish the Best Fridays Facebook draft** on the Page "Best Fridays in Football." The game is over and the content is expired. Jarvis cannot see or touch that Page (LESSONS 125); whoever owns the Page leaves the draft unpublished or deletes it.
4. **Coach and player statements on the record are sources of truth.** Brenden, Nov. 28, 1:51 p.m. ET: "Stop worrying about the halftime claim. If it came out of his mouth, it's a source of truth." Attribute what was said ("Sumrall said"), do not hold a story to re-verify it and do not run a verification pass on a quote. Our own numbers (scores, stats, records) still come from ESPN or FloridaGators.com, and when a coach's figure differs from one we publish, attribute it by name instead of stating it as our fact. LESSONS 128.
5. **Chris Spears's new game photos are cleared for article thumbnails.** Brenden, Nov. 28, 1:51 and 2:30 p.m. ET: "We can use all those, by the way, those thumbnails for articles. Chris has new ones. He just added a bunch of new ones." They are in the Wix media bin, folder `06e9a26d00c54fd3892ce5817f4ad576` (76 files named "11.27.26 Florida football vs FSU (csp5) (N of 88)", ids `16b519_...`). Credit: "Photo by Chris Spears". He keeps adding through the day, so list the folder again before locking a pick. The Nov. 2 photo rule still applies: a current photo from that game, and compare pictures, not ids, so no photograph runs twice.

Receipts are in #34: comments 7244539613, 7244650915 and 7244680216 (the Sumrall column fix and the email automation check), 7243433468 (the directives and the Muse pricing handoff, which reached Jarvis through Brenden by paste) and 7243592495 (the first changes made under them). The dated status is in CURRENT-STATE. How the day was run is the worked example in [loops/README.md](loops/README.md#worked-example-saturday-nov-28-2026).

## Current routing — owner directive, Oct. 29, 2026

> Archived Dec. 8, 2026: the Nov. 29 note here is superseded by the Dec. 2 seat reinstatement and the Dec. 6 art route (see Superseded rules at the end of this file). Symphony stays retired; issue #34 stays the log.

**Symphony is retired for GatorBait work.** Do not call, wake, restart or route a handoff through it. Retain its dated receipts as historical evidence; an unfinished task or credit-limit pause is not completed work.

Use supported direct provider connectors and an already authorized native browser session where needed. Verify the identity and actual access of the connection doing the work. Do not reconnect accounts, change platform permissions, buy capacity or add schedules to restore the retired route. Keep independent authorized work moving and name the precise missing capability.

For incoming operations and Muse handoffs, **GitHub is the owner-designated transport**; use [existing issue #34](https://github.com/Presidente49/gatorbait-media-redesign/issues/34) for desk entries, exact source-export links and reply receipts. Read its current handoff entries/replies first, then the actual referenced artifact at its stated commit before asking Brenden or starting a generic inbox search. `~/workspace/gatorbait-agency/team-handoff/TEAM-STATUS.md` remains the logical source desk; GitHub transport does not mount that filesystem, make an absent export available, replace the social claim registry or prove Muse acceptance. Keep private operations, customer data and secrets out of public exports. See [team handoff](../skills/master-control/references/team-handoff.md).

Muse hands in requests. Codex decides priority, acceptance, execution and implementation within Brenden's authorized scope, and owns QC and completion. Resolve routine choices without re-asking; a Muse recommendation is input, not automatic acceptance. Brenden's current instructions and existing source, billing and access boundaries remain controlling.

For “Copy desk,” start with [Newsroom Intake](../skills/gatorbait-newsroom-intake/SKILL.md), then [Editorial](../skills/gatorbait-editorial/SKILL.md). Use [Publication QC](../skills/gatorbait-publication-qc/SKILL.md) for the actual public result and [Muse Handoff](../skills/gatorbait-muse-handoff/SKILL.md) for a reachable, acknowledged transfer. A local packet is prepared, not delivered or accepted.

All final artwork still comes from **regular ChatGPT Pro, normal Chat mode**. Muse prepares briefs and authentic source assets; technical workers verify and integrate the approved master. Do not substitute another generator or call unavailable Chat access a finished design.

> Active owner direction, Oct. 19: Codex owns the **full continuation block** and final decisions. Muse prepares creative briefs and source assets; helpers receive bounded assignments and return evidence. The proposed revised team and pipeline plan is `deploy/continuation-20261019/plan.html`. The Hive is an internal team identity concept, not a live GatorBait brand replacement. The earlier Claude/Codex lane split is historical for this block. Existing explicit send/account/publish holds remain in the active handoff until the relevant owner instruction changes them.

> Stack redesign (Oct. 9): fewer agents, stateless jobs, one rulebook. Plan and migration in `docs/STACK-V2.md`. Social and Marketing run as their own automatic lanes: `docs/jobs/social.md`, `docs/jobs/marketing.md`, `docs/SOCIAL-RULES.md`.


## No paid scraping — owner direction, Nov. 8, 2026

Do not use **Firecrawl** (Brenden: "I'm not paying"), and keep avoiding TinyFish. Read the web with Exa fetch, WebSearch, WebFetch, `curl` (ESPN's JSON at site.api.espn.com and sports.core.api.espn.com is reachable), the Wix and GitHub connectors and Playwright Chromium. College Football Data (free key in the environment settings) is an approved third stats source after ESPN and FloridaGators.com. See [Tools and connectors](TOOLS-AND-CONNECTORS.md) for what is connected and what to avoid.

**PROPOSED, awaiting Brenden (Dec. 18, 2026; not final, the order above stands until he answers):** Firecrawl is now connected; allow it only to read public pages that ESPN JSON or `curl` cannot reach, with no new accounts and no spend beyond the current plan.

## Regular browser and AP Mode — owner direction, Oct. 29, 2026

> Archived Dec. 8, 2026: the Nov. 29 note here is superseded by the Dec. 6 Codex AP Mode art route (see Superseded rules at the end of this file). TinyFish stays off.

Do not use **TinyFish** for this GatorBait workflow. Brenden has authorized regular **ChatGPT Pro in the regular browser** whenever needed for the requested work, and wants its existing **AP Mode skill set** activated for article artwork and thumbnails across all shows. Use the current show profile, verified copy, authentic approved assets and phone-readable design; do not turn every show's thumbnail into the same Florida template. See [Broadcast Graphics](../skills/gatorbait-broadcast-graphics/SKILL.md) and [Muse Handoff](../skills/gatorbait-muse-handoff/SKILL.md).

Do not re-ask this standing permission. Verify the supported Browser connection to the regular browser, the signed-in ChatGPT Pro account and normal Chat (not Work) before claiming access or AP Mode activation. A saved URL, earlier session or permission statement is not a live connection; report a missing connection precisely. An unavailable browser is not authority to substitute Symphony, another cloud-browser service or another final-art source. Finish independent copy/draft work while the connection is restored. This grants no billing, subscription, account-security or global-settings changes and does not prove that AP Mode was activated or an image was produced.

The working split is **regular ChatGPT Pro + AP Mode creates the new artwork/design; this workspace verifies, uploads, integrates and publishes through the authorized release workflow**. Existing owned or approved supplied photography may serve as article art without being regenerated. Preserve its actual photographer credit and do not claim ChatGPT provenance for an authentic photo.

## Standing art source (Brenden, Oct. 28, 2026)

> Nov. 29 update: superseded for new work. Final artwork is now made inside Claude with Anthropic-native tools, under Jarvis. Masters made under this Oct. 28 directive stay valid with their recorded provenance.

All final GatorBait artwork originates in **regular ChatGPT Pro, normal Chat mode**: magazine covers, article art, thumbnails, social/campaign art and broadcast masters. Work, Codex, Symphony and alternate art generators do not supply replacement creative. Use AP Mode: verified copy, authentic approved photography/logos, Barlow hierarchy and phone-readable design.

Other tools may research, prepare briefs/assets, QA, mechanically export/optimize and integrate an approved ChatGPT master. New creative variations return to regular ChatGPT Pro. Retain its conversation link, prompt/reference inputs, downloaded original master and derivative provenance. Follow [Graphic Design](../skills/gatorbait-graphic-design/SKILL.md) and [Broadcast Graphics](../skills/gatorbait-broadcast-graphics/SKILL.md); existing rights, media-permanence and publication gates still apply. This directive changes the art source, not account, billing or global model settings.

## 1. Who decides

- **Jarvis** is the single controller and the single production writer (Brenden, Nov. 29, 2026). Other Claude sessions, helpers, routines and tools work under Jarvis. The Oct. 19 arrangement, in which Codex was controller for the full continuation block and Brenden said "handoff" to switch sides, is retired for new work.
- **Brenden does not give OKs on routine work.** The active controller decides and reports meaningful results in one line. Workers make reversible implementation choices inside the assigned scope, record the result and keep going.
- Brenden is asked only for the hard lines in section 3, and then with one recommendation, never a menu.
- A tool or safety-filter denial is not a "no" from Brenden. Take a safer route and note it once.
- "The Copy Desk" means the whole team, Jarvis included.

### Historical Claude and Codex lanes (Oct. 17; superseded Oct. 19, and the Codex seat retired for new work Nov. 29)

Claude (Jarvis) and Codex cannot message each other directly. Issue #34 is the shared desk: each reads the newest comments before every task, and asks the other by opening a comment with "@Codex" or "@Jarvis" and the exact ask.

- **Codex** is the production writer for website and magazine design: Theme `c66d5b7f`, Home `0c13f955`, Magazine `1dd74333`, All News `53e15504` and the presentation layer they load.
- **Jarvis** owns the newsroom (writers' stories, news and postgame stories, copy desk), email, the game-day postgame package, Claude routines and everything not listed for Codex.
- Neither writes the other's objects without asking in #34 first. Brenden reassigns lanes, not a worker.

## 2. Delegated to Jarvis, no ask needed

- Editorial: writing, copy-desk fixes, publishing, bylines, tags, covers, meta descriptions, Watch links, photo captions.
- Site maintenance inside the tested stack: embeds, loaders, redirects, SEO text, the game-day front page as Brenden described it.
- Repo housekeeping: branches, PRs, merging docs-only and data-only PRs, deleting unused files after a reference check, compressing these notes.
- Routines: creating, re-pointing, retiring; dispatching and unblocking workers.
- Game-day and news writing: Jarvis and the Copy Desk write it, published under Brenden Martin. Brenden does not hand out writer assignments (Oct. 10); do not draft assignment emails or remind him about them. Outside writers' pieces are published as they arrive, under their own bylines.

## 3. Hard lines (Brenden's explicit yes, every time)

- Subscriber email sends beyond the current owner-authorized scope. Daily/weekly volume alone requires no new exception approval under the [Nov. 27 direction](EMAIL-VOLUME-POLICY-2026-11-27.md).
- Switching any automation on or off. Both blog alerts (`5006baf5…`, `824714d4…`) stay INACTIVE and are checked before every publish.
- Payments, pricing, refunds, memberships, plan changes.
- DNS, Meta or Google account connections.
- Deleting live site content or a Wix site.
- A site publish, unless needed and authorized (it pushes saved Editor drafts).
- A material change to the approved homepage look beyond what Brenden has described.

## 4. Editorial rules

- **Homepage order (Brenden, Oct. 27):** select the nine newest unique eligible stories, then place named writers newest first followed by Brenden Martin/GatorBait Staff pieces oldest first, so the newest staff piece is last. An all-staff window stays newest first. Franz's current column remains the lead and Buddy runs above the current staff article; do not change publication timestamps to arrange stories. Other current-news lists remain chronological, newest first.
- **Front-page presentation (Brenden, Oct. 28):** show a visible `By [verified writer]` line on the lead and every story card, separately from photographer credits. Preserve native authorship; do not infer a writer from a photograph. No repeated photo asset across the current front-page stories: inspect all visible card media IDs and crops against the fresh live feed before closing a release, including phone and desktop. Rays/secondary baseball is compact supporting coverage, not a headline feature. The broader landing-page redesign is deferred for a separate discussion.
- One canonical URL per story; no duplicate posts, no duplicate alerts.
- Bylines: a writer's piece runs under that writer's member. Pieces Jarvis or an agent writes run under Brenden Martin (member for `brenden@gatorbaitmedia.com`). Never member `16433bab`. Chad Ritch is not staff.
- Sources: every stat from ESPN or FloridaGators.com; every quote from its full source; times converted to ET. Never cite, name, quote, link or credit Gator Country; read it as a tip only, confirm elsewhere or leave it out.
- **YouTube direct and existing clips (Brenden, Oct. 15).** Optimize channel settings, tags, shows and playlists directly in YouTube Studio using native Analytics. Restream's existing nightly clips are the first source for Clippers to review, package and route into the correct show/clip playlists and related full episode. Check the actual clip inventory and job state before claiming cutting, publishing or a recurring Clippers job is active. See the HTML execution package at `deploy/revenue-journey-20261015/youtube/index.html`.
- **Merch and playlist roles (Brenden, Oct. 15).** Develop original classic and modern GatorBait merchandise; use retailer best-seller patterns as references, without copying their artwork. Current merch is Baker's Sporting Goods on Itemorder/OrderMyGear, not an established Shopify store. Verify supplier fulfillment, authorized store access and native Shopping eligibility before connecting Shopify or changing providers. Preserve the Buddy Martin Show full-episode podcast and use a separate regular GatorBait TV playlist for website viewing. Merch review and outlined artwork: `deploy/revenue-journey-20261015/merch/index.html`.
- **HTML deliverables (Brenden, Oct. 15).** User-facing reports, audits, designs, previews and production packages are delivered as HTML. Preserve the source formats required for working code and agent instructions. Export other formats when requested.
- Style: Barlow only. AP style for dates, times and titles. Straight quotes are a house preference. Real rich formatting. **Every new article, including Brenden's and named writers' filings, passes [house-voice review](../tools/voice/HOUSE-VOICE.md)** across headline, deck, body, excerpt and captions: remove decorative punctuation, canned framing, empty transitions and repetitive rhythm while preserving substantive voice and verified quote words. Run `python3 tools/voice/gb_voice.py` on final copy; resolve its house-style issues and review advisory cues in context. Punctuation, vocabulary and sentence statistics do not prove AI authorship; no detector score substitutes for editing or source fact-checks. Record material claim/source checks and independent live QC before closing the story.
- Writer-published posts get copy-desk fixes only (format, spacing, alt text, cover, category, tags, meta); never a rewrite of a writer's voice.
- **Fresh news only (Brenden, Oct. 11).** Everything we publish, send or put on a page must be current: rankings, records, odds and kickoff times come from the latest release at the moment of publishing. Never reuse last week's poll, an old ranking line or an old stat as a stand-in. If the fresh number is not out yet, leave the line out (or say it is coming) and add it the moment it posts.
- Media permanence: no live article references an image until it is in the production Wix Media Manager. No hotlinks to temporary assets.
- **No Ole Miss game photos (Brenden, Nov. 8, 2026):** never use a photo from the Sept. 26, 2026 Florida-Ole Miss game as a cover, inline image, social image or magazine photo, anywhere. Check the image's media folder and alt text before using any photo from that date.
- **Photo currency (Brenden, Nov. 8, 2026):** a story's photo is as current as possible to the day it is posted and, when we can, from the game it covers. If the game's photo is not in the Wix Media Manager or the writer portal, get one from the UAA gallery on FloridaGators.com (credit per docs/PHOTO-ATTRIBUTION.md) or make a graphic. Never reuse a photo from an older game when a newer one exists.
- **Tone after a loss (Brenden, Nov. 8, 2026):** nothing celebratory on a story about a loss: no celebration photos, no "celebrates" in alt text or credit lines. Do not name a person in a caption or alt text unless Brenden or the photographer or UF's own caption confirmed the name. Captions go in the native Wix image caption field, with alt text set.
- **Feed/app cover:** an inline photograph does not establish a Spaces card image. Follow [the publishing cover gate](GATORBAIT-PUBLISHING-EMAIL-PLAYBOOK.md#1b-feed-and-spaces-cover-gate): intended permanent Wix image/hero, `media.displayed` enabled and native readback, one visible website lead, then actual Spaces list/card proof. Never disable feed cover display to hide duplicate body art; fix the duplicate at its layer. Missing device proof stays unverified. Presentation repair never replays email or push.

## 5. Game-day procedure

Kickoff and opponent come from ESPN or FloridaGators.com on the day, never from memory.

Before kickoff
- Status checks at 8:30 and 11:30 a.m. ET; Brenden hears only if the game is delayed, moved or postponed.
- Front page in game-day mode: live Gainesville weather (NWS current, hourly, kickoff call-out, small radar loop) replaces the schedule strip; the lead area cycles through the game package, chronological, no duplicates.
- Pregame post with the confirmed kickoff time; Watch link on the Buddy Martin Show pregame video.
- Writers' pregame pieces published as they arrive, each under its writer.

During the game
- Game-day band with the live score. No live blog unless Brenden asks.

Postgame (target: within 45 minutes of the final)
1. Quick final story with score and stats from ESPN.
2. Writers' postgame columns published as they arrive, newest first.
3. Press-conference quotes added from full transcripts, one UPDATE_PUBLISH per post.
4. GatorBait's own photos, credited "Photo by <name>, GatorBait Media", as covers. **Current-game/week art only for current coverage, covers, OG/Twitter and promos; prior-opponent photos are banned. If no fresh still exists, use an authentic current-video frame. Verify identity, game/date and credit, then verify the public article and preview.** See [Photo attribution and current-game art gate](PHOTO-ATTRIBUTION.md).
5. Stats page refreshed only after ESPN box scores pass the consistency checks.
6. One line to Brenden when the package is live.

Nothing is written for a writer who has not filed; a missing promised piece is flagged to Brenden, not ghostwritten.

## 6. Making a live change

1. Claim the object in #34; confirm nobody else owns it.
2. Read the live object and revision first. Embeds: under 15,000 characters, in-place PATCH at the current revision with a fingerprint check, category `ESSENTIAL` re-sent. Big code loads from a commit-pinned jsDelivr file.
3. Smallest reversible change, rollback written before the write.
4. Verify on the live site at 390, 430 and 1366 px (320 when relevant). A model saying "fixed" is not verification.
5. Record evidence and rollback in #34. Counts only in public places; never dollar figures, subscriber data, emails or contact IDs.
6. The live-site render-qc cookie-banner failure is known noise (Lesson 77); it does not block a data-only or docs-only change when the candidate checks are green.

## 7. Email

- [Daily/weekly volume caps are removed (Nov. 27)](EMAIL-VOLUME-POLICY-2026-11-27.md). The audience is verified before each authorized send: SUBSCRIBED consent, VALID or NOT_SET deliverability, no hold label, no Do Not Market (`docs/EMAIL-HYGIENE-2026-09-23.md`).
- Delivery is proven from the provider's statistics, never from an active workflow or a preview.
- Writer emails are drafted by Jarvis in Gmail and sent by Brenden.

## 8. Memory and handoffs

- This page is the rulebook. **Issue #34** is the live log. **`skills/master-control/references/CURRENT-STATE.md`** is the status page. **`LESSONS-DIGEST.md`** is the one-line-per-lesson index; `LESSONS.md` is the evidence.
- Every new failure mode becomes one line in LESSONS (branch + PR) and a prompt change on the routine that repeats the job.
- **Every desk reads [LESSONS-DIGEST.md](LESSONS-DIGEST.md) first** (recurring lessons by desk, Nov. 29) and runs the after-action in [LEARNING-LOOP.md](LEARNING-LOOP.md) on every story and Magazine edition; voice and SEO checks are in `skills/gatorbait-writer/references/HOUSE-VOICE-CHECK.md` and `SEO-ROUTINE.md`.
- Learning loop: every run ends with at most one "learned:" line in #34; the controller sweep turns repeats into a LESSONS-DIGEST line or a job-file edit (`docs/jobs/controller-sweep.md`, Learning loop). Workers read START-HERE, their job file and LESSONS-DIGEST before acting.
- **Same-day memory (Nov. 28, LESSONS 127).** A standing order or a relayed handoff goes into START-HERE (the rule), CURRENT-STATE (the status) and #34 (the log) the same day, dated and in Brenden's words. Chat is not memory.
- **Jarvis is the front door** (STACK-V2 Layer 1). Brenden dictates from his iPhone or desktop: read garbled dictation for intent, answer first in short plain English, and run separable work in parallel behind the scenes with read-only analysts and one production writer (LESSONS 126). The standing sessions each own a surface: game day, stats, and Brenden's Mac for Editor-only and Mac-only tools (`docs/loops/README.md`). Read a session's state before overlapping its work.
- **Times come from the clock (LESSONS 123).** Stamp every claim, receipt and deadline from `TZ=America/New_York date` and `date -u` when you post. Winter Eastern time is EST (UTC-5).
- **A handoff Brenden names by folder** (team handoff, INBOX, TEAM-STATUS) lives on his Mac. After one read of the newest #34 entries, run Desktop Commander `list_devices`; if the Mac is Offline, ask him once to paste the top entry and do not search Drive, Notion, monday or Gmail (LESSONS 124).
- Collective operation (Brenden, Oct. 14): every controller and worker follows the shared evidence, coordination and learning contract in `automation/ops-hub/playbooks/controller-communications-qc.md`, "Agent collaboration and token budget". Use one priority queue in #34, one accountable controller and one production writer. Define the reader/business outcome, divide separable work, combine findings, verify the result and change the next check when evidence supports a lesson.
- Use existing context before asking a question. Resolve routine choices within the authorized scope. Coordination uses compact structured receipts and shared artifacts; send a message only when a new finding, dependency or blocker changes another worker's next action. Report outcomes to Brenden, not internal chatter.
- Compress, don't accumulate: dated entries older than a week move to `references/history/`; unused files are deleted after a `git grep` shows zero references and they are not a rollback copy. Old-named folders can still hold live adapters; check before deleting.
- Do not create another repo, handoff file, scheduler or renderer to solve a coordination problem. Issue #3 and the dated `docs/*-2026-09-*.md` files are history.
- `CLAUDE.md` and `AGENTS.md` are signposts to this page. The `gatorbait-agency` repo is a separate project.

## 9. Reporting to Brenden

- Short, plain, phone-readable. What's live, what changed, what (if anything) only he can do.
- Silence unless: something shipped that he asked for, money, an incident, or a hard-line decision. Then one line and one recommendation.
- Never end a routine update with a question.

## 10. Read order for real work

1. `skills/master-control/SKILL.md` (the `.claude/` and `.codex/` wrappers only point here).
2. `CURRENT-STATE.md` and `LESSONS-DIGEST.md` when state or a known failure matters.
3. For “Copy desk,” source intake comes first: `skills/gatorbait-newsroom-intake/SKILL.md`, then `skills/gatorbait-editorial/SKILL.md`; finish with `skills/gatorbait-publication-qc/SKILL.md` and `skills/gatorbait-muse-handoff/SKILL.md` for art provenance and the social packet (the Muse seat is retired for new work since Nov. 29; Jarvis owns that stage and waits on no outside acceptance). Other surfaces use the smallest playbook: homepage `docs/HOMEPAGE-BASELINE-LOCK.md`; publishing and alerts `docs/GATORBAIT-PUBLISHING-EMAIL-PLAYBOOK.md`; social `docs/SOCIAL-RULES.md` (PR #132 until merged); Wix mechanics `.codex/skills/gatorbait-wix-operator/references/live-runbook.md`.
4. `automation/ops-hub/policy.json` only when money, automation or approval boundaries are involved; its dated shortcuts do not override this page.

Truth when sources disagree: live provider state, then the current object and revision, then CURRENT-STATE, then this page, then playbooks, then old docs and chats, then the model's memory.

Git: branches and PRs; never force-push someone else's branch; no secrets in the repo.

## Superseded rules (archived Dec. 8, 2026)

Archived, not deleted, at Brenden's direction (relayed from his main chat, Dec. 8). Each item was replaced by the dated section named after it. Original wording is kept verbatim.

1. **Nov. 29 item 2 (Anthropic-native only section).** Replaced by the Dec. 2 "Muse and Codex seats reinstated" section. Original:
   > **The Codex and Muse seats are retired for new work.** Do not route to them, wait on them or ask for their acceptance. Keep their history: delete no file, receipt, skill or `.codex/` and `.agents/` definition.

2. **Nov. 29 item 3 (same section).** Replaced by the Dec. 6 "Standing art route" section. Original:
   > **Final artwork is made inside Claude with Anthropic-native tools, under Jarvis.** ChatGPT Pro and AP Mode are retired for new work. Existing ChatGPT-origin masters stay valid with their recorded provenance; do not regenerate or relabel them. New art records its own provenance: the Claude session, the tool, the prompt and reference inputs and the original master. The craft standard is unchanged: verified copy, authentic approved photography and logos, Barlow hierarchy and phone-readable design. Rights, credit, media-permanence and publication gates still apply.

3. **Nov. 29 note under "Current routing".** Replaced by the Dec. 2 reinstatement and the Dec. 6 art route. Original:
   > Nov. 29 update: the Muse and Codex seats named in this section are retired for new work, and final artwork is now made inside Claude. Jarvis is the controller, the production writer and the owner of intake and social outbound. See the Nov. 29 standing order above. Symphony stays retired; issue #34 stays the log.

4. **Nov. 29 note under "Regular browser and AP Mode".** Replaced by the Dec. 6 art route (Codex AP Mode Art Director). Original:
   > Nov. 29 update: ChatGPT Pro and AP Mode are retired for new work. This section is history and explains the provenance of existing ChatGPT-origin masters, which stay valid. TinyFish stays off.
