# GatorBait News: daily roundup template and paywall test (Dec. 18, 2026)

Brenden, Dec. 18: write a daily roundup on its own page, laid out like newspaper sections, and use it to test a paygate ("no one has to log in; if we put paygates on stories I think we would really see it"). This supersedes, for this one series only, the Nov. 28 "no gating on anything" line in START-HERE. Nothing else is gated.

## What exists
- Category **GatorBait News**, id `bfa28fde-175f-4fb1-ae7e-fad7a0e50527`, slug `gatorbait-news`. Its feed page is `/gatorbait-media-blogs/categories/gatorbait-news` (no Editor work; the blue category menu on story pages already lists it). "Gazette" is the Gazette rebuild and data job, so the name stays GatorBait News (an earlier one-off post used it on Dec. 2).
- Front page: the category page reads like a newspaper front page, newest first. Each daily issue and the day's top stories carry the GatorBait News category (added in addition to their own categories, via draft UPDATE then UPDATE_PUBLISH in place after a `hasUnpublishedChanges` check; no date, body or slug changes, and no new email fires). The roundup itself stays gated; ordinary stories keep their own access. Rollback: remove `bfa28fde` from the post's `categoryIds` the same way.
- First issue: post `fba54203-815e-44f3-ac2f-7e8c6efe573f`, `/post/gatorbait-news-grand-canyon-tonight-nebraska-bowl-dec-31-who-is-back-for-2027`, byline GatorBait Staff (member `fade11f0`), published Dec. 18, 2026, 18:02Z.

## Daily structure
Title: `GatorBait News: <two or three headline facts>` (50 to 80 characters). SEO title `GatorBait News <Mon. D>: <lead fact> | GatorBait Media`. Excerpt, meta and og text carry the teaser only, never a locked fact.

