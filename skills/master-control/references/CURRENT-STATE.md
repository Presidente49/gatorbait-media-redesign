# Master Control Current State

## Overnight handoff — Nov. 30, 2026, 12:20 a.m. ET (Jarvis)

Brenden signed off for the night ("no more checks"). Pick up here in the morning.

- **Done tonight:** Page Transition v6 live on embed e795bd67 (rev 2, len 7116, djb2 530dc05f; PR #655 merged; receipt in #34). Live check passed on a phone profile; Brenden still to confirm on his iPhone. Rollback: the v5 file in deploy/site-transition/.
- **7:23 a.m. ET:** publish Retention Week (draft 75d173e2, check the portrait cover crop) then Sunshine State Shake-Up (draft e9ad2d51). Recheck the 247Sports rank and overnight news first. Send Brenden the links.
- **7:51 a.m.:** Recruiting Desk daily story. **8:07 a.m.:** copy desk resumes. **Tuesday 7:43 a.m.:** Duke preview. **Dec. 2:** Signing Day desk; promo removal at 12:10 a.m.
- **Waiting on Brenden:** iPhone check of the fade; "account fixed" before anything paid (X key, Claude key, Cloudflare token, Meta ad stays paused); info@ alias.
- **Open, not urgent:** board polish (description, old welcome post, menu link); 3 contact-level pending subscribers to recheck; after Signing Day: desk audit and org chart, fresh-session routines, Ask GatorBait concierge plan.
- **Token note:** Brenden is conserving. Keep replies short; no new agents unless he asks.


## Nov. 29 afternoon: sign-up email capture, Magazine top signup, smooth page changes (Jarvis)

Brenden: "We don't have any spots for me taking advantage of the signing in" and "do we have no smooth transition". Scope and receipts: #34.

**Live, checked on the live site:**
- **Member sign-up form `78384e16`** (Wix Forms v4, namespace `wix.identity.sm.v1.form`), rev 1 → 2.
  - The Wix Sign Up dialog now shows "Yes, send me GatorBait news, the Magazine and game alerts by email." under Email and Password.
  - The box is checked by default and is single opt-in: `CONTACTS_SUBSCRIBE` → contact `SUBSCRIPTION`.
  - Seen in the live dialog at 390.
  - Not yet proven: no real test sign-up was run, because the auto-mode safety check blocks creating a member. Confirm from the first real sign-ups after about 15:20 UTC, Nov. 29 by reading new members' email status.
  - Also unverified: Google and Facebook sign-ups.
  - Rollback: `deploy/forms/signup-form-78384e16-rev1-rollback.json`.
- **Magazine loader `1dd74333` rev 187**, pinned `0b6c6641` (PR #644).
  - A second email signup band sits right under the cover row: form `6babfee8`, source tag `magazine-top`, unique ids. The bottom band stays.
  - The "In this issue" underline is #FA4616.
  - If cdn.jsdelivr.net errors, the loader retries once on gcore.jsdelivr.net (Lesson 137).
  - At 390 and 1366: the bundle loads, both signups and the promo are present, there's no overflow and no errors besides Wix's `wixTagManager`.
  - Rollback: `deploy/magazine-2026/postgame-fsu/flowers-in-flight/rollback-loader-1dd74333-rev186.html` (pin `c439a810`).
- **New HEAD embed `e795bd67`, "GBM - Page Transition v5 (fade + hold, keep modules)":** 5,817 characters, ESSENTIAL, `loadOnce` false. Lessons 138 and 139.
  - It fades the page out when a reader taps an in-site link.
  - It holds the next page, only when reached from inside the site, until its shell is ready. Caps: 1.5 s in JS and 1.6 s in CSS.
  - It keeps our seven article modules through Wix's `#main_MF` re-render.
  - It skips the dead 44px homepage ticker reservation.
  - Live at 390: home → article held 0.12–0.90 s and reached full opacity at 1.14 s. Article → home held 0.08–0.65 s and reached full opacity at 0.85 s. Both ended at opacity 1 with no leftover classes and one of each module.
  - Source: `deploy/site-transition/GBM-page-transition-v5-e795bd67.html`. Rollback: disable the embed.

**Later, Nov. 29 afternoon:**
- **Member approvals:** all 31 real PENDING members were approved (Lesson 140). Brenden still needs to flip Signup & Login Security › "Who can be a site member?" › Everyone, which is dashboard-only. A check-in at 2:44 p.m. ET approves any new verified sign-ups.
- **Sign-up checkbox proven:** a test member went straight to SUBSCRIBED.
- **New automatic story email:** live since 10:42 a.m. ET (content only; automation `e4ff0da9` unchanged). Record and rollback: PR #645. Remove the promo after Tuesday with `remove-promo.js`.
- **Recruiting story live:** "Ink Pending" `975e699e` at `/post/florida-2027-recruiting-class-signing-week`, published 11:43 a.m. ET. Brenden waived Buddy's approval. It was the first real send of the new email and is the homepage lead.
- **Signing week:** update `recruits.json` as the 27 sign (task #28). Recheck the Nov. 13 Moreno Fisher "flip" headline.

**Product direction, Nov. 29-30 (Brenden): the site concierge, a "lovable alligator with big black glasses."** One AI lives on the whole site (the swamp is its home).
- It answers from our content, signs readers up by asking for their email, and helps with accounts.
- Anything it can't do, it hands off: "Great, I've sent this to the right people and we'll be back to you shortly." It then notifies Brenden, Marlo or Muse.
- Behind the scenes, the same persona is the site's caretaker: always checking SEO, links, broken pages and fixes.

Build order:
1. The Recruiting Desk AI (PR #648; needs the Claude and Cloudflare keys).
2. Site-wide "Ask GatorBait" with email capture and a handoff queue.
3. Account help, with email confirmation for anything touching money.
4. A weekly desk audit and org-chart page for Brenden (after Signing Day).

VR/immersive is a later idea. Keep the name and art light; no build until the keys arrive.

**Brenden's vision, Nov. 29: "the new digital GatorBait."** The site should feel like the future: data and facts, the portal and recruiting live, betting information, and fan interaction (board, Ask the Recruiting Desk), all easy to understand at a glance. Use this as the bar for new features. Jarvis's open work as of 8:30 p.m. ET Nov. 29:
- Agents running: recruiting data audit (branch jarvis/recruiting-audit-20261129), customer-eye QC of /recruiting, page-transition fix (jarvis/page-transition-fix-20261129), board moderation feasibility (jarvis/board-moderation-20261130).
- Monday 7:23 a.m.: publish drafts 75d173e2 (Retention Week) and e9ad2d51 (Sunshine State Shake-Up), via a scheduled trigger.
- Waiting on Brenden: the info@ alias; his account fix, then the X, Claude and Cloudflare keys.
- Live Meta ad: paused. The schedule is in docs/OPERATING-SYSTEM-20261130.md.

**Standing order, Nov. 29 (Brenden): "max out on what we can do. You're in charge of this whole thing."** Jarvis runs growth end to end without asking about routine calls:
- a daily Facebook-group/social package emailed to Marlo and Muse (Muse admins the large recruiting Facebook group, and Meta posting stays theirs);
- the copy desk;
- the Recruiting Desk;
- the message board.

Board moderation: Jarvis removes clear spam, scams, slurs, threats and politics/religion posts on the GatorBait Board, logs every removal in #34, and sends borderline posts to Brenden. Money, subscriber email sends and DNS still need his explicit yes.

**Standing order, Nov. 29 (Brenden): "Take it all the way through. Not stopping."** Any staff column that lands in the writers portal gets published all the way through without asking Brenden: Buddy Martin, Franz Beard, or any staff writer, whether or not a "ready to post" email arrives. That means draft in the house format, check stats against a primary source, publish, let the story email go out, check it live and record it in #34. Jarvis flags factual problems in the #34 receipt instead of holding the post. The first case was Franz's "Gator Bowl looms" column, a Google Doc dropped in the portal on Nov. 29.

**Standing order, Nov. 29 (Brenden): Meta ads and social belong to Marlo and Muse.** They have direct access to the Meta back end. Jarvis doesn't run or switch on Meta campaigns and doesn't post to social. Jarvis builds the destinations (for example gatorbaitmedia.com/join) and hands them over. Before this order, Jarvis had built a PAUSED draft campaign: 120255553448000404, ad set ...120404 ($10/day), ad ...630404, in ad account 239203947033832. It's left paused for Marlo and Muse to use, change or delete.

**Standing order, Nov. 29 (Brenden): writer-portal columns publish automatically.** "This should always be automated. You shouldn't have to ask me any questions. This should be just done." When Buddy Martin's team (or another staff columnist) emails that a column is "ready to post" in the writers portal, Jarvis converts it in the house format, checks the stats against a primary source, publishes it and lets the standard new-story email automation (e4ff0da9, the Nov. 29 template) send. Don't ask first. This covers columns the writers mark ready, not Jarvis's own staff drafts. A routine checks Gmail for "writers portal" emails every hour.

**Standing order, Nov. 29 (Brenden): recruiting is the profit lane.** "It's important that we're doing and scouring and scraping the most recent recruiting information, because that is really where the margin line lies for profit."
- **Daily story:** live by 12 p.m. ET. "Recruiting Desk" `trig_01GQxry3…` runs at 7:51 a.m. ET.
- **Breaking-news sweeps:** 1:51 and 7:51 p.m. ET; they publish only on real news. Approved by Brenden, "Yes to both."
- **Signing Day, Dec. 2:** hourly, one live post updated in place plus a nightly wrap (`trig_018qrqCB…`). Dec. 3–4: sweeps every 3 hours (`trig_01NAdhjR…`).
- **Buddy's approval:** waived for the recruiting lane.
- **Scraper:** Recruiting Watch, a GitHub Actions job every 20 minutes writing to the `data/recruiting-watch` branch, is being built.
- **Calls to action:** every story email carries a Recruiting Desk band, and recruiting posts carry the orange TRACK EVERY GATORS COMMIT button.
- **Members:** Brenden switched sign-ups to Everyone, about 16:50 UTC. The 2:44 p.m. ET check-in confirms it from real sign-ups.

**Every way in now asks for email:**
- the header SIGN UP button goes to email-list form `6babfee8`;
- the member Sign Up dialog has the new box;
- plan checkout `7f10a519` has a box, checked by default;
- the Magazine has signup bands at the top and bottom.

**Follow-ups:**
- Read new members' email status once the first sign-ups land after the change.
- On phones the custom header covers the top of the Wix Sign Up dialog title. Cosmetic: the fields, box and button are all visible.
- `/account/my-account`, signed out, on desktop: Wix returned 403 once at 1366 in headless Chromium and 200 on recheck. It's linked from the menu ("Sign in / Account") and the sale band.
- Ask Buddy form `8ab68d60` still has no opt-in.
- From the page-jump lab:
  - F2: add a DOMContentLoaded kick to `a689dfef`. Check who owns it first.
  - F4: insert our article modules after hydration, so Wix stops re-rendering `#main_MF`.

## Late Nov. 29 status: Magazine live, email capture audit, open items (Jarvis)

**Live, all verified at 390 and 1366:**
- **Magazine loader `1dd74333` rev 186:** pinned to `c439a810` (PR #644). Rollback pins: `57f6b99e` (rev 185), then `f77f6f23` (rev 184).
  - The "Flowers in Flight" cover shows whole, with phone and desktop wallpaper downloads under it.
  - At 1200px and wider, the Cyber Weekend promo sits beside the cover through `#gbm-mag-promo-slot`, and the "In this issue" panel (9 stories plus 5 game-widget links) sits on the other side.
  - Every article has its own photo in a magazine layout, and the widgets are interleaved between the stories. Road Warriors is in.
  - Bundle: 177,508 bytes.
- **Sale embed `6e7b2d79` rev 2:** the Cyber Weekend band shows on the home page, at the top of the Magazine (or in its slot) and at the end of every article. It self-hides after Tuesday, Dec. 1, 11:59 p.m. ET.
- **/magazine share tags (STATIC_PAGE `nh0hy`):** the title is "Flowers in Flight", and `og:image` and `twitter:image` use the 1600x900 cover card `d3cfa5_ec319961…`.
- **Announcement post** `4be515d7`, "Flowers in Flight: The Florida State postgame Magazine is out":
  - its cover image is the 16:9 card;
  - all 9 articles are linked;
  - it carries the GATOR49 block in the approved sale-band wording;
  - it has wallpaper downloads;
  - the 13-photo gallery was removed after it made the Spaces app preview cluttered.
- **Road story `be4855ac`:** published.
- **Recruiting tracker:** compact version `82098fb6` on embed `334a3a8d` rev 2. PR #640 is merged.
- **Paid-plan checkout opt-in:** form `7f10a519` (namespace `wix.pricing_plans.v1.custom_form`) rev 7. The box is now checked by default, labelled "Yes, send me GatorBait news, the Magazine and game alerts by email." Rollback: `checked:false` and the label "Yes, subscribe me to your newsletter."

**Email capture numbers (Count Contacts v5, Nov. 29):**
- 2,733 contacts, of which 2,636 are members.
- Members by email status: 1,770 SUBSCRIBED, 751 UNSUBSCRIBED, 107 NOT_SET, 5 PENDING.
- New members Oct. 30 to Nov. 29: 24, of whom 5 are SUBSCRIBED and 17 NOT_SET. The NOT_SET ones are free signups, not plan buyers.
- 54 bounced addresses.
- The GatorBait Email List form `6babfee8` is healthy: the opt-in is required, it uses double confirmation and ADVANCED spam protection, and 12 contacts are pending site-wide.

**Open items:**
- ~~**Member signup form (Brenden in the Editor)**~~ DONE by API on Nov. 29 (see the afternoon block above): the form lives in namespace `wix.identity.sm.v1.form`.
- **Ask Buddy form `8ab68d60`:** add an opt-in checkbox.
- ~~**Magazine signup:** move the box from the bottom to under the cover~~ DONE in loader rev 187: a second band sits under the cover row and the bottom one stays.
- **Signed-out direct loads of `/account/my-account` return 403.** The sale band's "Already a member? Manage membership" link points there. In-site clicks open the login popup; check this.
- **Page-to-page jump:** an investigator is measuring the cause and testing a fade fix.
- **Magazine PDF download** at the bottom of the page. Brenden wants it last.
- **"In this issue" underline:** shows blue instead of orange.
- **PRs:** #643 (cover standard plus these notes) and #644 (Magazine build) are open.
- **Who owns what:** Brenden is directing Jarvis on the Magazine, the page jumps and email capture. These items are no longer with Codex.

## Standing order: every Magazine issue gets cover art — Brenden, Nov. 29, 2026

Brenden: "Every time we put out the magazine, I want a piece of art on the front page. I want to stand out. I wanna be the best." Each cover should be something people share, save as a screensaver and look forward to, in the spirit of the old AP Mode thumbnails.

- **The cover is a designed piece of art.** It is never a plain photo plus a headline. It centers on one hero: one of our own photos (credited, e.g. Chris Spears) of a player, a coach or a moment, with layered depth, Barlow type and controlled orange/blue.
- **Every issue ships three sizes:**
  - the Magazine cover / share card, 1080x1350;
  - a phone wallpaper, 1170x2532, with the masthead kept clear of the lock-screen clock;
  - a desktop wallpaper, 2560x1440.
  - Offer the wallpapers as downloads on the issue.
- **Every fact on the art is verified.** That covers the score, date, venue and any name. Never put a player name on art without confirmation.
- **House cover model (Brenden approved, Nov. 29):** "Flowers in Flight" (`assets/covers/flowers-in-flight-cover-1536x2048.jpg`). Build every cover to this standard:
  - one navy color grade over the whole image;
  - players cut out over the stadium, with real depth;
  - a cream, paper-textured GATORBAIT masthead with MAGAZINE under it;
  - a huge two-line headline across the bottom that never covers the action;
  - a clean dateline at top and a credit bar at the bottom ("Photo illustration / Photo by Chris Spears" when the background is altered).
- **Every new Magazine issue shares with its cover (Brenden, Nov. 29).** Set the /magazine page's (STATIC_PAGE `nh0hy`) SEO tags to the cover:
  - `og:image` and `twitter:image` point to a 16:9 share card (1600x900) with the whole cover centered;
  - the title, description, `og:` and `twitter:` text use the issue headline;
  - the JSON-LD caption matches the cover.
  - The call: PATCH `https://www.wixapis.com/promote/seo/v1/item-seo-tags/STATIC_PAGE/nh0hy` with `{itemSeoTags:{tags},fieldMask:"tags",publish:true}`. Never run a full-site publish after it.
  - "Flowers in Flight" share card: `d3cfa5_ec319961e6e744c2ac5b43d79446faf4~mv2.jpg`.
  - A blog post announcing an issue uses the same 16:9 card as its cover image. Keep its photos to one cover image; the Spaces app turned a 13-photo gallery into a cluttered preview.
- **Cyber Weekend promo on the Magazine:** the sale embed `6e7b2d79` (rev 2) also mounts the band on /magazine, inside `#gbm-mag-promo-slot` when the Magazine provides it (beside the cover on desktop), otherwise directly above the page. It self-hides after Tuesday, Dec. 1, 11:59 p.m. ET. Rollback: `deploy/magazine-2026/postgame-fsu/flowers-in-flight/rollback-sale-embed-6e7b2d79-rev1.html`.
- Brenden rejected these on Nov. 29: gradient overlays on the photo, a headline that hides the air under a leaping player, the script logo and a green-scale masthead.

## Site status for every agent and desk — Nov. 29, 2026

Florida's regular season is over: Florida 26, Florida State 10 on Nov. 27 (8-4). Brenden's standing direction today: Jarvis is the single controller ("you are the boss", "allow all" for routine work); the approval list in START-HERE still holds (subscriber sends, automations, money, pricing and coupon terms, account connections, deleting live content).

- **Standing order, Nov. 29 (Brenden): everything stays in Claude, Anthropic-native only.** "I think you do just as good a job, so I think I just want everything to stay here. Native only anthropic skills." Jarvis and its Claude subagents run every department, including design and final artwork. This supersedes the Oct. 28 directive that final artwork is made in ChatGPT Pro through Muse, and it retires the Codex and Muse seats for new work (their files stay in the repo as history; nothing is deleted). No new third-party plugins. Connectors are used only where the work physically lives: Wix, GitHub, Gmail, Drive and Calendar. Other connected tools (Canva, Figma, Windsor, Metricool, OpusClip, Descript and the rest) are not used unless Brenden asks; none are disconnected.
- **Brenden's decision authority, Nov. 29:** "I want you to make all the decisions" and "Yes, to all." Jarvis decides editorial, design, layout, publishing, Magazine, recruiting, SEO and team operations, and reports after. Still brought to Brenden as a one-line recommendation: subscriber blasts beyond the normal new-post alert, payments/prices/coupons, DNS, Meta/Google account connections, deleting live content.
- **Every published blog post sends an email and a Spaces app notification** (Brenden, Nov. 29; automation `e4ff0da9`, active). Treat each publish as a send. A different email look means editing that automation's template, or turning the automation off and sending by hand; the automation stays on unless Brenden says otherwise. GATOR49 now expires Tuesday, Dec. 1, 11:59:59 p.m. ET (coupon `e37f38b9`). Magazine loader `1dd74333` is at rev 184, pin `f77f6f23` (lead heading "The Win"); rollback pins `e698dba7`, then `0667bc89`.
- **Owner directives, Nov. 29 evening (Brenden: "Yes, to all"; "commit this all to memory"):**
  1. **Keep pace with competitors by email.** Every GatorBait post already emails subscribers and pushes to Spaces, so matching means publishing a real, verified story each time a competitor emails. Watch brenden@gatorbaitmedia.com (approved: subscribe it to the free 247Sports, On3, Rivals, The Athletic, OnlyGators and Gator Country newsletters, for monitoring only; Gator Country is never a source). Caps: at most 4 extra sends a day, none 10 p.m. to 7 a.m. ET, none unverified. Monday report: their sends vs ours, opens, unsubscribes.
  2. **Learning loops on every desk:** after-action on every story and Magazine edition (what we ran, timing vs competitors, results, one change); promote a lesson only when seen twice.
  3. **Our own voice:** copy reads like our people wrote it: sourced specifics, quotes, scene, numbers in context; no generic AI phrasing. Honesty stays: real bylines, no invented quotes.
  4. **SEO on every story:** focus keyword in title, slug, first paragraph and meta; internal links to recruiting, stats and Magazine; confirm the post appears in the sitemap.
  5. **Discovery:** apply to Google News (Publisher Center, needs Brenden's Google sign-in); register with Bing Webmaster/IndexNow; allow search and answer bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot) in robots.txt; add llms.txt if Wix can serve it.
  6. **Decision authority:** Jarvis makes all decisions; Brenden pre-approved these items.
- **Standing rules, Nov. 29 (Brenden):**
  - **One look sitewide.** Every page uses the same shell, type scale and mobile width; no page renders zoomed in or out compared with the others (watch the native Wix routes that force a 320-px viewport). The only page with its own look is the Magazine.
  - **Magazine repurposing.** When a published article goes into the Magazine, retitle it so it reads as a different piece (new display headline and dek in the Magazine; the link still goes to the real post), and refresh every fact to the current read before the edition ships (records, rankings, standings, bowl status, injuries), with sources.
- **Homepage, no pregame:** the story lists come from `sports-live/broadcast-home-light.js`, pinned in embed `0c13f955` (rev 47) to commit `dc6ecddd` (PR #637). `STALE_BEFORE` is Nov. 27 18:00 UTC and the title filter covers the FSU pregame titles. Embed `622d8ece` (rev 74) carries the same filter but is not the live path. Verified at 390 and 1366 px. Rollback: repin `0c13f955` to `16df2e79`. Receipt: #34 comment 7248861126.
- **Cyber Weekend sale band:** embed `6e7b2d79-407f-4acf-89ed-dd6e378087c8` (HEAD, rev 1). Blue band at the top of the homepage and a shadow-DOM card above Keep Reading on every article. Code GATOR49, "Ends Tuesday, Dec. 1", links to `/pricing-plans`; hides itself after 2026-12-02 04:59:59 UTC. Rollback: disable the embed. **Open:** GATOR49 has no end date in Wix; setting one is Brenden's call. Receipt: #34 comment 7248900031.
- **McCloud post `037cb5c5`:** cover and gallery now show him in the headdress (Brenden's ask; the hold on those photos is lifted for this post).
- **Cork column `aa37f13f`:** the typed "By Buddy Martin / Gatorbaitmedia.com" lines came back after a 3:30 p.m. Nov. 28 re-save and were removed again in place on Nov. 29 (47 to 44 nodes). If they return, find who is re-saving before editing again.
- **`/florida-football-stats` to `/groups` is intended** (redirect `a75975ec`, see below); do not report it as broken. `/recruiting` does not exist yet.
- **About page (`/about`):** still the 2019 letter. Rewrite drafted; headshot and bio request emailed to Buddy, Franz, Loren, Eddie and Chris on Nov. 29, replies due Wednesday, Dec. 2 (Gmail thread 1a224f2e2b46529d). The page is Editor-built, so publishing needs the Mac session.
- **Recruiting desk:** Brenden wants a recruiting page and says Muse made a tracker with names. It is not in this repo, Drive, Gmail or Notion; only `skills/gatorbait-writer/references/RECRUITING-DESK.md` (rules, no names). Waiting on Brenden for the Muse link or file.
- **Postgame Magazine (embed `1dd74333`):** Brenden does not like the live layout. Rebuild in progress on branch `jarvis/fsu-postgame-magazine-20261127` with Buddy Martin as the lead, the Cork column added and no duplicate stories. Nothing live changed yet.
- **Published Nov. 29, 01:54 UTC:** "Two Halves, Finally" (`0463e21e`, GatorBait Staff, `/post/florida-won-both-halves-at-florida-state`); it emailed subscribers and pushed to Spaces. Still unpublished: `1718dfda` ("The Field Did the Work", held in reserve) and `be4855ac` ("Have Gators, Will Travel", Florida 4-1 on the road; in copy desk, ESPN-verified Nov. 29).
- **SEO and discovery audit, Nov. 29:** GatorBait is already a Google News source (Google ended applications in 2025; nothing to file). robots.txt now names Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User (rollback: remove that 12-line group; copy in #34 comment 7249313879). llms.txt already live. Sitemaps healthy. Needs Brenden's sign-in: Search Console (submit sitemap, request indexing for the five FSU postgame stories missing from Google News), Publisher Center details check, Bing Webmaster import from Search Console. Open: /about still the 2019 letter; footer says info@ while llms.txt and Contact say brenden@ (pick one).
- **Learning loops:** PR #641 adds docs/LEARNING-LOOP.md, docs/LESSONS-DIGEST.md (every past lesson seen twice or more, by desk), the house-voice check, the SEO routine and automation/after_action.py.
- **Newsroom line (Brenden confirmed Nov. 29):** intake, copy desk, publication QC and Muse handoff (`agents/`), plus `skills/gatorbait-writer`; design work uses `skills/gatorbait-graphic-design` and `skills/gatorbait-broadcast-graphics`. One controller publishes.
- **Revenue is a priority; merchandise is not active yet.** Brenden: "Of course, I wanna make money." The live money play is the $49 All Access sale. He is not selling merchandise right now, so no merch promotion until he says go: "Shop Gear" still forwards to the itemorder store, the Shopify trial store is untouched, and `docs/merch/LAUNCH-PLAN-2026-10-25.md` stays the plan to pick up.
- **Marketing and analytics:** `skills/gatorbait-agency` (campaigns and distribution) and the department pitches in `deploy/dept-ideas/` (seo, social, outreach, research, design, web, ops). Show the numbers behind any recommendation (Master Control business decision rule).

## Sumrall column fixed, email automation checked, Chris Spears photos cleared — Nov. 28, 2026

- **Post `aa37f13f-8377-4ea1-948c-3b9045b68eb7`** (Buddy Martin, "Sumrall Won't Pop the Cork. Fine. At Least We Can Crack A Beer, Right?", `/post/sumrall-wont-pop-the-cork`): published by Codex at 2:17 p.m. ET; write ownership passed to Jarvis, and Brenden then said "you have to fix it." Two in-place edits, each a draft-only `UPDATE`, a read-back, then `UPDATE_PUBLISH`. Edit 1 (live 2:27 p.m. ET): cleared the legacy `heroImage`, deleted the "By Buddy Martin" and "GatorBaitMedia.com" paragraphs from the top of the body (kept his dek and the photo credit), 44 to 42 nodes. Edit 2 (live 2:36 p.m. ET): added Chris Spears's photo `16b519_f8f3bb830bde4908a34ce69528161484~mv2.jpg` (3000 x 1840) under "Open A Beer!", caption "Photo by Chris Spears", 43 nodes. Everything else matched by read-back, first-published time unchanged (LESSONS 129). Verified on the live page at 390 and 1366 px; the Wix app itself was not checked (no access from here). Receipts: #34 comments 7244539613, 7244650915, 7244680216.
- **Email automation (read-only):** `e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31` "Notify when a blog post is published", origin PREINSTALLED, **revision 14, ACTIVE**, last changed Nov. 19, 9:56 p.m. ET. Trigger `wix_blog-new_blog_post`; email (template `c508d50d`, message `4e11497e`, segment `3358024e`, unsubscribed excluded) then the Spaces push. The Story Alert workflows `5006baf5` and `824714d4` no longer exist (404). **Delivery of the 2:17 p.m. email is unproven:** the run log is not in the API and this session has no browser (LESSONS 130); Brenden or a Mac session reads Automations, View run log.
- **Chris Spears's photos:** 76 files in the Wix media bin folder `06e9a26d00c54fd3892ce5817f4ad576` ("11.27.26 Florida football vs FSU (csp5) (N of 88)", ids `16b519_...`), cleared for article thumbnails (START-HERE, Standing orders 5). The Magazine kit's validator wants `d3cfa5_` plus 32 hex ids, so a Chris photo used in the Magazine needs that check relaxed or an import into that id space. Jarvis is holding back the four photos with the Seminole headdress, the cigar photo and the banner photo until Brenden says.
- **Halftime angle (his words are the source, START-HERE Standing orders 4):** Florida trailed at halftime in each of the seven games before FSU (Missouri 10-20, South Carolina 10-17, Texas 10-17, Georgia 0-24, Oklahoma 7-13, Kentucky 2-7, Vanderbilt 17-24) and led FSU 10-3; the last halftime lead before that was Ole Miss on Sept. 26. The vertical clip set, the Magazine rebuild and the angle piece are in progress; the angle piece, when written, stays a draft until Brenden says yes, because publishing it fires the new-post email.

## Stats page: dead address redirected, scroll guard added — Nov. 28, 2026

- `/florida-football-stats` has no Wix page (Wix has no API that creates one) and returned a real 404. The stats page itself has been live since Nov. 8 at `/groups` (PR #538, approved by Brenden: embed `756655cf` draws over the Wix Groups listing there). Jarvis added an exact SEO redirect `/florida-football-stats` to `/groups` (redirect id `a75975ec-7b96-478c-a5d8-6f242681c505`; no site publish). Wix's edge had cached the old bare-address 404 for exactly one hour, so the bare address began redirecting at about 11:15 a.m. ET; the other forms redirected at once.
- The stand-in had a defect: the Wix Groups app still runs under the hidden page and scrolls it to a wrong anchor, so the stats opened at the footer on every load. New embed `cae47218-1573-4594-8444-576cba9e9121`, "GBM - Stats Scroll Guard v1" (HEAD, ESSENTIAL, `loadOnce` false, 726 characters; source `deploy/wix-served/florida-stats-scroll-guard.html`), blocks only that app's `window.scrollTo` on `/groups` and `/florida-football-stats`. Verified live at 390 and 1366 px; the real group pages (`/group/<name>/discussion`) are unaffected. The stats embed `756655cf` was not touched (14,885 of 15,000 characters).
- Rollback: disable or delete the guard embed; `DELETE /seo-redirects-service/v1/redirects/a75975ec-7b96-478c-a5d8-6f242681c505` for the redirect (browsers cache a 301 hard, so re-test with a fresh query string).
- Cost of the stand-in: the Wix Groups listing at `/groups`, and the older `/message-board` redirect to it, show the stats. The eight groups still work at their own addresses.
- Clean fix, Brenden's call: add a blank page `florida-football-stats` (hidden from the menu) in the Wix Editor and publish. Then remove `groups` from the stats embed's route guard, delete the redirect and the scroll guard, and re-apply every page's API-set SEO (Lesson 47: `docs/PAGE-SEO-2026-09-28.json` plus `/magazine`), since a full publish rolls it back.

## Post template label: columnists always read Column — Nov. 28, 2026

- Brenden approved it ("Yeah, change the label"). Franz Beard's new column read Game story because the template (embed `14a887e3`, "GBM - Post template v1") picks the article-page label from the slug first and only falls back to the author rule when no slug rule matched; his slug contains "beat". Live change, embed rev 30 to 31, one guarded replacement (14,986 to 14,987 characters, cap 15,000; guard: rev 30, djb2xor `2824106910`, old string present once):
  - old: `o===l.length&&s&&/buddy m|franz b|carlton r/i.test(s.textContent)&&(t="Column")`
  - new: `s&&/buddy m|franz b|carlton r/i.test(s.textContent)&&t!=="Tonight"&&(t="Column")`
  - `Tonight` is excluded on purpose: the same function turns the wide-hero layout on for that label.
- Verified live: the same 28 posts captured before and after; only Franz's column changed (Game story to Column). All 13 Buddy, Franz and Carlton posts in the sample read Column, except Buddy's Tonight post, which keeps Tonight and its wide hero. Rev 31 djb2xor `69929696`.
- Rollback: swap the two strings back at the then-current revision.
- Do not rebuild the template from `deploy/post-template/` (Oct. 4 snapshots of 14,923 and 14,718 characters that still carry the `i===KICK.length&&` rule): the live embed has moved on, and a rebuild would undo this fix.

## Email volume caps removed — owner direction, Nov. 27, 2026

Apply [the current policy and exact owner quote](../../../docs/EMAIL-VOLUME-POLICY-2026-11-27.md), recorded in [issue #34](https://github.com/Presidente49/gatorbait-media-redesign/issues/34#issuecomment-7220181198). The former one-list-send-per-24-hours/seven-per-seven-days caps and extra approval solely to exceed them are superseded. Retain dated incidents and earlier cap holds below as historical facts. Current authorization scope, consent/suppression, account/provider status, verified sender, list health and duplicate prevention remain controlling; no provider or automation change is made by recording this policy.

## Standing owner orders — Brenden, Nov. 28, 2026 (until he says otherwise)

- **The site stays wide open.** No gating on anything. The robot check (reCAPTCHA on sign-up and login) is gone and stays gone; nobody turns it, a sign-up wall or member-only access back on.
- **Sale copy:** any new sale copy anywhere says **Tuesday, Dec. 1**, never Monday and never Nov. 30. **Nothing sale-related is retired before Tuesday night at 11:55 p.m. ET** (2026-12-02T04:55:00Z).
- **Facebook:** a draft from the Nov. 27 Best Fridays show is sitting on the Page. **Do not publish it**; the game is over and the content is expired. Jarvis has no Facebook connector (Metricool here is linked to a different page, OpusClip needs a plan upgrade), so whoever owns the Page drafts leaves it unpublished or deletes it.
- **Before changing a sale, analyze what is already sold.** About four or five coupon purchases were in by midday Nov. 28.

### Done Nov. 28 (receipts in issue #34)

- Pricing embed `78528a4b` rev 9 to 10 (handoff from Muse through Brenden: "the pricing page fix is yours now, Codex is off it"): the All Access Annual note reads "Black Friday/Cyber Weekend, Nov. 27–Dec. 1." and now shows until 2026-12-02T04:55:00Z instead of vanishing Monday midnight. `deploy/pricing-2026/cyber-weekend/pricing-terms.html` is the matching source and equals live rev 10 byte for byte (7,591 characters, djb2xor `57211538`). Guard before the write: rev 9, fingerprint `34765870`. Verified signed out at 390 and 1366 px.
- Pregame sources (`sports-live/magazine-fsu.js` line 8, `sports-live/magazine-issue-fsu.json` lines 2520 and 3028) carry the same dates, changed to Dec. 1. The surface sweep found two more sentences in that JSON that the handoff did not name (the Cyber Weekend blurb at line 2444 and the story body at line 2523); they now say Tuesday, Dec. 1 too, matching the live Cyber Weekend post. The live Magazine serves the postgame bundle, so these are record-keeping. The JS line holds both "Nov. 27–30." and "Nov 27–30 only."; the handoff named only the first, and both were changed so the file does not contradict itself.
- Franz Beard's Milwaukee column (`027b3c1e`): "Tower Hill Arena" to "the O'Connell Center". His Thanksgiving column (`c3ca8544`): "that blow causing" to "that blow, causing" (his Drive original has the same missing comma). Each was one text node, published in place with no new-post alert, and the full text before and after matched apart from that phrase.
- Live coupon facts at 1 p.m. ET: GATOR49 active, used 10, $50 off with no expiry and no cycle limit (so $49 at every annual renewal); RENEW49 active, used 3, first cycle only, expires Nov. 30 11:59:59 p.m. ET; RENEW10 active, expires Nov. 30 11:59:59 p.m. ET; CYBER49 inactive. No coupon, plan, price, email, automation or social post was changed.
- **Order analysis, 1:15 p.m. ET (read-only, counts only).** Since Nov. 27: 10 paid All Access Annual orders, all on GATOR49 (Brenden had estimated four or five), 2 abandoned checkouts, no other plan sold; plus 3 RENEW49 sign-ups on Nov. 19. A buyer's subscription stores the coupon, the discount and its cycle limit: GATOR49 has none, so those 10 renew at the discounted price every year; RENEW49 is first cycle only, so its 3 renew at list in 2027. Wix does not document what an expired coupon does to renewals, and none renews before Nov. 2027, so never deactivate, delete or re-scope a coupon; only `expirationTime` may change, and only with Brenden's yes. GATORNIGHT20 (20% off the first cycle, All Access Annual, no expiry, 0 uses, from the Oct. 14 daily-news offer) is also still active.
- **Open, nothing changed:** (1) RENEW49 and RENEW10 expire Monday, Nov. 30 at 11:59:59 p.m. ET, a day before Brenden's Tuesday 11:55 p.m. floor (the pricing page's "Renewing now? Use code RENEW10" note, embed `74c4487f`, has no date and would keep advertising a dead code); recommendation to Brenden: extend both to 1796187300000 ms (2026-12-02T04:55:00Z) and bound the RENEW10 note at the same time; GATOR49 stays untouched until Wix confirms an expiry leaves its 10 subscriptions alone. (2) The public pregame members PDF (post `23ea7408`, built Nov. 27) still says Monday on two pages; rebuild it from the corrected JSON and replace the file (members-download rule in `docs/jobs/game-week.md`). (3) An unsent draft email campaign (`5d50c683`, "Last chance: come back to GatorBait for $49") says "ends Monday night, Nov. 30": do not send it. (4) Sent emails cannot change; the Nov. 28 morning email already carried Tuesday, 11:55 p.m.

## Standing order: publish writer stories without asking — owner direction, Nov. 2, 2026

- Brenden, Nov. 2, photo rule: a game story always runs a current photo from that game; if none exists, make a graphic. Pull from floridagators.com only when we must, with proper attribution. Chris Spears's SmugMug is ours to use (he is credentialed and works for GatorBait; Brenden owns those photos). A new media ID of the same photograph is still a reused photo; compare the pictures, not the IDs. Open: the SmugMug gallery link has not been supplied.
- Brenden, Nov. 2: "If you get emails today for stories just post them, don't ask me... you have approval for everything... do whatever you think is best." Stories from Buddy, Franz, Loren, Eddie, Carlton and Chris (email or Writer Portal) go through the copy desk and are published under the writer's byline without asking. GatorBait Staff stories still wait for Buddy's "Approved". The Newsroom desk routine carries this order.
- Unchanged: no subscriber email campaigns, automation toggles, payments, memberships, pricing, DNS or live-content deletion without his explicit yes.
- No-refund wording is on the plan terms; see `docs/REFUND-AND-TRIAL-POLICY-2026-11-02.md`.

## Codex out of tokens; Jarvis is sole controller — owner direction, Nov. 2, 2026

- Brenden, Nov. 2: "The Codex is out of the picture right now. I'm out of tokens. You gotta take over." Until he says Codex is back, Jarvis (this Claude controller) holds Codex's lane as well as the copy desk: Wix articles, writing, review, publication, web design, email, app-push copy, QC and PR merges within the existing hard lines. One controller, one production writer per object still applies.
- Codex-authored work left open (not abandoned, not auto-merged): PR #460 (Oct. 31 magazine refresh, with #463 and #464 stacked on it), #433, #432 and #425 (drafts), plus its `codex/*` branches. Pick them up only when a task needs them; re-read live state first.
- Unchanged hard lines: no subscriber email send, automation toggle, payment, membership, pricing, DNS or live-content deletion without Brenden's explicit yes. Taking over does not lift them.
- Muse (Marlowe) handoffs still arrive by email and issue #34; the Writer Portal is readable from brenden@gatorbaitmedia.com, so the desk reads filings directly.

## Standing rule: every email send gets a Spaces push — owner direction, Nov. 2, 2026

- Brenden, Nov. 2: "If we send an email we send a Spaces push. That is standard." Every list email (campaign, magazine, story alert) is paired with one Spaces app push to the same audience. Treat the pair as one release: the release is not complete until both are done.
- Wix has no API to push to Spaces members (dashboard Mobile App → Push notifications → Create, or Wix owner app → Marketing → Mobile Announcements, owner only). So the controller drafts the push copy, target segment and link, hands it to Brenden with the email evidence, and tracks it as an open item until he confirms it was sent. Do not report an email release as fully done while its push is open.
- Native new-post automation `e4ff0da9` already sends push and email together for new blog posts; no separate pair is needed for those. Hand-built campaigns (for example the postgame magazine) get no automatic push.
- Open now: push for the Nov. 2 postgame magazine email (campaign `e662b1e2-bd4b-480e-9596-fcf7cb9455a6`), copy handed to Brenden.
- This rule changes no send authority: each email send still needs Brenden's explicit yes, and the push is his to send.

## Muse morning desk route saved, connection unverified — Oct. 29, 2026

- Direct owner direction identifies `~/workspace/gatorbait-agency/team-handoff/TEAM-STATUS.md` as the primary incoming operations desk. Read its top entries first and follow exact file references before asking the owner or searching a generic inbox; the desk can carry email and other-channel jobs. Muse supplies requests; Codex controls priority, acceptance, execution, implementation, QC and completion within Brenden's scope. A recommendation is not automatic acceptance; current user instructions and source/billing/access boundaries remain controlling.
- Owner-supplied current entries: **10:56 membership FAQ** → `~/workspace/gatorbait-media/ops/help-page-faq-draft-2026-10-29.md`; **10:52 Buddy exact photo** → `~/workspace/gatorbait-media/article-posts/2026-10-29/buddy-martin-spooks-halloween-georgia/photo.jpg`. These are referenced work items, not proof the files were opened or tasks accepted/executed. Entry times are as supplied; timezone is not established here. Full filings stay private.
- At this check, the desk path is not mounted on the cloud host. The controller's device check reports the business Desktop Commander Mac offline for about 288 hours and no devices on the personal Desktop Commander connection. Status remains **UNVERIFIED/BLOCKED**, not connected; saving these paths does not establish remote access. Recheck actual availability when resuming rather than treating this dated device state as permanent.
- When the real route exists, log exact-item acceptance, execution and result back to that same desk. No new watcher, schedule or duplicate ledger; no Symphony or TinyFish. This routing record changes no organization, account, permissions, billing or runtime connection and completes neither referenced task.

## Reusable newsroom workflow and Symphony retirement — Oct. 29, 2026

- Direct owner instruction retires Symphony for GatorBait. Do not call it, dispatch through Maestro or resume its paused work. Preserve older provider/repair receipts as historical evidence; they are not current routing authority. Use supported direct connectors and actual authorized browser access, retaining the one controller and production writer.
- Canonical skills now cover writer portal/Gmail intake, copy desk, public publication QC and exact-item Muse handoff. The master router and project entrypoints load them. Four bounded portable roles have project Codex TOML and Claude discovery definitions; models, permissions and service connections inherit from the host. These definitions are not proof of active agents, connected Muse, automatic intake, delivered art or scheduled execution.
- Final artwork remains regular ChatGPT Pro normal Chat only. Preserve authentic source assets, Chat provenance/original masters, exact upload-only instructions, visible writer bylines, unique relevant front-page photos and one visible article lead. Separate source acceptance, native draft, publication, website/app QC, handoff acceptance and actual delivery.
- Current unpublished source and access work stays in private receipts. This documentation/agent release publishes no manuscripts or private mail/file IDs and does not release the staged columns, replay alerts, share a folder, reconnect an account, change billing or add a schedule.

## Verified Claude/Symphony bridge and mobile article stability — Oct. 28, 2026

- Claude Code on the current MacBook Pro and Codex each completed a real Symphony native Wix read. Claude's own successful backend receipt is 23:21:57.665Z, not a connector-list inference. Incoming clients and outbound connected-server lists remain separate. This does not prove another computer or every service permission.
- Two local cached Claude hook faults were repaired with snapshots: the Python 3.9 launcher re-execs an already-installed 3.12 with its original version guard retained, and seven Cortex script paths now quote Application Support. The existing session reloaded hooks and reached Symphony. Native reads pass; credential-write and approach denials remain enforced. No auth, scope, permission or account change. Plugin updates may replace cached files.
- Existing formatter `14a887e3` is now revision 29, SHA-256 `56e4afc1c3e6410c9092eecd145b3696b00787a489b153c48c4a7e30e3410b3f`, 14,955 characters/UTF-8 bytes. It preserves the current approved cover/canonical guards and reserves proportional empty mobile cover space through Wix hydration. Expanded existing CSS is unchanged except one 246-character rule. Source/build/rollback/QC: `deploy/article-cover-cls-20261028/`, [PR #450](https://github.com/Presidente49/gatorbait-media-redesign/pull/450), merge `c7ccabfe2b369b380af4d12d800e47367e65e9cb`.
- Maestro performed the sole successful guarded PATCH after read-only construction, baseline revision/hash and exact candidate hash/length checks. Root independently verified native content/settings at 00:02:58Z on Oct. 29 and five affected/control article objects at 00:03:32Z: full text, member IDs, URLs, media and publication timestamps unchanged. Neighbor viewport `fdc2127a` revision 90 and broadcast `a5452619` revision 10 are exact-object unchanged. Earlier opaque inline-execution errors did not change Wix; their cause was not established as size or access. A plain explicit compact delta succeeded without changing access.
- Thirteen full-embed previews, 20 existing regressions, 18 empty-slot fixtures and all-three-script Semgrep pass. Claude independently approved source. Actual native article links/Back reload correctly; the installed history dispatcher clears stale art/reservation after 31 seconds and restores an exact valid pair by 2.5 seconds. No native SPA tap is claimed.
- All eight ordinary public cases passed on the exact candidate by 00:07:48Z on Oct. 29: four affected 390 px stories; Buddy 320/430/1366; Georgia 390 native-cover control. Actual writers are Buddy Martin, Franz Beard and GatorBait Staff as appropriate; full paragraphs/ending, visible honest credit, one loaded intended cover, prose initial and no overflow pass. Buddy 390 browser CLS is 0.004200 versus 0.208381 baseline median (about 98% lower); 320/430 are 0.004614/0.004818. These are unthrottled browser lab checks, not field or physical-device Safari measurements. Desktop geometry is unchanged; desktop CLS is outside this mobile repair. Five cached old-source samples cleared with bounded waits, not additional patches.
- No article publication/update, Editor publish, email/push replay, contact, social, account or billing action. Existing intake/publication/delivery/social proofs remain separate. Rollback is exact `deploy/article-cover-cls-20261028/rollback-rev28.html`, using the current native revision and preserved ESSENTIAL/settings; do not blindly reuse revision 28.


## Earlier article cover and opening-initial recovery — Oct. 28, 2026

- Existing article formatter `14a887e3-38ea-4258-ae0b-7d19cf9feead` advanced revision27→28 with one exact-revision/HTML guard. Native save and independent native readback match SHA-256 `0dbc42a3bd04c074708d1596513387707d8360d83e74e548845803fabe32bab2`, 14,931 characters / 14,993 UTF-8 bytes. Name, enabled=true, loadOnce=false, HEAD placement and ESSENTIAL category were preserved. Source/build/approved public cover references/rollback: `deploy/article-cover-recovery-20261028/`, [PR #444](https://github.com/Presidente49/gatorbait-media-redesign/pull/444), merge `e322ec2273b8c59b8a0f1d25904d7e6eef12f272`.
- Four posts had displayed permanent native covers and matching OG assets but empty native hero sections: Golden `38b61b3e`, Rays `3a2f5e4d`, Stetson `f4a82145` and Buddy `0d19fffc`. The existing formatter now fills only those four verified canonical/asset pairs in their existing empty sections, yields to native or matching inline images and removes stale art on route/metadata changes. Geometry and concise honest alt text are retained, including the Rays AI-assisted illustration label. This is a bounded specific recovery, not a universal OG-to-cover guarantee or a write to native hero metadata.
- The same existing 30-second lifecycle now skips archive/photo credits and the quoted deck when choosing opening prose. Georgia `cf6d98dc` keeps its populated native hero; its initial now starts on prose. Only the provably expired Oct.17 Up Next code/CSS was removed to stay below the native limit. The existing three inline script identities remain; no additional renderer/embed, timer or publisher was created.
- Twenty browser regressions, exact three-script Node syntax and the complete-template free Semgrep gate passed. Independent candidate checks then ordinary non-intercepted public pages passed at390/430/1366/1920 for all five stories: one loaded intended image, actual writer, complete saved paragraphs/ending, credits, a large initial on the intended prose and no overflow. Final ordinary samples completed17:48:53–17:48:56Z. These are browser/phone-width checks, not physical Spaces-device or push-delivery certification. Existing narrow desktop-UA Wix layout behavior was reproduced as baseline and is not claimed repaired.
- Native authors, native cover IDs/display flags and first/last publication timestamps were compared immediately before/after the formatter patch and stayed unchanged. Existing Blog automation `e4ff0da9` remained revision6. No article publication/update, Editor publish, email/push replay, campaign, audience, account or billing change was made by this presentation repair. Initial public samples still had the old cached template; a fresh query showed the new source17:46Z and ordinary canonicals passed17:48Z. No second patch was sent to chase propagation.
- This supersedes older same-day claims that saving cover media or a generic probe hard=[] established a visible hero. Keep actual source acceptance, canonical publication, website QC, Spaces device/card, email/push delivery, Muse acceptance and native social IDs separate. The five website presentation holds are cleared; social acceptance/caption correction and a genuine autonomous scheduled publication test remain separately tracked in the private ledger/issue #34.
- Rollback is exact `rollback-v27.html`. Re-read the current native revision/object, preserve concurrent work and restore only that HTML with the existing category/settings. Never create another embed, blindly reuse revision27 or republish an article to repair presentation.

## Verified homepage delivery/accessibility release — Oct. 28, 2026

- PR #441 merged as `a2fb77c94d707761245d26540ad9fd1ea9c66cc3`. The existing homepage presentation owner `0c13f955-74bf-484c-abd9-359a5eef271b` was advanced from revision29 to30 with a guarded pin-only runtime update. It loads `https://rawcdn.githack.com/Presidente49/gatorbait-media-redesign/a2fb77c94d707761245d26540ad9fd1ea9c66cc3/sports-live/broadcast-home-color.js`; actual JavaScript SHA-256 is `2d890eed6949ef64b12a520fcae1e54de2d9f877968d80bd4bc383025ba444e5` (81,274bytes). Native read-back preserves name, enabled state, loadOnce=false, HEAD position and ESSENTIAL category. No Editor publish.
- Current compact cards select responsive160/320/480 sources instead of800px; lead/feature photography, crops, story order and bylines are preserved. In the paired real-origin DPR1 check, the six compact image responses total750,913→59,317bytes (92.1% reduction); this is not a whole-page speed or field-CWV claim. DPR3 selects320w for92px slots. Keyboard focus stays inside clipped card borders. Conditional ticker pause/reduced-motion/focus and mobile scoreboard accessibility have fixture proof; those states were absent from the current public model.
- Syntax,28 existing homepage regressions,92 component assertions and independent real-origin comparisons at320/390/430/1366 pass. Post-change public pages load the actual merged pin/hash and preserve all9story/byline/media identities, decoded photos, crops, geometry and routes without overflow. Public checks are anonymous browser emulation, not authenticated checkout or physical-device certification. Existing Wix-hosted wixTagManager/CAPI errors remain; no fake global or account/tracking change was introduced.
- The magazine generator's existing selector encoding now covers every edition. Fresh output falls189,692→183,107bytes under the unchanged188,416-byte limit; decoded CSS, article data, credits, build ID and runtime are identical. Content parity, deterministic build and four-width reader checks pass. This is a source/build correction, not a live magazine-pin deployment.
- GitHub's homepage and magazine candidate stages pass. The final production-wide audit still reports four untouched live-magazine freshness assertions and two article cookie/headline overlaps (run40717861792); no homepage hard failures. Those existing surfaces were not changed or their checks weakened. Separately claimed article-template/email work stays with its current owner.
- Master Control, Wix Operator, Symphony adapter and subordinate Pit Crew guidance now distinguish verified provider data from agent reports and actual tool gates from inferred task notes. The [owner-provided team handoff](team-handoff.md) records Marlowe XO, the three arms, Buddy's authority and the existing host-local desk/social-claim/log paths. Those paths are absent on this cloud host; no shared-context or live heartbeat claim follows. No new schedules, spending, email/push, membership or account changes.
- Rollback: `deploy/symphony-repairs-20261028/embed-before.json` retains the complete revision29 object. Re-read the current revision, restore only its original HTML with the ESSENTIAL category and verify the public result; never blindly send revision29 or enable a second loader. The existing editorial package/expiry remains unchanged.

## Verified front-page checkpoint — Oct. 28, 2026

- Franz's morning Georgia filing is published as native post `cf6d98dc-6a1c-4dfe-9234-df9e3774aad5`, actual canonical `/post/why-i-despise-the-georgia-bulldogs-and-why-you-should-too-2`, first publication12:36:55Z. Complete source provenance/private copy-desk receipt retained; house voice PASS. The lead now uses distinct owned Chris Spears archive photo `16b519_d03e2d3ca3b34a9f863a7e55157ec1d1~mv2.jpg` (3000×1925, Nov.2,2024), replacing the mistakenly repeated defensive-tackle image. Full article copy, five sections, byline and ending pass public390/1366.
- Franz basketball `38b61b3e-aec3-43ec-b838-0398d0b16bda` uses owned Spears Stetson bench image `16b519_3bed0fd607d146ffb23884af421e2eb4~mv2.jpg` (3000×1902), replacing the badly cropped portrait. Fresh native/RSS canonical is `/post/golden-still-looking-to-solidify-his-bench-rotation-florida-basketball`. Cover, matching hero and caption saved; original publication and article prose preserved. No slug/SEO field was written by this cover repair.
- Buddy `3b68fc68-2735-4209-855b-c635189578a0` retains `/post/florida-georgia-sumrall-knows-the-math` and original Oct.27 publication. The owner's exact supplied 1280×720 show graphic is READY asset `d3cfa5_712da939ff25435886f64d82c25674a7~mv2.jpg`; remote original bytes match attachment SHA-256 `622a474dd2e20cefddfe87a6f6dba29cc7fa14f4318b5cbbb09b93cb27edb2be`. It is uploaded unchanged and applied as displayed custom cover/native hero. Removed only the duplicate body IMAGE after independent public QC; all remaining84 nodes/credit and substantive copy preserved. Final fresh public390/1366 confirms exactly one decoded, fully contained original graphic, visible Buddy byline/credit and complete ending; propagation has cleared. The separate generated adaptation was never uploaded or deployed. Owner likes the supplied blue/orange architectural thumbnail style with oversized cream/metallic type.
- Live skin owner `0c13f955-74bf-484c-abd9-359a5eef271b` revision29 loads immutable `https://rawcdn.githack.com/Presidente49/gatorbait-media-redesign/e83e37259ad51a277e5a9575158ad0369a53d3e5/sports-live/broadcast-home-color.js`; SHA-256 `c946e8eb431eecb6dd0e7280f7b2ebedf1252c994572e1725f7c16ef2aa6e462`. New jsDelivr references fail its50MB repository-package limit; actual alternate-CDN JavaScript MIME/hash/browser checks passed. Same existing owner, no Editor publish.
- Final REAL public390/430/1366 checks pass matching immutable bytes, nine visible accurate `By [RSS creator]` author labels, eight loaded distinct photo IDs, contained original Buddy graphic, intact Georgia/Golden focal points, no overflow/duplicate IDs and correct order. Georgia leads; Golden and Buddy are the two features; Rays is compact supporting coverage; Urban Renewal is last. Today's exact order package ends04:00ZOct29, restoring prior writer/staff defaults; the specific Rays recap stays compact at every index. Syntax and20 regressions pass. Native article author strips were already visible in all10 five-story/two-width checks; no article-template mutation.
- User requires visible writer bylines separate from photo credits and no repeated front-page photo assets. Rulebook updated. Broader landing-page redesign is explicitly deferred. No manual email/push replay or automation change. Actual Spaces device/card remains unverified. No CI runs were returned, so no CI pass claimed.
- Release/rollback and public receipt: `deploy/front-page-package-20261028/`, PR440. Earlier failed order/cached response evidence remains private; current production facts above supersede earlier dated pins.


## Verified controller checkpoint — Oct. 25, 2026

Codex remains the active controller/sole production writer, with bounded parallel Copy Desk, email and app specialists. OpenClaw is retired by owner direction; do not restart it. Current native state supersedes the dated notes below.

- Franz and both Buddy columns are published once. Buddy tribute `/post/a-podcast-tribute-david-moulton` at 21:00:36Z and updated `/post/the-ninth-game-is-collecting-its-toll-one-body-at-a-time` at 21:06:18Z preserve full copy, native Buddy byline and accurate visual credits. Independent public desktop QC passes one cover, no repeated inline art, full ending, headings/ranking ties and no overflow. Shared template `14a887e3` is revision 27: bounded late-Ricos reapplication restores one actual 87.4px B/F. Seven meaningful regression tests and the exact complete-template free SAST gate pass. Source and the reviewed free checks merged in PR #427; no full-site DAST or billing change. Genuine mobile and measured loading speed remain open.
- Existing native Blog workflow `e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31` revision 4 ACTIVE/VALID retains automatic branded email then Spaces push. Both Buddy genuine-post runs completed both actions for 1,862 selected; actual email messages were received. Moulton statistics: 1,835 sent, 1,831 delivered, 4 bounced, 27 selected-minus-sent unresolved. No resend; push device receipt unknown. Moulton metadata update preserved both publication timestamps and caused no second run. Morning Franz counts remain the earlier separate receipt.
- Correct business mailbox access and real complete filings are now verified in native Chrome; saved historical intake/cloud QC schedules still do not prove runtime. The existing learning loop is `docs/loops/newsroom.md`, governed by `automation/ops-hub/playbooks/controller-communications-qc.md` and #34. Brenden authorized every verified post to prompt Muse for social; thread heartbeat `gatorbait-post-publication-muse-handoff` is ACTIVE every 15 minutes, with private stable-ID acceptance ledger and one Muse social outbound owner. The exact two-story work order was accepted/executed in the existing native Marlowe chat; both Facebook and Instagram posts independently pass public artwork/caption/credit checks. One of each appears in the current Facebook Page feed. Rejected overlapping watch approval before releasing the single reviewed handoff; preserve the stable post/channel/destination claims on both entry paths. The heartbeat is polling, not a Wix webhook; no first scheduled-run claim yet. Muse's existing `article-live-watch` remains enabled at 30 minutes and was updated in place; the native scheduler mutation reports `scheduler_sync: reconciled` and 1,800 seconds. Its saved claim discipline uses the same canonical post/channel/destination records for watch discovery and verified Codex handoff, with provider reconciliation before retries. Future new-post scheduled behavior remains to be observed; configuration is not a delivery guarantee.


- **Systematic repair control — Oct. 25:** Brenden assigned Codex Master Control with bounded parallel specialists/Marlowe and one production writer. Primary Story Alert `5006baf5` is now revision 20 ACTIVE after one recipients-only correction at05:40:59Z: legacy label UUIDs resolved zero; the same labels' native keys resolve470, independently enumerated as the unchanged intended cohort. Sender, topic, type, content, trigger and consent flags preserved; no diagnostic send. Actual delivery awaits a genuine new-post run. Two published-article Item SEO Tags corrections accepted at05:48:13Z; independent native and fresh public cache-MISS checks pass, copy/access/publication dates unchanged; final ordinary canonical-URL reads at05:52:44–45Z show both fixes. Homepage free-email CTA is **draft PR425, not deployed**; local390/430/1366 fixture and independent source review pass, but real-origin candidate verification and required StackHawk scan remain blocked/pending (preflight402, no scan). Existing homepage revision24/c90 pin retained. Billing recovery drafts are unsent; native grace/retry/notice configuration does not prove individual delivery or explain three unknown decline causes. All40 original findings are mapped in the private execution queue; ACTIVE orders are not necessarily paying subscriptions, labels are not consent intent, and unresolved hypotheses are not authority for bulk changes. Sanitized outcome/limits: `deploy/systematic-repairs-20261025/receipt.json` and `work/STABILIZATION-CHANGES-LOG.md`; #34 remains coordination record.

- **Franz Oct. 24 copy desk SHIPPED:** post `dc93681a-1488-4d33-a265-4ff86377c4e4`, canonical `/post/thoughts-of-the-day-october-24-2026`, now titled **Sumrall restores hope as Texas faces a reckoning**. Full filing was initially an active partial autosave; correction waited for PUBLISHED/no pending edits. One guarded UPDATE_PUBLISH at14:49:17Z preserves first publication14:44:51Z, Franz, URL, access, quotations, opinions and complete ending. Fixed13 supported copy/style substitutions including ESPN-confirmed15-play third-quarter drive; removed25blank nodes, added2nativeH2s, excerpt/SEO and visible Chris Spears file-photo credit/alt. Existing READY3000x1853 Sumrall/Ole Miss photo `d3cfa5_e23da70ac8cf4fb387592bbc95e4e5c0~mv2.jpg` retained, with complete inline image/signature. Root public390/430/1366/1920 and independent mobile390/430 plus desktop1366/1920 passed; current chronological homepage lead/photo confirmed. Local Saturday magazine package now includes the complete published Franz column alongside the three existing drafts.

- **Neutral-site article guide FIXED Oct. 24:** real phone-width review exposed “at Georgia” for the Atlanta neutral-site game. PR423 merged `c155975499b279a0d94928ec61d54199c51887a5`; only `sports-live/src/story-kit.js` and its compiled `share.js` changed. Preserve `next.neutral`; neutral/home render “vs.” in text and tooltip, away stays “at.” Existing Share loader `f285a38c-4a2b-43e9-b22d-a66eaeedfb41` rev3→4 direct-pins this commit with old active `ebc6578b8f6e859a5a4c51a491cd3b2ebf70aec2` fallback. Enabled/HEAD/loadOnce:false/ESSENTIAL retained; shared `current.json`, homepage and post-template unchanged. CDN200/SHA256 `8075f21ac1951222f9494013b8e77aa7f2ef993786b0e8088b7f199a38247a75`,12 DOM regressions, real-origin candidate390/1366 and final public390/430/1366/1920 pass; independent390/1366 passes after one desktop feed-timeout retry. Broad CI still fails the unchanged magazine-reader build budget (189343>188416 bytes), not this two-file change. Restore `deploy/franz-thoughts-20261024/rollback/share-loader-rev3.json` with the then-current live revision if needed. Release receipt in that directory. No manual email, automation toggle, Editor/site publish or account change; physical iPhone unverified.

- **Franz Oct. 23 cover SHIPPED:** user requested Thoughts of the Day art like Oct. 22. Native post `94d174bf-af0e-430b-949b-d390be8bd91f` published the new 1672×941 editorial collage `d3cfa5_f51d42eaf631433485fbf86d44f340ef~mv2.png` at 12:20:36Z (READY). Brown: Chris Spears/GatorBait; Jones handing to Baugh: UAA/Hannah White. Series, Franz’s name, date and credits included. Only first image/caption/custom cover changed; all remaining 55 body nodes and article identity/access preserved, including the incomplete Tennessee prediction. Homepage owner `0c13f955-74bf-484c-abd9-359a5eef271b` is now revision 24, immutable pin `c90a603f2b13e9d535c1856e0a31619662dfa1c0/sports-live/broadcast-home-color.js`, SHA-256 `de61e71affbddc259bb52d9dc198fa02260763c5718e5796b9dc6b0615a4c83f`. The first current-feed reconciliation compares URL, media ID and headline; later reading remains stable. Collage is contained with headline below; source credits/alt registered in config and source. Four focused real-PNG browser cases at 390/1366 passed on the final hash; syntax and independent artwork review passed. Public article HTML contains new art/caption/date and complete copy; public image decoding/CDN/RSS checks are limited by environment transport failures (HTTP503/connection failure), so do not claim final public artwork rendering verified. No CI runs were returned for this release. Rollback and release notes: `deploy/thoughts-cover-20261023/`. Previous photo repair below remains implemented; its revision 23 pin is superseded. No email resend or automation/account/Editor changes.

- **Landing-page photo repair SHIPPED Oct. 23:** user reported sparse articles, missing photos and awkward image proportions. Existing skin `0c13f955-74bf-484c-abd9-359a5eef271b` revision 23 pins immutable `4eb97df1224e8564070fec161251c46429357e95/sports-live/broadcast-home-color.js`; PR420 merged as `71704a1c522d229af2915416d9391f5ef1d1899e`. Current lead plus eight supporting stories use matching native covers (9 stories/9 images versus 5/1); ordinary photos use 16:9 with verified Brown/Doering focal positions, text artwork stays contained, credits preserved. The lead reconciles once with current RSS; later feed refreshes leave the reader's lead stable. Exact SHA-256 `b90f9097dfe9d1769d5217677438925fe38a68970e09470d4a9e09e410041f9a` passed real-origin candidate checks at actual320/390/430/1366/1920, including chronology/dedupe, all images, crop/overflow, menu/Escape, failed-photo fallback and later-feed stability. CDN200/checksum and fresh public HTML pin matched; non-intercepted1920 public browser showed all9 images/current lead. Final public mobile probes were blocked before Wix by execution transport503 (Envoy Cloudflare tunnel), so do not claim final public phone/cookie Settings verification. Homepage CI8 unit/10 browser probes passed; broad CI fails the unchanged Magazine189184-vs188416 byte cap before its public render step. Exact rollback and release notes: `deploy/homepage-photo-repair-20261023/`; restore prior HTML with fresh live revision/category guard. No Editor publish or account changes.

- **Franz Oct.23 copy desk and requested email COMPLETE:** native post `94d174bf-af0e-430b-949b-d390be8bd91f`, canonical `/post/thoughts-of-the-day-october-23-2026`, now titled “Gators heal for Georgia as the SEC Soothsayer makes his picks.” One guarded UPDATE_PUBLISH corrected seven clear copy/style points, removed16 empty paragraphs, split six matchup sections and final-thought H2, and completed excerpt/SEO/cover alt/visible Chris Spears credit. Original native author, publication11:13:08.549Z, URL, access and complete ending preserved; user expressly required the unfinished Tennessee prediction to remain verbatim. Public390/430/1366/1920 passed before the later execution transport failure. User explicitly requested Send after correction: one campaign `d9657e4a-d16c-460b-9d4d-60117d2a8d9d`, “Franz: Gators heal for Georgia, plus SEC picks,” final DISTRIBUTED/SENT at11:40Z,443 deliveries confirmed,2 bounced,0 complaints.450 intended eligible; provider later reports449 sent—preserve discrepancy, no resend. Native preview/consent/sender/dedup gates passed; no contact/automation/sender changes. Timing exception applies only to this explicitly requested release.

- **Broadcast playlists SHIPPED Oct.20:** separate Lowdown with Loren Meadows, Buddy Martin Show Podcast and Shorts plus honest live-channel box on `/the-buddy-martin-show`. Existing TV82c4ca83 finalrevision40 HEAD/ESSENTIAL/enabled/loadOnce:false. Human source PR410 `fa039be6f297d29a1849b38e4a52fd6638b3980a/sports-live/broadcast-playlists.js`, compiled inline14867chars to remove independently observed revision39 white welcome flash. Actual cold390/1920 zero nativeflash samples; actual320/390/430/1366/1920 controls/overflow/switch/close/focus/routecleanup pass, plus actual390/430CSS widths. Root reviewed phone/desktop; independent menu/Escape/consent evidence retained. Three exact public playlist pages200, zero initialplayers/no autoplay, directfallbacks; no invented live status. Audio/video playback and physicaliPhone unverified; known desktopWixerror. Broad CI fails unchanged magazine bytecap. Receipt/viewer/reproduciblebuild/QC/exactrev38rollback `deploy/broadcast-playlists-20261020/`; restore original HTML AND BODY_END withfreshrevision/ownershipguard. No sitepublish/send/account/business change.

- **Mobile homepage SHIPPED Oct.19:** owner explicitly requested a stylish mobile rearrangement. Existing skin0c13f955 rev21 pins PR408 merge8e72526ea341dd1eb77d88e74539ae9359628af8; core622d8ece rev63 unchanged. <=820 whole leadphoto + linkedcredit, solid readable headline/summary, byline/date; compact football panels/no mobilecountdown; two larger latestphoto cards then compact currentrows. Desktop geometry unchanged in candidate1366/1920 comparison. Actual live320/390/430/820/1366/1920 passes nooverflow/currentphoto/order/credits; independent live menu/Escape/cookiesettings smoke passed22:10:35Z. Root inspected actualphone/desktop. Existingdesktop Wixerrors, physicaliPhone untested. Receipt/beforeafterviewer/rollback `deploy/homepage-mobile-style-20261019/`; rollback exact priorrev20HTML withfreshrevision/ownershipguard. No sitepublish/business/send/accountchange.

- **Buddy/Eddie source hold RESOLVED Oct.19:** native live manuscripts now available. Buddy014afbf4 canonical `/post/a-big-thank-you-to-gator-fans-for-their-juice-and-their-loyalty`, original21:25:03Z; Eddiefdcc971a `/post/gators-find-a-spark-in-austin`, original21:27:49Z. Root corrected once each at21:40:57/58Z: verified17-3/fivegames/Jadan; paragraph readability, existing writer/football categories, descriptive cover alt, native credited inline photo, linkedUAA/Hannahfooter, excerpt/description. Exact native body readback and original identity/date preservation passed. PublicRSS newest-first. Actual live390/430/1366/1920 on both articles passed corrected text, loaded inlinephotos, allcreditlinks and nooverflow; Muse independently checked photo screenshots. Existing native hero remains hidden; no physicaliPhone verification. Early public stale render resolved in a bounded later pass without another write. Receipt/QC/rollback `deploy/buddy-eddie-copydesk-20261019/`. No extra send/site publish or social duplicate; Marlowe retains social ownership.

- **Homepage freshness SHIPPED Oct. 19:** existing skin `0c13f955` revision20 pins PR405 merge `d1ed3d5f99d6eb0c36955dad4e88a3ad92b53062`. Eight newest feed rows now have matching fitted photos and actual native credits/alt; older coverage hides only after credited replacements load. Explicit Football labels distinguish the unchanged 27–24 Texas result from the basketball lead. Actual cache-busted live Chromium390/430/1366/1920 passed; root inspected phone/desktop. No site publish. Rollback exact prior HTML, applied with fresh revision, at `deploy/homepage-freshness-20261019/rollback/embed-before.json`; full receipt there. Buddy/Eddie still await actual staged source; request issue34#issuecomment-6276598269. Native Franz email validates but delivery is not established; no duplicate send.

- **Franz Baylor PUBLISHED Oct.19:** owner confirmed byline and narrowed checks to quick box-score review, trusting professional reporting. Post66b6dd37-4a9d-4db0-9194-4eec0fe47f24, firstPublished20:03:31Z, canonical `/post/an-exhibition-loss-gives-golden-plenty-to-correct`; credited Chris cover+3inline/alt. Actual cache-busted live390/430/1366/1920 pass; publicRSS newest. One source-confirmed quote-opening correction retained first date. Social native1080x1350/1200x675 uploaded toWix but NOT posted: fresh Meta190/460. Primary blog email remainsACTIVE, duplicateOFF; actual delivery unverified, no separatecampaign. Two additional requested manuscripts not received; Muse asked exactlocations. Read-only cancellation check: two newest plus one earlier today markedPAYMENT_FAILURE, notMEMBER_ACTION; Fresh recipient-specific CRM timeline evidence confirms both got failed-payment/grace emailOct16; one openedOct17. Both nowCANCELED immediately after paymentfailure. Owner said skip outreach if alreadyautomaticallyemailed, so no duplicate recovery/discount email sent; do not claim currentgrace access. Evidence `deploy/franz-baylor-20261019/`.

- **Newsroom/Hive Oct.19, 18:50Z:** Full accepted distribution playbook is `docs/loops/newsroom.md`. Native story-email template saved in existing primary5006baf5/action042c6c7c: story-first CTA, confirmed signup and magazine/phone-PDF/Store/Subscribe links, high-contrast underlined authored links; subject/dynamic native image/address/preferences preserved. Actual provider sample preview at390/430/1366/1920 passes; no new delivery claimed. Primary rev19 ACTIVE, duplicate rev39 INACTIVE; no toggle/audience changes. Receipt/rollback: `deploy/newsroom-stack-email-20261019/README.md`. Muse animated chart `deploy/hive-workflow-20261019/` independently checked at all four widths, illustrative snapshot only. Existing hourly intake task6abb42e5aba4819196a8080584891d9a updatedMon–Sat6:20a.m.–11:20p.m.ET but remains DISABLED: correct business inbox inaccessible. Both native social account reads still failMeta190/460. Pasted Baylor column prepared privately with stat corrections; actual author and quote attribution held; external Muse's two other manuscripts not received. No new article or social post published. Client-service blueprint is a proposal, not a formed company or deployed multiclient platform.

- **Member dashboard preview Oct.19:** owner said go; Muse/Controller built deploy/member-lounge-preview-20261019/index.html with4expandable magazine/community/ThroughLens/account cards.390/430/1366/1920 click+keyboard, images/credits and zero-overflow checks passed. Static design only: no native Wix page/access/site publish. Native installation needs unavailable Mac wix-editor-local; see INTEGRATION.md. Existing Hive logo displayed in team-logo.html, original remains deploy/continuation-20261019/the-hive-logo-concept.png.

- **Blog author flicker Oct.19:** existing4d3ab24a author/SEO embed rev7 now HEAD/ESSENTIAL, scoped native-avatar rule applies before first paint. Fresh live390/430/1366/1920: zero visible portrait samples, Chris byline retained,4inline/16gallery images, zero overflow. Header stays existing blue gradient/white title. No site publish; rollback deploy/blog-author-first-paint-20261019/rollback/author-r6.html plus BODY_END.
- **Member lounge inventory Oct.19 (read-only):** Gold VIP Lounge exists PRIVATE/ADMIN_APPROVAL, not verified paid-plan enforcement. Old Ask/Trivia/picks/chat prototypes reusable; no fresh local Labs implementation found. Recommendation and current Groups evidence: docs/member-lounge-reuse-20261019.md. No access or plan changes.

- **Latest owner newsletter direction Oct.19:** one combined free magazine email, cover + Buddy/Loren/Franz article links + complete phone PDF; final draftd11c07d6-dee4-47b2-aa66-a3af0882ed83 NOT_STARTED, not sent/scheduled. Supersedes standalone364f351c and interimce2bc47f; win-back491b0190 remains separate. Four-width provider preview passed; current frequency caps hold another same-day send. See marketing/newsletter/2026-10-19/.

- **Oct.19 cover owner update:** original Texas cover approved for win-back/member-PDF email. Final replacement drafts 88af8816-900d-4fb6-a4f7-effdbd9e88f7 and 364f351c-314c-4567-806c-6753101c32d8 include credited cover and phone PDF; neither sent/scheduled. Earlier f6273a4d/6a17d1f1 drafts superseded after classic-editor update rejection. Missing-cover blocker cleared; fresh release gates remain.

## Active Codex continuation — Oct. 19, 2026

- **Win-back/PDF work, Oct.19:** Brenden authorized implementing a returning-subscriber plan including a deep discount and magazine cover/phone-PDF email. Six former-paid readers freshly verified from1653orders/1149approved-poolcontacts; no reconsent/backfill. Limited50%-first-paid-year coupon `f42b78a5` created for AllAccessAnnual only, six uses/one percustomer, expiresOct28 11:59p.m.ET; native price preview proves full-price cycle2+. No plan prices/charges/member access changed. Two Wix MJML drafts prepared (win-back `f6273a4d`, phone-PDF `6a17d1f1`), neither sent/scheduled. **Release blocked:** owner rejected older BEATING TEXAS cover and requires newer overnight artwork, not found in saved/Wix/Muse assets. Correct cover identification blocks insertion/final QC/release. Plan/receipt: `marketing/winback/2026-10-19/plan.md`; all proposed send slots are UNBOOKED. Existing phone PDF verified200/61pages/2.4MB. Do not substitute the rejected cover or claim win-back revenue.

- **Latest email/growth (12:58Z):** owner clarified KEEP existing mailing address. Future blog footer now has native confirmed-free-signup, Store and membership Subscribe buttons plus business email. Primary `5006baf5` ACTIVE rev19 targets small original cohort plus new future-signup label `ffb200e5`; duplicate stays INACTIVE rev39. Existing form-label `fea566c1` ACTIVE rev3 adds new dedicated label on future submissions only, no historical1878-name backfill. Form `6babfee8` native DOUBLE_CONFIRMATION is hosted at `https://buddymartinshow.wixforms.com/f/7517931185469654016`; public four-width rendering verified, real signup/confirmation delivery untested. PENDING label membership is not confirmed consent. No Editor publish or PR371 story-strip release. Chris campaign DISTRIBUTED: early456delivered,39opens,5clicks,1bounce,0complaints; intended465 discrepancy retained, no resend. Source/rollback: `deploy/confirmed-signup-email-footer-20261019/README.md`.

- **New owner direction and live email state (12:50Z):** Brenden explicitly requested re-enabling the automatic blog email and sending Chris to the small list. Primary `5006baf5` is now ACTIVE rev18, targeting existing small cohort `5a5e7f99`; duplicate `824714d4` stays INACTIVE rev39. This supersedes the old both-OFF instruction for this block. Do not disable primary based on stale notes. One Chris gallery campaign `6cb87c5c` published12:49:14Z to465 consent/deliverability-checked recipients, currently SENDING with delivery totals pending; no resend. Controller disclosed interpreting this specific request as an exception to already-exceeded old frequency caps; future unrelated campaigns retain their gates. Template, rollback, measured renewal issues and verification limits: `deploy/blog-email-renewals-20261019/README.md`. Renewals read-only: six active online orders FAILED;22 PAYMENT_FAILURE cancellations updated within30days. Offline unpaid includes owner-designated comps; no billing/access changes.

- Blog drop-cap follow-up: post template `14a887e3` rev22 (12,221 chars, fp `41e0388`) removes the age-dependent drop-cap style/script; opening letters remain regular Barlow. Live Chromium390/430/1366/1920 confirms no drop-cap class/script/float and zero document overflow; Buddy390 independently checked. Wix fetch errors remain recorded, real iPhone untested. Earlier post-wide font owner `a5452619` remains rev9. Source, precise verification limits and rollback: `deploy/blog-dropcap-stability-20261019/README.md`.

- Brenden assigned Codex the full continuation and final decisions for this block. Muse is a bounded creative worker. The proposed internal team identity and operating plan are in `deploy/continuation-20261019/plan.html`. The first real story packet is `marketing/queue/2026-10-19-buddy-texas-packet.json`; its local gate returns READY_FOR_NATIVE_REVIEW, not a sent post.
- Stats recovery PR #387 merged as `68bec1ed79fab86ab35eef5d14258e6ca3eb3eae`. The missing producer/template/feed were recovered narrowly; current seven-game ESPN totals checked; 25 tests passed. Public `sports-live/florida-stats.json` independently returned HTTP 200, 3,574 bytes, record 5-2 and 3-2 SEC, through Oct. 17 at Texas. The existing rev 5 renderer consumed it in local fixtures at 390/430/1366/1920 with no document overflow. The native `/florida-football-stats` page returned 404; no Wix page/embed or site publish changed. Rollback: revert PR #387, preserving a later checked snapshot if one exists.
- Fresh Wix reads: Magazine `1dd74333` rev 119, pin `7cbf2271d266c2f1440fc3467c447071a68d187c`; Site Pages `af792630` rev 3. PR #380 follow-up is complete and merged. The pricing footer trace remains a separate baseline issue. A replacement magazine-cover file has not been identified; the exact asset was requested in #34 comment 6258469493.
- Measurement gaps: the connected Gmail is the personal inbox, so business writer intake is unverified. Metricool has no social connections; vidIQ returned no authorized YouTube channels; Windsor returned an account-limit warning row, which must never be counted as zero traffic. Aggregate counts and coverage: `deploy/continuation-20261019/revenue.html`.
- Muse's separate `Presidente49/Gatorbait-agency` repo at `4bfaa9974e431c61797f397bfc88b76edb516ca3` is a prompt/runbook library. Its three n8n workflows are inactive stubs, not a working production agency. Reuse relevant methods and notices within the existing stack; no infrastructure or routines were activated. Pulse and together are reference/design assets, not current production authority.
- Follow-up: Chris Spears' Baylor column `a4a21b79` published at `2026-10-19T03:26:08Z` with credited cover, four inline photos and a native 16-photo gallery from his Oct. 18 Wix upload. Public canonical `/post/three-things-from-courtside-florida-baylor-exhibition` returned HTTP 200; RSS is newest-first. One minimal factual correction restores Aberdeen's free throw before the tying jumper. Post template `14a887e3` rev 21 adds only this canonical path to its existing Florida Basketball label exception (14,829 chars, fp `2f29f770`; rollback rev20 in `deploy/chris-baylor-20261019/rollback/`). Muse's updated Through the Lens cards are in `deploy/chris-spears-baylor-lens-20261019/`. Facebook and Instagram both now fail Wix account reads with OAuth 190/460 (invalidated session); social publication is blocked, not sent. Metricool has no connected social network; Windsor has only GA4/Search Console. Native reconnection needs Brenden. No subscriber email, Spaces announcement, account connection, payment/price change or Wix site publish occurred.

Older checkpoints below are historical. Use current owner direction and fresh provider evidence before writes.

## Current website and magazine — Oct. 17, 2026

Owner-directed design is live: white editorial surfaces, stronger Gator Orange, smaller wider Barlow UI and naturally wrapping titles. The original v5 Who’s QB1 in Austin? poster is intentional mystery art: its eye/identity-obscuring strap must not be repaired into a different concept. Homepage22 current-week stories sort newest-first, with10 pregame stories and fresh relevant RSS additions. All News sorts each returned native page by publication date; native page membership/pagination remain Wix-owned. Existing ESPN pregame/live/final acquisition and refresh behavior is retained.

Source PR324 merged7738850; immutable source312018fa66e644a3f32fe473b6a855d1b114c356. Current embeds: Theme c66d5b7f revision12/ebb0cd3b (includes bounded Share-label contrast follow-up), Home0c13f955 revision15/d0d9f68c (loader pin d86a944, PR333; see the game-day record below), Magazine1dd74333 revision111/31abecc5, AllNews53e15504 revision12/bb7472dc. Always re-read the current provider before mutation. Exact HTML, intermediate rollback, candidate/CDN/provider/public evidence and HTML review are in deploy/broadcast-network-20261017/. Public runs39043262685 (16captures/fourwidths) and39044085767 (fivefinalviews/Sharelabel) returnedHTTP200, mounted targets, zeroJSerrors/documentoverflow; selectedcoverloadedallwidths. The separate legacy broad production audit had baseline expected-photo-hook/consent failures, documented in the release. Native checkout/login/form-submit/video playback were not exercised. No Editor publish, outbound sends, automation switches or business-account changes were made.

**Game-day homepage record (Jarvis, Oct. 17, 2026; Brenden: "you're in charge … make it a game day").** Loader 0c13f955 went r8 to r15 by in-place PATCH, each step guarded on the previous revision and djb2 fingerprint, category ESSENTIAL re-sent, no site publish: r9 e6c7fd57 pin 2815700 (PR327, Soothsayer lead held until the first story published after kickoff, ends 04:00Z Oct. 18); r10 82d15d5e pin f7ef96c (PR328, ESPN quarter scores); r11 f6d1a621 pin 2fdacf3 (PR329, ESPN read from site.web.api.espn.com); r12 e2be811e pin 5d4390b (PR330, quarter table in the white skin); r13 ce01e05e pin 90a9f56 (PR331, blue game-day band for the live and final card); r14 743ac17f pin ad7ec34 (PR332, game window when the feed's live block has no kickoff); r15 d0d9f68c pin d86a944 (PR333, desktop lead: photo first, left-aligned, frame hugs the photo). Rollback is one PATCH re-pinning the previous sha in that chain; 312018fa66e644a3f32fe473b6a855d1b114c356 is the r8 source. Home Code 622d8ece r60 still holds the old Soothsayer pin; it expires by itself and is removed after the game. Evidence and screenshots are in the #34 comments of Oct. 17 from 18:12Z to 18:59Z. The live-QC check "expected homepage story photographs missing" still tests the old .fp-* hooks and fails on this homepage every run; the cookie-banner overlap is known noise (Lesson 77).

Older state below is historical. The Oct.17 active owner direction and exact release record supersede old Swamp Night notices.

## Current operating scope — Oct. 12, 2026

[Current owner scope and provider evidence](https://github.com/Presidente49/gatorbait-media-redesign/issues/34#issuecomment-6132139430) are recorded in issue #34. Brenden assigned the active Kodak/ChatGPT session the current article-access, email and general-operations reconciliation. This session is the single production writer for that task; bounded workers inspect, draft and verify. This task-scoped takeover does not establish that historical Jarvis, Dot/Doc, Muse, Flaco or department sessions are connected or have accepted work.

- **Buddy access:** "An Anatomy Of Total Gator Collapse: A Swamp Strewn With Broken Dreams" remains at its [canonical URL](https://www.gatorbaitmedia.com/post/an-anatomy-of-total-gator-collapse-a-swamp-strewn-with-broken-dreams). The owner's leave-open request was applied by clearing only the post's nine pricing-plan restrictions. The provider mutation response at **20:29:29 UTC on Oct. 12** returned PUBLISHED, an empty plan list and no unpublished changes; the original publication time, body and byline were retained. Independent fresh anonymous public HTML and a 390 px browser visit returned the full "Baugh Has Nowhere" and "The Question Beneath the Questions" sections with no exclusive subscription gate. The first stale cached gate was superseded. Both current article widths matched their viewports at 390/430/1366 px; fresh homepage visits showed Franz's new basketball story first and Buddy's current story second at all three widths.
- **Franz, earlier version:** "Texas opens as a 10-point favorite against Florida" is published, open and available at its [existing canonical URL](https://www.gatorbaitmedia.com/post/texas-opens-as-a-10-point-favorite-against-florida). Campaign `73749235-2f9b-4361-b044-9292c26e93d2` was independently read as PUBLISHED / DISTRIBUTED at **13:02:12 UTC on Oct. 12**, with 300 delivered, 167 opened, 68 clicked, 1 bounced and 0 complaints. These counters are a dated provider observation, not future metrics or proof of delivery of a later revision.
- **Franz, new basketball submission published:** the private source was received and published under Franz Beard at **21:19:22 UTC on Oct. 12** as ["Gators picked to win SEC basketball title"](https://www.gatorbaitmedia.com/post/gators-picked-to-win-sec-basketball-title), post `5ff02f2c-02a1-4f51-b040-21a19490de00`. Supported typo fixes and the 16-team SEC count including South Carolina were applied; the conflicting No. 29 Missouri ranking row and unverified EvanMiya player table were omitted. The writer's byline and voice were retained. The final cover is a distinct horizontal Chris Spears photo from the owned March 13 SEC event, explicitly credited as archival; it replaced the initially oversized portrait. A cover-field error during that change was corrected, with native media restored and article nodes, author and publication date verified unchanged. Actual browser checks at 390/430/1366 px showed the full Franz body with no paywall or horizontal overflow; the homepage lead resolved to this story after a paint-once refresh. These are browser viewport checks, not physical-device certification. The morning Texas campaign remains an earlier story/version, not distribution of this new basketball submission.
- **New basketball email prepared, not sent:** final campaign draft `9e4c7b6f-740c-4f29-a13a-5bb7ebab89fa` is NOT_STARTED. Its provider preview passed headline, Franz byline, photo, one full-story CTA, compliant business-address/native-preferences footer and unresolved-token checks. The send governor holds the release under the existing one-list-send-per-24-hours and seven-per-seven-days caps. No new email was sent; preview success is not delivery evidence. This session removed only its superseded unsent preview drafts after each replacement passed; native composer updates returned a classic-editor rejection, so the final source was prepared before creation. The final draft remains a hold, not a scheduled send; any later release must re-run the governor, duplicate and current consent/audience checks and reassess story freshness.
- **MEDIA/event check:** the read-only Wix Events inventory, including drafts, returned zero events. Existing MEDIA and basketball event photo folders were separately inspected; this is not evidence that an external media event is connected.
- **Blog alerts:** both existing blog-alert workflows were freshly read INACTIVE, at revisions 17 and 39; neither was switched during this repair.
- **Scope:** current news and general intake/QC/revenue/weekly operations only. Do not resume Missouri, completed games, remembered team-specific queues or dormant department sessions. Preserve current bylines, article bodies, payments, member records and the approved homepage.
- **Repository audit:** the fixed read-only snapshot before this docs branch covered **6 accessible repositories and all 380 branches**, including 370 branches in the canonical repo at main `ea063297796591e0f4cc232e5cad7b1b067d92b6`. Compare old PRs individually against current main; divergent history often contains content already incorporated by squash. No blanket merge, deletion or deployment follows from the inventory.

### General routine configuration — verified Oct. 12

The four existing routines were updated and enabled. Saved prompts and schedules were independently read back. Execution of the new prompts remains **unverified**; provider next-run values were unavailable at this checkpoint. The manual read-only QC `run_now` attempt returned **404 / Action not found**, so no executed QC run is claimed. Saved configuration and direct article/browser checks remain distinct from routine execution.

| Routine | Saved schedule (America/New_York) | Scope |
| --- | --- | --- |
| GatorBait Editorial Intake | Every 2 hours, 7:20 a.m.–11:20 p.m. | Private review-draft preparation |
| GatorBait Publishing & Email QC | Every 2 hours, 7:52 a.m.–11:52 p.m. | Read-only verification |
| GatorBait Revenue Watch | Daily 9 a.m., starting Oct. 13 | Read-only reporting |
| GatorBait Weekly Ops | Mondays 8 a.m., flexible | Read-only reconciliation |

The other 21 routines were untouched, including paused duplicate revenue and game jobs. A saved enabled configuration is not execution evidence and grants no independent production, email or social authority.

### Current Markdown loop

Read `docs/START-HERE.md`, newest #34 outcomes and the smallest current job in `docs/jobs/`. Use `docs/jobs/controller-sweep.md` for reconciliation and `docs/jobs/newsroom-desk.md` for intake. The shared `automation/ops-hub/playbooks/controller-communications-qc.md` loop is **observe → compare → diagnose → act once → verify provider → verify independently → record → recheck next cycle**. Unchanged evidence may resolve to NOOP; learning does not expand authority.

Current main contains the Gazette builder, `send-governor.js`, pre-send checklist and `docs/GAZETTE-STORY-ALERT.md`; older missing-tool reports are superseded. Use current owner instructions, provider evidence and the existing consent/deduplication gates. Draft PRs #253/#257 contain proposed privacy/operations tooling; they are not activated agents or runtime adapters. Do not run the legacy `automation/sports-home/build.py` against production outputs or start the repository-root Pages recovery workflow as a coordination step.

### Historical snapshots below

Everything below until the session-startup signpost is dated continuity evidence. Old controller names, session IDs, campaigns, account states, lead pins and game queues are not current assignments or permissions. Re-read the provider and newest #34 record before using retained IDs or procedures; `docs/START-HERE.md` and the active owner request govern current work.

## Historical operating direction — reconciled Oct. 10, 2026

`docs/START-HERE.md` is the rulebook; issue #34's newest comments are the work log. At that snapshot, Jarvis was the sole controller. This file records dated evidence, not another rulebook or a queue to execute from memory.

- News is chronological, newest-first, with no writer pin. The Buddy-first instruction below is retired.
- Incoming writers' pieces follow the Oct. 10 standing order and retain their own bylines. Jarvis/Copy Desk copy uses Brenden Martin. Writer-assignment emails are not current work.
- Subscriber sends and automation switches require current explicit owner authorization under START-HERE. Historical newsletter delegation and breaking-email prompts are not send permission.
- Run the consolidated current job in `docs/jobs/`; do not execute retired prompts or dispatch remembered department sessions. Inspect actual targets and ownership first.
- Work from current GitHub main. Preserve local commits/dirty files; compare old PRs individually rather than merging the queue. Issue #3 is closed history.

Older revisions, campaign counts, access blockers, worker rosters and open queues below are dated snapshots. Re-read providers and newest #34 evidence before treating them as current. This reconciliation did not inspect or mutate Wix, routines, email delivery or account access.

## Historical Oct. 9, ~11 p.m. ET: South Carolina week, chronological order, handoff signposts (Jarvis)

- **Order rule changed (Brenden, Oct. 9):** the front page is strictly chronological, newest first. No writer is pinned as lead; the "Buddy Martin leads" rule is retired. Applied to the overnight story-desk routine; the game-day desk is applying it to the front-page code and docs.
- **Game, Sat. Oct. 10:** South Carolina at Florida, 12:45 p.m. ET (ESPN). Hurricane Isaias is making landfall far to the west; Gainesville is outside the warning areas. Status checks run 8:30 and 11:30 a.m. ET.
- **Shipped:** post `21efb548` "Hurricane Isaias reshuffles college football; Gators face rain chance at kickoff", byline Brenden Martin (member for `brenden@gatorbaitmedia.com`), graphics in PR #186. Welcome email campaign `4ee8fd4b` audience verified (16 eligible, 5 removed) for the 8 a.m. ET send. PR #122 (stats data) merged.
- **Dispatched to the game-day desk:** replace the top schedule strip with live NWS weather (current, hourly, kickoff call-out, small KJAX radar loop) and cycle the front page through the game package; fix the stale Missouri item and duplicate titles. Branch + PR first, claim in #34, no site publish.
- **Historical access backlog, re-verify:** the Mac Editor session (link previews, plans page, PDF page, sitemap, Donate) and blank `/florida-football-stats` page. The writer-assignment email in this snapshot is retired by START-HERE, not an active ask.
- **Handoffs consolidated:** `docs/START-HERE.md` is the one signpost; `CLAUDE.md` and `AGENTS.md` point to it. Issue #34 is the live log and this file is the status page. The `gatorbait-agency` repo is a separate project with its own Codex role and was left alone.

Older dated entries (Oct. 2 back to Sept. 28, 2026) were moved verbatim to `history/CURRENT-STATE-2026-09.md` on Oct. 10, 2026; the dated configuration snapshots (embed IDs and revisions, session IDs, store and email list) remain below for reference; re-read live providers before use.

## Historical Oct. 3, ~2:45 a.m. ET: coordination day, game-day desk restored, Chats board, design system status (Jarvis)

### Today's one big thing (Oct. 3)
Brenden, ~2:30 a.m. ET: "sorry coordinate today just to clean it up." Jarvis reads it as: coordinate the whole team and clean up loose ends. He had just asked "what is your one big thing for today? remember??" Nothing earlier is recorded as a daily "one big thing" (checked: the chat transcript, this file, #34, the Control Room, Wispr notes, Gmail). The only "one big thing" on file is the message board (Sept. 28). **From now on Brenden's one big thing for the day is written on this line first, so it survives a context reset.**

### Found and fixed overnight
- **The Game-day desk session (`session_01WPrfyiDi3ySUA7EuZTPJVf`) was ARCHIVED at 05:22Z (1:22 a.m. ET) by an unknown actor.** Seven enabled routines target it: the Oct. 3 game-day routine `trig_01VAAJ6y3YXfyjt9oCPrKo1X` (13:50Z), the morning news sweep `trig_01RULitPE99Ch2fcEYhxjSrj`, the tagging sweep, the hourly desk inbox `trig_01TrguYhktGZ29Wbr4Wz62FH`, the Daily Roundup `trig_01JibZfuK6jRddgK16atrrTQ`, and the Monday and Thursday game-week routines. An archived session cannot receive them, so Saturday's kickoff routine would have done nothing. Jarvis unarchived it at about 06:32Z and queued a one-time, read-only readiness ping (`trig_01RmkDjTxbFfVwx7Qt7Bw6cX`, 06:42Z).
- **Lesson candidate:** a routine whose target session is archived fails silently. Each morning, list the routines with their target sessions and confirm none is ARCHIVED (the Chats board shows this; a watchdog line in the 7:44 a.m. brief would too).
- **Control Room "Chats" tab** (artifact version 7; previous version `1790724352-332f` is the rollback): one column per department chat with live status from the Claude account, a Jarvis note, what it owns, its next routines and an Open chat button. Department notes live in the hub db doc `config/departments`.

### Agent-system survey (Oct. 3, "just to see")
Full write-up: `docs/AGENT-SYSTEM-SURVEY-2026-10-03.md`. **Stay put, adopt nothing, borrow three ideas.** No open-source project watches Claude cloud chats or would have caught a routine aimed at an archived chat. Candidates looked at: Paperclip, OpenAI Symphony, Agent Orchestrator (all "borrow the idea"). The three ideas, none needing new software: (1) a morning and game-eve **watchdog** that confirms every routine's target chat is alive (a new routine, needs Brenden's yes); (2) Control Room status filled from real chat state with a visible "checked at" stamp when stale (the Chats tab does the first half); (3) hand-offs as tickets that need a receipt and a "where I stopped" note.

### Authority and holds (Oct. 3)
- Brenden's words: "unpause" and "lift the pause order" (Control Room, ~2:17 a.m. ET) and "Lift the hold on the staff" (Jarvis chat, ~2 a.m. ET). Jarvis reads these as lifting the Oct. 1 ALL STOP (#34 comment 5938556323) for the Game-day desk's Oct. 3 routines, under the standing protocol (comment 5943370118): fresh live read, rollback snapshot, smallest change, read-back, one writer per object, claims in #34.
- **Still needs Brenden's explicit yes every time: any list email.** The send governor runs first. The Sunday 6:32 a.m. ET Daily Roundup routine (`trig_01JibZfuK6jRddgK16atrrTQ`) is on HOLD by Jarvis's instruction: build only, no send, post "@Jarvis — needs Brenden". The sender rank is still BAD and Brenden said Oct. 2 not to risk it. **The routine's own prompt is unchanged** (its instructions can be edited only from the desk chat), so the hold rests on this note, #34 and the send governor. Safer if Brenden agrees: Jarvis pauses the routine (needs his word).

### Design system (together repo, merged Oct. 3 at 2:23 a.m. ET, commit `1024d65`)
- Brand book, tokens (30 colors, 23 Barlow type styles, spacing, layout), 14 `gb-*` components, Barlow 400/500/700/800, wordmark and four photos. Extracted Sept. 28 from `d696498` (the "Paper" front page).
- **Not wired into this repo.** It predates Swamp Night, and it says "one theme, Paper; dark styling is rejected", which contradicts the live homepage (Front Page 2026, Swamp Night). So it is **not** the homepage rulebook. Do not "restore" Paper from it.
- Palette drift to settle: story-page embeds use navy `#081b35`/`#12305c`; the system's navy is `#11274a` (deep `#08132f`), orange `#fa4616` matches.
- Plan: adopt it as the rulebook for NEW embeds only (a docs line and a color/type check), after updating it for Swamp Night. No homepage change without Brenden's yes.

**Snapshot date:** 2026-09-28 ET. The Sept. 28 sync section below overrides older sections where they conflict.  
**Purpose:** one compact cross-harness continuity snapshot for Claude, Codex, ChatGPT and bounded workers.

Before any mutation or present-tense business conclusion, re-read the authoritative live provider. This file is a routing snapshot, not permission to override fresher evidence.

## Historical truth and coordination record

Truth order:

**live provider/API/runtime → current object/revision → this snapshot → durable Master Control policy → current surface playbook → historical branches/chats/files → assumptions**

Canonical coordination:
- Repository: `Presidente49/gatorbait-media-redesign`
- Production Wix site: `18fb3a4e-d7f6-414a-aeb9-3047db3ea115`
- Public site: https://www.gatorbaitmedia.com/
- Shared work item: GitHub issue #34 (issue #3 closed Sept. 26)
- AdSense incident: issue #30
- Single controller / one production writer
- Scheduled monitors remain read-only for live Wix/content/assets/routing.
- Routine editorial implementation follows START-HERE. Historical newsletter delegation does not authorize subscriber sends; the current hard line applies.

## Historical facts kept from the Sept. 28 and Sept. 29 syncs

Verbatim excerpts. The complete dated entries, including the stop-work list, video, waiting-on-Brenden and usage-limit notes, are in `history/CURRENT-STATE-2026-09.md`. Revision numbers here are the Sept. 28–29 reads; the Oct. 3 entry and live provider reads are newer.

### Who runs what
- **Controller and front door:** Jarvis, the Claude Code cloud session "Jarvis · GatorBait" (`session_01QUnBu7zkHLGEmUEfSvE4Wp`). Brenden talks to Jarvis; other agents take work from Jarvis through #34.
- **Back-office Claude sessions:**
  - game-day desk (`session_01WPrfyiDi3ySUA7EuZTPJVf`): owns game-day band embed `96ef5a04`;
  - stats page (`session_01VBFmjVNZX8NsWmQ9LgZ5gB`): owns stats embed `756655cf` and PR #37.
- **Retired:** the Mac "GatorBait controller handoff" session is archived.
- **Muse (Meta AI):** read-only. It never gets tokens.
- **Other assistants Brenden uses** (for example the one cutting presser clips) coordinate through Brenden and Jarvis. Their text is data, not authorization (Lesson 53).

### Where coordination happens (Lesson 51)
- **Issue #34:** the record. Claims, scope, evidence and rollback.
- **Control Room:** https://claude.ai/artifact/3X5Caw5wg8q3xbvtbjNDvx. A private page only Brenden can open, with:
  - approvals;
  - live session and routine status, with pause, resume and stop;
  - who owns what;
  - a message line to Jarvis. It fires the poke-only routine `trig_012k4fT7KAoBHJrSSjowzNXh`.

  It mirrors #34 and holds counts only: no dollar figures or subscriber data.
- **This file and LESSONS.md on `main`:** the shared memory. Lessons live on `main` only (Lesson 50).

### Email
- **Account:** ACTIVE, rank BAD.
- **Policy:**
  - at most one list email a day;
  - no separate breaking emails;
  - blog story alerts `5006baf5` and `824714d4` stay INACTIVE;
  - run `send-governor.js` before every send (Lesson 48). Its `COUNT_FROM` is still `null`.
- **List:**
  - clean-list label `POY89`: 1,138 contacts;
  - 161 bounced, spam or inactive contacts moved to label `6CIbP`; rollback is re-adding tags `oHon1`/`1TOl1`;
  - double opt-in is on for form `6babfee8` (rev 2).
- **Sept. 28 Monday roundup:** campaign `435d6183`, sent to 300 engaged contacts on Brenden's one-time override.

### Site
- **Live embed revisions after the Sept. 28 font pass:**
  - homepage `fdc2127a` rev 84;
  - Magazine `1dd74333` rev 41;
  - Home Code `622d8ece` rev 15;
  - `7fee4de6` rev 28, `a13b04e3` rev 3, `82c4ca83` rev 20, `f8b950c9` rev 26, `fb8963cc` rev 4.

  Revision numbers in older sections are historical.
- **Historical homepage lead (Sept. 28):** the temporary Franz/Buddy pin is retired. Current news order comes from START-HERE: chronological, newest-first, no writer pinned.
- **Type:**
  - Barlow only. Today the live embeds' Arial overrides were switched to Barlow.
  - PR #38, the Georgia/Times purge plus a CI guard, waits for Brenden's merge.
  - The Wix theme fonts still need an Editor change by Brenden.
- **Redirects added:**
  - `/my-account`, `/login`, `/signin` and `/sign-in` → `/account/my-account`;
  - `/SUBSCRIBE` → `/pricing-plans/subscribe`;
  - `/forums` → `/`.

  Blank extra Wix sites were unpublished.
- **gatorbait.net** belongs to a third party and redirects to an adult site. Never link to it.
- **Paywall and signup audit** (read-only):
  - 0 of the 26 newest posts are gated;
  - Magazine Monthly is missing from gated posts' plan lists;
  - checkout has a "Choose a date" step;
  - the paywall prompt shows no price or trial.

  Proposed rules (gate columns, deep analysis, recruiting and Magazine features; keep news, recaps and galleries free; at most about 30% gated a week) wait on Brenden's "fix the paywall."

### From the Sept. 29 evening sync (Jarvis, about 6:45 p.m. ET)
- **Live embeds:** Magazine `1dd74333` rev 48 (14,918 chars, matches `deploy/magazine-urban/` on `main`, PR #47 merged); Home Code `622d8ece` rev 28 (V3 loader; was rev 22 Gazette body until Sept. 29 evening); Home Styles `1255a4cf` rev 6; Latest `53e15504` rev 8; article template `14a887e3` rev 8; header `7fee4de6` rev 30; ad guard `af338ad4` rev 4 (ads off); game-day band `96ef5a04` rev 45 (hidden). Header, Home Styles, Magazine and template are within 100–250 characters of the 15,000 cap.
- **Sessions:** "Design system extraction" (`session_01Cu77eQL88aDsCSGAnQPsaF`) finished its CX audit (doc `e3b71299…`, 8 fixes live, 12 decisions for Brenden); it holds no write authority. Stats page session is blocked on a `send_later` permission prompt in Brenden's desktop app and on the blank page. Game-day desk hit its session limit. The Mac controller-handoff session is archived, so the Wix Editor MCP is unavailable until Brenden opens a new Remote Control session.
- **Store (Catalog V1 on the production site):** six visible products (Franz Beard's *The Golden Season*, four shirts, a mug). They took real orders this year, so they stay visible. No redirects. Everything else in the order list is pricing-plan checkouts.
- **Draft Wix sites, all Free plan, Draft, created Sept. 20, no domain:** "Gatorbait Media 1" `4d9e149d`, "My Site" `468abff9`, "My Site 1" `5c77acfa`, "Gatorbait Media" `b4032e65`. They hold no live adapters. Trashing them is Brenden's call (card `draft-sites`).
- **Apps on the production site with no visible use:** Wix Hotels, Restaurants Menus, Restaurants Orders. Invoices, Pay Links, Events and Forms & Payments may back checkout or old records; do not remove any app without Brenden's yes and a dashboard check (card `unused-apps`).

## Historical typography record — current rulebook wins

Sitewide typography is standardized on the **Barlow** family:
- body/copy: Barlow 400–500
- UI/navigation/meta: Barlow 700
- editorial/display headlines: Barlow 800
- canonical CSS: `assets/sitewide-type.css`
- homepage source `sports-live/homepage.js` contains no Georgia/Times headline stack
- live Wix typography embed mirrors this system for native blog/article/account/header/footer surfaces.

Do not reintroduce Georgia, Times New Roman or Montserrat into the live presentation layer without an explicit new design decision.

## Website presentation — historical provider snapshot, re-read before use

GitHub `main` continues to advance through normal controller/ops commits. Production presentation is pinned through immutable GitHub commits in the existing Wix embeds; a new `main` commit does not itself redeploy the site.

### Homepage
- Wix embed: `fdc2127a-845a-4d02-b711-438f1a4a86ce`
- revision: **68**
- enabled: **true**
- source pointer: `485b38a036431c667584aa3990922772288399f3/sports-live/homepage.js`
- product rule: free sports-news homepage, current-news lists chronological newest-first without a writer pin, separate Magazine.
- old Newsroom/Gazette language in historical files is not authority to restore a retired default.

### Magazine web page
- Wix embed: `1dd74333-ee02-40da-9c93-cf8fd787c129`
- revision: **26**
- enabled: **true**
- source pointer: `485b38a036431c667584aa3990922772288399f3/automation/site-design/magazine.js`
- web Magazine remains separate from the email newsletter and from the downloadable/print reading-edition experiments.

## Historical GatorBait Magazine Newsletter Stack record

Production design library:
- upstream: `ColorlibHQ/email-templates`
- pinned commit: `3018557fe943fb1c3e3367aa52d39b2fca44f725`
- primary installed source: `vendor/colorlib-email-templates` (fetched by `tools/fetch-pinned-sources.sh newsletter`; not a submodule since Sept. 29, 2026)
- **24 · Brief** = editorial shell
- **04 · Stories** = responsive multi-column story package

Canonical GatorBait source:
- `newsletter/templates/gatorbait-magazine-colorlib-v1.mjml`
- visual baseline restored from the preserved September 18 Killing Fields edition: strong GatorBait masthead, cover treatment and editorial rhythm, implemented on top of the current Colorlib Brief/Stories system rather than restoring old content.

Hard rules:
- serious real/cleared game photography when photography is used
- current Ole Miss baseline uses exactly two distinct football photos
- never repeat a photo/media ID in one issue
- Cowboy image is excluded from the newsletter; Cowboy may be a text-only story block
- text-only is preferred to duplicate/novelty art
- no stale `LIVE NOW` promos
- consent/unsubscribe/footer and destination checks required
- no duplicate campaign/send

Repo gates:
- Link-attribution gate: `automation/newsletter/check-links.mjs` now requires `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` on every tracked article CTA in both source and compiled browser-visible form. Current Ole Miss campaign key: `ole_miss_week_2026_09_25`.
- `automation/newsletter/validate-unique-images.mjs`
- `automation/newsletter/run-stack-qc.mjs`
- `automation/newsletter/stack-policy.json`
- `.github/workflows/newsletter-stack-qc.yml`
- visual email proof is part of the same Stack: compiled HTML is rendered at 390px and 1000px, checked for horizontal overflow / required sections / exactly two loaded images, and screenshots are stored with the CI artifact.
- first automated Stack run `36081881578` completed successfully with strict MJML compile and preview artifact.

Current canonical Wix release draft:
- campaign: `1f750191-01aa-47e4-9dea-6fab7dd609e4`
- subject: **GatorBait Magazine: Florida vs Ole Miss Week**
- state: **DRAFT / NOT_STARTED**
- provider preview independently verified with only:
  - `a99769_9cea463d1045446d8550ce6aa803b0d3~mv2.jpeg`
  - `16b519_a0c1b7e3ce9846239402069349deab8c~mv2.jpg`
- denied Cowboy images absent
- prior one-UTM canonical draft `5ba53901-b143-45c8-8f5d-31ff3763ef77` and earlier noncanonical same-title drafts were deleted only after replacement preview verification passed.
- current provider-tracked destinations were decoded and verified with complete `utm_source=gatorbait_magazine_newsletter`, `utm_medium=email`, `utm_campaign=ole_miss_week_2026_09_25`, and unique `utm_content` across all eight article CTAs.
- restored visual baseline commit `f4305e01c3420a37513823d0b0feafe6421c4513` passed Newsletter Stack run `36085189481`; Wix replacement draft `1f750191-01aa-47e4-9dea-6fab7dd609e4` passed provider preview, two-photo and tracked-destination checks. Prior draft `13f1901e-f2cd-41f7-9a68-94ba555afe56` was deleted only after replacement verification.

Do not reuse older Library HTML/PDF reading-edition proofs as the send-ready campaign. They are historical design artifacts unless explicitly promoted through the current Stack.

## Historical magazine/publication tool inventory

The richer publication toolbox previously lived only on branch `tools/magazine-originals-20260924` and in ChatGPT Library setup ZIPs. It is now mirrored source-only on `main` at:

`tools/magazine-originals/`

Original repositories and pins:
- Colorlib email-templates — MIT — `3018557...` — production newsletter design source
- Zine 0.16.0 — Apache-2.0 — native mobile magazine/issue generator
- Baoyu Design 1.3.0 — MIT — design methodology/skill/reference source
- Paged.js 0.5.0-beta.2 — MIT — paged-media engine — **SECURITY HOLD**
- Paged.js CLI 0.4.3 — MIT — PDF CLI — **SECURITY HOLD**
- Vivliostyle CLI 11.3.3 — AGPL-3.0 — alternate publication/PDF engine; license/security review remains open

Historical isolated native validation:
- branch: `tools/magazine-originals-20260924`
- tested code: `787d45cbb6abee0aafaae2b802e8b5e2cf22aac3`
- successful run: `36057942374`
- Colorlib built all 28 templates; templates 4 and 24 passed 390px/1000px geometry checks.
- Zine native starter build succeeded.
- Baoyu installer/discovery succeeded and files matched upstream.
- Paged.js/Paged.js CLI produced PDFs but remain security hold because their audited dependency trees contained high/critical findings.
- Vivliostyle produced a sample PDF; AGPL and dependency review remain qualifications.
- `laravelmail/magazine-news-email-template` remains uninstalled because no license grant was found.

Source inventory presence is not authorization to run security-hold tools on a credential-bearing Mac.

Library artifacts found during the consolidation sweep include:
- `GatorBait_Original_Magazine_Tools_Setup.zip` (and duplicate)
- `GatorBait_Magazine_Production_Source.zip` (and duplicate)
- `GatorBait_Photo_Edition_Source.zip`
- multiple historical PDF/HTML reading-edition proofs
- historical `gatorbait-handoff.md`

Use these as evidence/source material, not as competing current state.

## Historical Automatic Story Alert identity and blocker

Live Wix state:
- production automation: `5006baf5-fbbf-440c-a012-a09bdbd95fc9`
- revision: **14**
- name: **GatorBait Story Alert — New Blog Post**
- origin: **PREINSTALLED**
- status: **ACTIVE**
- trigger: `wix_blog-new_blog_post`
- root action: `042c6c7c-f7e4-4d60-abd2-5f22fa69cf0e`
- action: `triggered-emails`

Duplicate:
- `824714d4-7e31-4b1d-95b2-ccec04d788af`
- revision **21**
- origin **USER**
- status **INACTIVE**

Master Control owns the open execution-trace incident. Config/content/validation evidence is healthy, but automatic delivery remains **UNVERIFIED** because the public Wix API/connector does not expose the required run-log evidence.

Exact blocker:
- Remote Desktop Commander currently reports **zero connected devices**
- therefore there is no authenticated desktop/browser path from this cloud session to Wix Automations → View run log.

Do not republish, resend, test-trigger or flip workflows diagnostically.

## Historical AdSense identity and evidence gates

Live Wix custom-embed state:
- serving owner: `af338ad4-8c84-4708-8859-f1d6a0121c13`
- revision **2**
- enabled
- category **ADVERTISING**
- publisher `ca-pub-6592453291626199`
- legacy `2da582cf-6935-4255-b248-e14add7e82a8` rev8 disabled
- fallback `109a8870-0fb3-4e9f-8b41-cf6c0875472d` rev4 disabled

Issue #30 is claimed by Master Control. Remaining gates:
1. consent-aware browser behavior
2. sufficiently current/native publisher reporting for paid impressions/earnings

Do not add another loader/manual unit or change consent/account/payment settings speculatively.

## Historical cross-source sweep

### GitHub
Code search for newsletter/Colorlib/MJML/GatorBait Magazine across the `Presidente49` account found the current implementation in **`Presidente49/gatorbait-media-redesign`**. No second GatorBait newsletter code repository was found in accessible GitHub code search.

The important missing material was a **branch/folder**, not another production repo:
- branch `tools/magazine-originals-20260924`
- folder `tools/magazine-originals/`

### ChatGPT Library
Historical handoffs and production/source ZIPs exist and were inspected. Old audience/business metrics in `gatorbait-handoff.md` are historical and must be re-read live before use.

### Google Drive
A Google Drive mount is available. Top-level and likely code/download locations were inspected:
- `/Google Drive/Saved from Chrome` — empty
- `/Google Drive/SEC Sidelines Control Room` — empty
- `/Google Drive/MEDIA TRANSFER` — media/license material, not a code repo
- `/Google Drive/Shared with me` — no GatorBait newsletter/code repo identified in the current listing
- root contains substantial GatorBait/Florida media that may be useful editorially, but media presence is not a source-code/control-plane state.

### Local computer
Remote Desktop Commander currently returns **no connected devices**. Therefore local Mac folders, local Git clones/worktrees and local Claude/Codex session state cannot be truthfully inventoried from this cloud session yet. Do not claim local installation or local cleanup until a device connects.

## Historical branch / PR disposition

Do not bulk-merge old branches to recover one useful component.

- **PR #29 / `claude/gatorbait-studio-redesign-ysxi79` — OPEN draft / SELECTIVE SOURCE ONLY.** It contains useful isolated components (downloadable magazine builder, site-vision tooling and the original newsletter attribution checker). The attribution checker has now been selectively integrated into the canonical Newsletter Stack. The branch also contains older/stale design assumptions, generated artifacts, font files and experimental work; do not merge wholesale.
- **PR #32 / `skills/portable-business-operations-20260924` — OPEN draft / REVIEW HOLD.** It contains a broad portable business-operations/catalog layer. Current Master Control already provides the canonical cross-harness controller and source inventory; do not merge #32 wholesale or create a second control hierarchy. Extract only a bounded capability after source/license review and a concrete need.
- **PR #2** old magazine theme is closed/superseded; do not restore.
- **PR #5** magazine/growth playbooks are already merged; use current main copies.
- **PR #24** Studio product work was merged to its Studio branch/base history; it is not authority to migrate production Wix.

## Historical visual QC evidence

Read-only GitHub Chromium QC is now part of Master Control:
- workflow: `.github/workflows/live-presentation-qc.yml`
- targets: homepage, public Magazine, current Buddy article
- profiles: 320, 390, 430 and 1365 desktop
- first strict run `36085549728` correctly failed rather than returning a false green.
- desktop surfaces passed structural hard gates.
- mobile evidence shows the rendered layout viewport is **320px even when 390px and 430px are requested**, and the native Wix cookie first-layer overlaps the lead headline on homepage/Magazine.
- the cookie banner itself is native Wix consent UI; do not suppress or bypass it with custom CSS/JS.
- test harness now records the actual viewport meta/screen/visualViewport and performs a **test-only** `width=device-width` candidate reflow when Wix renders a wider phone at 320. Candidate evidence does not mutate production.
- minor Wix telemetry/network noise (aborted panorama/frog requests, Sentry 429, wce-frog certificate failure, GTM ORB in headless Chromium) is recorded separately and is not being treated as article/content failure without provider corroboration.

Newsletter visual proof is separately verified:
- Stack run `36085747162` = SUCCESS
- artifact `10843558599`
- real 390px and 1000px rendered screenshots
- zero horizontal overflow
- exactly two distinct images, both loaded
- restored GatorBait/Killing Fields editorial rhythm visibly present.

## Historical email audience and consent — Sept. 24 audit

Full Wix population audit:
- contacts / unique emails: **2,580 / 2,580**
- subscription rows resolved: **2,578**; 2 have no subscription record
- SUBSCRIBED: **1,879**
- UNSUBSCRIBED: **670**
- NOT_SET: **25**
- PENDING: **4**
- SUBSCRIBED + VALID: **1,080**
- SUBSCRIBED + deliverability NOT_SET: **15**
- SUBSCRIBED + INACTIVE: **758**
- SUBSCRIBED + BOUNCED: **13**
- SUBSCRIBED + SPAM_COMPLAINT: **13**
- current conservative sendable gate (SUBSCRIBED + VALID/NOT_SET): **1,095**

Historical claims that hundreds of contacts are currently subscription-status NOT_SET are superseded. Only 25 are currently NOT_SET, and only 4 were created in September 2026.

Current Wix Forms inventory has exactly one `wix.form_app.form` schema:
- `6babfee8-147f-428a-9e14-6b72f6225835` — **GatorBait Email List**
- contains visible `CONTACTS_EMAIL`
- contains visible `CONTACTS_SUBSCRIBE` boolean CHECKBOX
- contains submit button

Therefore the two Sep. 21 WIX_FORMS contacts with NOT_SET are **not evidence that the form lacks an opt-in field**; an unchecked subscribe box legitimately produces no marketing subscription. Two Sep. 21 site-member-created NOT_SET contacts likewise must not be auto-marketed without consent.

The major current audience question is Wix's **758 SUBSCRIBED / INACTIVE** contacts. Do not force-send or rewrite their status based on subscription alone. Wix automatically maintains deliverability state; preserve `activeContactsOnly` and current conservative gates until a documented provider-safe re-engagement path is established.

## Historical open queue — reconcile with newest #34 before claiming

1. **Provider-preview duplicate-draft incident:** VERIFIED_CLOSED. One canonical draft remains.
2. **Automatic Story Alert execution trace:** CLAIMED / BLOCKED_ON_RUN_LOG_ACCESS.
3. **AdSense #30:** CLAIMED / BLOCKED_ON_CONSENT_BROWSER_AND_NATIVE_REPORTING_ACCESS.
4. **Newsletter release:** canonical draft prepared; routine release remains governed by the Newsletter Stack and current content/audience checks.
5. **Local-host reconciliation:** blocked until Desktop Commander/local authorized host connects; when available, inventory existing clones/worktrees before installing anything.

## Session startup rule

Every Claude/Codex/ChatGPT GatorBait session should:
1. verify canonical repo and current `main`; read `docs/START-HERE.md`
2. read latest issue #34 comments
3. read this file
4. load the canonical Master Control skill
5. load only the smallest relevant playbook
6. read live provider state before mutation
7. update existing work items rather than inventing parallel controllers/issues

Historical chats, branches and dated snapshots are evidence. Live state establishes facts; START-HERE and current owner instructions establish authorization.




## Oct. 19 — board-first lounge and funnel review

Public-content preview now has six keyboard-operable panels with native message-board destinations first. `deploy/member-lounge-preview-20261019/research/` compares free repos and public membership examples; no external backend installed. `deploy/member-funnel-plan-20261019/` is the source-backed signup/nurture/Spaces plan, not live. All four target widths passed local preview interactions and overflow checks. Proposed hub route is `/magazine`; preserve the already-public Texas issue/PDF and valid trials/access/comps. Paid future issues require native/server entitlement and protected delivery.

Fresh provider read: welcome `f92399d4-6ed6-4b92-84dc-610f56341120` rev4 remains INACTIVE with `sendToUnsubscribed=false` (was true). Full validation VALID, PATCH200, independent readback matched. Expiry `50605508-766c-45b9-8af4-03f3b5fb1efb` remains rev2 INACTIVE at1WEEKS;3DAYS candidate validated but PATCH403 `TRIGGER_CONFIGURATION_MODIFICATION_DISABLED_EXCEPTION`. No retry/workaround; inspect native dashboard controls. No activation/sends/access/prices/site publish. Existing active payment recovery preserved.

Muse public audit: old pricing placeholders and visible duplicate prices absent; checkout unobserved. All News sometimes falls back to older layout; subsequent diagnostics hit environment-wide503s, so do not attribute all fallback behavior to a production code defect or extend timeout without evidence. Native Editor/Spaces installation remains blocked on existing Mac access; Codex/Jarvis integration is separately parked.


## Oct. 19 — Swamp Trivia solo trial

Owner chose first researched option(ClassQuiz), then clarified no writers yet, solo automated quizmaster and optional small tables; table limits not fixed. Original playable solo UI at `deploy/gator-trivia-20261019/`, linked from lounge preview. Five FloridaGators.com-sourced questions, explanations, score/replay; Chromium390/430/1366/1920 passed. No live AI calls, signup or real multiplayer/leaderboard. The original preview is distinct from ClassQuiz runtime. ClassQuiz source711bdde was inspected; actual six-service loopback-only image trial got frontend200 but backend startup was blocked by internal-network403 “No approved upstream IPv4 address” on Meilisearch; no workaround, no actual ClassQuiz game seeded/verified. Local containers stopped. Matching QuizInput JSON pack and image-digest/topology record provided, not a native .cqa archive. No live Wix/membership/automation/publish/price/email changes.


### Swamp Trivia fast-round update — Oct.19

Owner requested questions that pop up with3–5second countdown. Solo preview now defaults5seconds, offers3second Lightning and untimed Practice; deadline closes answer, zero on timeout,2second reveal then automatic next. Final review retains all sources/explanations. Chromium390/430/1366/1920 verified countdown, expiry, disabled answers, automatic next, once-only scoring, completed hand/review,3second mode and untimed stability; no overflow/browser errors. Still public-deck client-side preview, not anti-cheat/multiplayer/native Wix integration. No live changes.

