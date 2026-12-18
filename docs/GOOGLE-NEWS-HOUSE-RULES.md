# Google News house rules (Dec. 18, 2026)

Status: proposed standing rules for every desk. Part of the Pre-publish cover and SEO gate. Brenden's yes makes them standing.

## Where we stand
- We already appear in Google News search. A Dec. 18 check found 17 GatorBait stories from the past week, and the feed reaches back to Nov. 3. Appearing is automatic from crawling.
- A Google News Publisher Center listing is optional. It adds branding (logo, cover), section control and a clean source label. It needs Brenden's own Google sign-in. The click path is in docs/google-news-application-20261218.md (PR #814).
- What decides Top Stories and Discover is page quality, speed and clear rules, not the application. The rules below are the part we control.

## Shorten things
| Item | Rule |
|---|---|
| Headline on the page | 70 characters or fewer. Say the news. No cliffhangers, no "you won't believe". |
| SEO title | 60 characters or fewer, ends with no site name. |
| Meta description | 120 to 160 characters. Write it by hand when the excerpt is longer. |
| Excerpt | Two sentences at most. |
| Slug | Under 70 characters, keywords only, lowercase. |
| Lede | The news in the first sentence, 30 words or fewer. |
| Alt text | One plain sentence plus the credit. |

## Make it clear who and when
1. Every story shows a real byline. "GatorBait Staff" only for roundups and desk items. Columns carry the Column label.
2. Every story shows its publish date. Updates keep the original date and show an Updated stamp. Never backdate to move a story up the page, except the existing homepage-lead rule, which keeps the honest time just behind the newest columnist lead.
3. Headline, SEO title and the story must match. If the story changes, change them together.
4. Corrections: fix it fast, add a note saying what changed and when, keep the original date. Corrections go to brenden@gatorbaitmedia.com.
5. Opinion is labeled. Sponsored or promotional pieces say so at the top.
6. Facts come from primary sources (ESPN, FloridaGators.com, official releases). Recruiting and portal items need two outlets. Attribute anything secondhand.

## Images
- Cover at least 1,200 px wide, real credited photo, not repeated in the last 22 stories.
- Heads fully in frame in 16:9, 1:1 and 4:5.
- No text-heavy graphics as the cover.

## Paywall
- Paid stories show Google the same teaser a free reader sees. Never serve the full text to crawlers only.
- Paid stories must carry paywall markup (isAccessibleForFree false) so Google does not read the teaser as cloaking. Checklist B in PR #814.
- Run the logged-out leak check on every paid story.

## Site items to finish (need Wix settings, new pages or embed edits)
A. Add `max-image-preview:large` to the Blog Posts robots meta (Discover needs it).
B. Paywall markup on paid posts.
C. Publish /editorial-standards and /corrections (drafts in PR #814, need Brenden's yes), then point the four policy URLs at them. Today they point at /policies, which has no such text.
D. Fix the organization email in structured data to brenden@gatorbaitmedia.com.
E. Refresh /about (still a 2019 letter).
F. Mobile speed: phone load is 4.3 seconds, the real quality gap.
G. Connect Search Console so we can see News and Discover numbers (needs Brenden's approval).

## Not allowed
No clickbait headlines, no misleading dates, no hidden or crawler-only text, no copying other outlets, no unlabeled promotion dressed as news.


## Titles, keywords and in-house links (Dec. 18, 2026, Brenden)
- **Page title** 60 characters or fewer, main keyword first, brand last. The GatorBait News page: "Florida Gators News Today: GatorBait News" (41).
- **Meta description** 120 to 160 characters and it names football, basketball, recruiting, the transfer portal and The Buddy Martin Show. Set on the Wix category (`description` plus `seoData`), not in an embed. GatorBait News: 144 characters.
- **Headings.** One h1 per page, the page name ("GatorBait News"). Section headings are real h2 and carry the search term: Florida Gators Football News, Gators Basketball, Gators Recruiting and Transfer Portal, The Buddy Martin Show, Gators Columns, More Gators News. Story titles are h3.
- **Keyword set** (use the same words everywhere, never stuffed): Florida Gators, UF, Gator football, Gator basketball, recruiting, transfer portal, SEC. Image alt text is the headline (it carries the player and team names) plus "(photo: GatorBait Media)".
- **Everything stays on gatorbaitmedia.com.** Every link goes to our stories, our category pages or our own tools. Each section ends with "More in [section]" to our category page. The "Gators Tools" row links only to pages that returned 200 on Dec. 18: /florida-football-roster, /schedule, /groups (football stats), /gatorbait-media-blogs/categories/gator-recruiting (recruiting tracker), /the-buddy-martin-show, /magazine, /search, /pricing-plans. Pending (404 today, do not link until built): a scores or live scoreboard page, a dedicated football schedule page, a basketball roster, a separate portal tracker, game pages. Source credits stay plain text. Run `node tools/check-no-outbound-links.mjs <files>` on every embed or bundle before it ships.

## Google News readiness: GatorBait News page (Dec. 18, 2026, live embed `29d559b0` rev 16)
Checked on the live page with curl on the raw HTML and a rendered-DOM read (Firecrawl, no browser). Evidence is counts only.

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Story links are real `<a href>` to our /post/ URLs | PARTIAL | curl without JavaScript: 10 distinct own `/post/` anchors from the native Wix list (kept in the DOM, clipped, never removed; it lists the GatorBait News category itself). The sectioned layout is built by script from `/blog-feed.xml`: the rendered DOM has 23 story links, each `<h3><a href>` with the headline as the text. Googlebot renders script; the RSS feed is the feed we give Google. A fully static version needs a Wix-side change (not possible from an embed). |
| 2 | JSON-LD CollectionPage + ItemList + BreadcrumbList, one canonical, indexable | PASS (rendered) | Rendered DOM: `@graph` of CollectionPage, BreadcrumbList, ItemList (23 items: position, url, name, `datePublished` ISO, image 1200 wide, author). Added by script, so curl without script shows only NewsMediaOrganization. Canonical `https://www.gatorbaitmedia.com/gatorbait-media-blogs/categories/gatorbait-news`, robots `index, max-image-preview:large`, no noindex, no redirect (curl). |
| 3 | Card has `<time datetime>`, byline, thumbnail with alt, width, height; lead >= 1200 px | PASS | Rendered DOM: 23 `<time datetime>`, 23 images all with width, height and alt; lead requested at w_1600 (source file size is Wix's). |
| 4 | h2 sections, h3 titles, `<section>`, `<nav>`, no text in images | PASS | Rendered DOM: 8 h2, 23 h3, 6 sections, 2 navs (section chips, Gators Tools). |
| 5 | One h1 | PASS (rendered), PARTIAL (curl) | Rendered DOM: 1 h1. Server HTML still carries the native page h1 and the site-wide logo h1; the widget turns both into divs on this route after load. Fix at the source is a Wix Editor job. |
| 6 | Paid stories: teaser only, normal link | PASS | Cards use the feed excerpt only; stories whose excerpt says All Access get an "All Access" label; nothing hidden. |
| 7 | No layout shift, lazy images, LCP image preloaded | PASS (by design, not lab-measured) | 22 of 23 images `loading=lazy`, lead `fetchpriority=high` plus a preload link added when the feed arrives; every image has width and height; skeleton holds the space. Lab CLS and LCP not measured (no browser). |
| 8 | URL unchanged, RSS is the feed | PASS | Same URL; `/blog-feed.xml` returns 20 items, 200. |