Free teaser (first 5 paragraph-or-heading blocks, `previewTextParagraph`):
1. Photo credit line ("Photo by Chris Spears, GatorBait Media").
2. Lede: three clauses, what happens tonight, what is set, what moved.
3. H2 plus one paragraph for the section with the biggest same-day event (tonight's game).
4. Gate paragraph: "The rest of today's GatorBait News is for All Access members: <section names>. All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31, and it renews at $49 a year. Already a member? Log in with your usual email to keep reading. A free account does not open this one." (All Access Annual links to /pricing-plans.)

Locked sections, only the ones that are active that day, in this order: Football, Recruiting and Portal, Men's Basketball (if not the teaser), Women's Basketball, The Show, Columns, Inside the Business (only if pertinent), What is next, a sources line, then the standing MEMBER49 closing line. Each item is one to three lines and links to our own story or page (internal links only, no outside links). Sections with nothing new today are dropped.

How items are chosen: our own published stories from the last 24 to 36 hours first (query `/blog/v3/posts/query`, read bodies with `fieldsets=CONTENT_TEXT`), then schedule, time, TV, record and rank from ESPN JSON read that day (`teams/57/schedule`, `rankings`, bowl `summary?event=`). Recruiting and portal lines need the player's own post, the school, or two named outlets, as already stated in the story we link. Never Gator Country. No rumors. Run `python3 tools/voice/gb_voice.py` on the plain text.

Photos: one credited cover (Chris Spears frame from the media bin, not a repeat of the last 20 covers, game action first) and one or two more credited frames in the locked sections (a Spears frame, or an official Florida Athletics portrait already in the media bin, credited "Photo: Florida Athletics"). No house templates. Do not use the held headdress frames. Confirm who is in a frame by jersey number against the ESPN roster.

Publish: query posts and drafts for the title right before create and right before publish (Lesson 132). Create the draft unpublished, read back `pricingPlanIds` and `previewTextParagraph`, then `POST /blog/v3/draft-posts/{id}/publish`. `firstPublishedDate` stays honest. The standard new-post email goes out with the publish and carries only the excerpt, which is teaser-safe. Check the homepage lead afterward: Franz or Buddy lead unless this is breaking (START-HERE), so decide whether to backdate behind the newest Franz or Buddy post.

## Gate settings (Wix Blog v3 draft post)
- `pricingPlanIds`: every plan whose holders should read All Access content. List with `POST /pricing-plans/v3/plans/query` and count holders with `GET /pricing-plans/v2/orders?orderStatuses=ACTIVE` (aggregate only). Archived plans are accepted and keep their holders in.
- Included (19): ALL ACCESS ANNUAL `ae41ee7a`, All Access Annual (archived) `ae778451`, All Access Annual Specialty Rate `fb47409d`, ALL ACCESS MONTHLY `fd37a730`, GATORBAIT GOLD `af2c283a` and archived `f23b1952`, GatorBait VIP Lifetime Comp `9155fdbe`, MAGAZINE ANNUAL `4349d910`, MAGAZINE MONTHLY `fb3b8e0e`, archived Magazine plans `3f56323c`, `1baf22f8`, `d8ff1861`, GatorBait Annual `9ae7f44a`, O&B Friday Deal `766986b3`, Mobile Subscriber `8b937e46`, GNK Members Deal `a938e88f`, Hurricane Special `8ebdfe8c`, Halfoff QB Clubs `f82fc36f`, O&B Bloods `6867ccb5`.
- Left out on purpose: Free Reader Access `0e9d02d7` (free), the archived one-month FREE trial `b86802a0`, and the three one-time Support GatorBait contribution plans (no content perk). Add them if Brenden wants supporters in.
- Active holders on Dec. 18: All Access Annual 493, Magazine Annual 66, All Access Monthly 48, Magazine Monthly 9, Halfoff QB Clubs 4, VIP Comp 3, plus 3 active orders with no plan id that cannot be mapped (check them in the dashboard).
- `previewTextParagraph: 5` counts the credit line, lede, H2, one paragraph, gate paragraph.

## Known gap: site gate card says "free"
The Site Fixer embed ("GBM - Site Fixer v7.2") builds a card under every paywalled teaser: "Sign in to read the rest ... A free GatorBait account unlocks it", with a Sign up free button for plan `0e9d02d7`. That fits the old free-reader gate, not a paid gate. The gate paragraph in the teaser says a free account does not open this one. Proper fix (Jarvis, embed owner): make the card read the paid copy and point "Join" to /pricing-plans when the page carries the MEMBER49 gate paragraph.

## Leak checks (all done on the Dec. 18 issue, logged out)
Fetch the post with a phone UA and a Googlebot UA and grep for facts that exist only in locked sections; check `og:description`, JSON-LD (no `articleBody`), `/blog-feed.xml` (excerpt only), the sitemap (URL listed, teaser only), the new-post email snippet, and screenshots at 390 and 1366.

## Rollback (ungate)
One `PATCH /blog/v3/draft-posts/{id}` with `{draftPost:{id, memberId, pricingPlanIds: [], richContent:{nodes}}, action:"UPDATE_PUBLISH"}` after a GET (stop if `hasUnpublishedChanges`). Then reload logged out and confirm the full text shows. That edit fires no new email.

## News gathering: X first, then verify (Brenden, Dec. 23, 2026)

Brenden: "Your schedule should be looking at the most recent news on X and verifying that on FloridaGators.com or ESPN or On3 or whatever other sources of truth we have." Then: "Add The Athletic."

1. Start on X. Read the newest posts about Florida Gators sports from the last 24 hours (official Florida team accounts, established beat and national reporters) and list what is new.
2. An X post is a lead, never a source. Use an item only after you confirm it yourself on a source of truth: FloridaGators.com, ESPN, On3 or The Athletic.
3. Recruiting and transfer portal items need two of those outlets. Scores and stats come only from ESPN or FloridaGators.com.
4. Drop anything you cannot confirm. Do not print rumors.
5. No outside links in the post. Never Gator Country.
6. In the #34 receipt, name the outlet that confirmed each item and count the X leads that were dropped.

This rule applies to every scheduled news task: the daily roundup, the morning note and the news check.

## Titles for Google News (Brenden, Dec. 23, 2026)

Brenden: "We gotta start optimizing our titles for Google News." Applies to every post, not only the roundup.

1. Every post gets its own search title (SEO title), 60 characters or fewer, no "| GatorBait Media" suffix.
2. Say who and what: "Florida" or "Gators" plus the sport or the person's name, then the news. Put the name and the number first ("Iwuchukwu scores 30, Florida women beat FAMU 94-48").
3. No "LIVE NOW" once the show is over. Show posts name the topic, not the guest list.
4. Columns keep the writer's own headline on the page. The search title carries the plain version.
5. Write a 120 to 160 character description for every post; do not let the excerpt stand in.
6. Only facts that are in the story. No teasing or question-mark bait in the search title.
