# Google News: audit and application packet (Dec. 18, 2026)

Worker: Claude Code (SEO/ops) for Jarvis. Read-only on live Wix. Nothing was signed in, connected, published or sent. No member data in this file.

## 1. Are we in Google News today?

**Yes for Google News search; unknown for Publisher Center.**

- Google News RSS search `site:gatorbaitmedia.com when:7d` (read Dec. 18, ~1:30 p.m. ET) returned 17 GatorBait articles from the last 7 days, each carrying `source url=https://www.gatorbaitmedia.com`. Newest item in that feed: Dec. 15 (Dec. 17 and 18 posts had not shown yet; normal lag, recheck Monday). Unfiltered `site:` query returned the maximum 100 items back to Nov. 3.
- Firecrawl's news index also lists gatorbaitmedia.com pages.
- Google News inclusion is automatic from crawling. A Publisher Center publication is **optional**: it adds the Google News/Showcase surface controls, branding (logo, cover), section and feed control, and a clean name in the source label. It does not gate Top Stories.
- **Could not verify:** whether a Publisher Center publication exists. It lives behind Brenden's Google sign-in. Search Console is not connected in AdCopilot, OpenRush or OpenSEO (all three returned "not connected"), so News/Discover performance (search types `googleNews`, `news`, `discover`) could not be read. Connecting needs Brenden's approval (link below in the click path).

## 2. Technical readiness (10 newest posts sampled from /blog-feed.xml, Dec. 17-18)

| Item | Result |
|---|---|
| HTTPS, canonical, one canonical per post | PASS (10/10 self-canonical) |
| robots.txt | PASS: `Allow: /` for Googlebot and Googlebot-News; sitemap declared |
| Sitemap | PASS: index at /sitemap.xml; blog-posts-sitemap.xml (4,946 URLs, lastmod 2026-12-18, image tags). A Google News sitemap is no longer required |
| RSS | PASS: /blog-feed.xml (rss 2.0, advertised via `link rel=alternate`). Minor: enclosure labelled `image/png` for jpg files, 1000px fit (cosmetic) |
| NewsArticle JSON-LD | PASS 10/10: headline, image (ImageObject with size), datePublished, dateModified, author (Person with url), publisher NewsMediaOrganization with logo (600x600) |
| Duplicate article schema | WARN: Wix BlogPosting plus our NewsArticle on every post (two article objects, Wix one has publisher Organization without logo). Not an error; cleanest fix is Wix SEO Settings, Blog Posts, structured data preset to NewsArticle (Editor/dashboard, see checklist) |
| Org markup | PASS with WARN: NewsMediaOrganization lists masthead, ethics, corrections, publishing-principles URLs. `correctionsPolicy`, `ethicsPolicy`, `verificationFactCheckingPolicy`, `actionableFeedbackPolicy` all point to /policies, **which holds only privacy and license text and no corrections or ethics text**. Also `email` is info@gatorbaitmedia.com while the site footer and About use brenden@gatorbaitmedia.com |
| Bylines and dates visible | PASS: byline, "x hours ago", Updated stamp on page. Several posts are bylined "GatorBait Staff" (fine, but named bylines help News) |
| og tags | PASS: og:type article, og:image 1,333 to 2,000 px wide on all 10 (min 1,200), twitter summary_large_image, published/modified times |
| Discover large-image control | FAIL: no `meta robots` with `max-image-preview:large` on posts. Discover needs it (or Wix default being large is unverified). Fix is a robots-meta pattern setting for Blog Posts (checklist item A) |
| About, Contact, policies | PARTIAL: /about (200) is mostly a 2019 ownership-change letter, names Buddy Martin, Brenden Martin, Franz Beard, mentions Dan Mullen era. /contact (200) form; email in footer. No editorial standards or corrections page (/editorial-standards, /corrections, /ethics are 404) |
| Paid (All Access) posts | PARTIAL: crawler sees the same teaser plus subscribe wall that a free visitor sees, so it is not cloaking. But no `isAccessibleForFree:false` / `hasPart` paywall markup. Example: the Dec. 18 GatorBait News post |
| Page speed | WARN: site-wide mobile LCP p75 4.3 s (poor; good is 2.5 s), INP 112 ms (good), CLS 0.01 (good), Chrome UX Report Nov. 19 to Dec. 16. Lab run timed out, retry later |
| Intrusive interstitials | NOT TESTED in a real browser; no popup markup seen in static HTML. Check the cookie bar and subscribe bar at 390 px |
| Mobile | NOT RE-TESTED here; Brenden's mobile-first rule applies to any fix |

## 3. What was fixed vs what is queued

Fixed: nothing on the live site (all remaining items are Wix SEO settings, head tags, new pages or custom-embed JSON-LD, which need a scope post on #34 and a controller write).

### Ready checklist for Jarvis / a Mac Wix Editor session
A. **Discover large images (highest value):** Wix dashboard, SEO Settings, Blog Posts, Customize defaults, Robots meta tag: add `max-image-preview:large` (plus `max-snippet:-1`, `max-video-preview:-1`). Verify one post's head after publish.
B. **Paywall markup:** for All Access posts add `isAccessibleForFree:false` and a `hasPart` with `cssSelector` for the gated body to the NewsArticle emitted by the JSON-LD embed (only on posts that are paid, or set it on every post as `true` and flip per post). Needs a change to the embed that emits NewsArticle. Wix has no native toggle.
C. **Publish a real standards page:** create /editorial-standards (text in section 5) and either link it from the footer or point the schema URLs at it. Today four schema policy URLs claim policies that the target page does not contain.
D. **Fix org email** in the NewsMediaOrganization JSON-LD to brenden@gatorbaitmedia.com (matches footer).
E. **Single article schema:** switch Wix Blog default preset to NewsArticle and drop the duplicate, or leave as is (not an error).
F. **Refresh /about** with current staff names and roles (currently a 2019 letter). Masthead below uses only names already on the site.
G. **Connect Search Console** to OpenRush or AdCopilot (Brenden approval) to read News, Discover and googleNews performance and watch indexing.
H. **Page speed:** LCP 4.3 s on phones is the one real quality gap; heavy custom embeds are the suspected cause (see skills/wix-master/references/performance.md).

## 4. Ready-to-paste application packet (Google News Publisher Center)

| Field | Value |
|---|---|
| Publication name | GatorBait Media |
| Website URL | https://www.gatorbaitmedia.com |
| Language | English |
| Country / location | United States (primary coverage: Florida Gators and University of Florida athletics; confirm city before entering) |
| Contact for Google | brenden@gatorbaitmedia.com |
| Publication type | Sports news and commentary |
| Social | facebook.com/gatorbaitmedia, x.com/gatorbaitmedia, instagram.com/gatorbaitmedia, youtube.com/@thebuddymartinshow |
| Primary feed (RSS) | https://www.gatorbaitmedia.com/blog-feed.xml (verified 200, rss 2.0, latest post Dec. 18) |
| Section pages (web, if you prefer sections over RSS) | /gatorbait-media-blogs/categories/gator-football, gator-basketball, gator-womens-basketball, gator-recruiting, gator-breaking-news, gator-baseball, gator-softball, gator-gymnastics (all in blog-categories-sitemap.xml) |
| Category RSS | Not verified. `blog-feed.xml?categoryId=` returned 200 but may ignore the id; /categories/.../feed.xml is 404. Use the one main feed or web sections |
| Logo (square) | 512 x 512 minimum, PNG; reuse https://static.wixstatic.com/media/ae876a_33367cf1645c43d18b0d930a68ca747b~mv2.png (600x600, already in schema) |
| Logo (wide, optional) | 1,280 x 360 or similar, transparent PNG; **not on file, ask Codex for a house-look version** |
| Cover image | 1,600 x 900 or larger, brand gator-scales look (Dec. 5 rule); use an existing share-card master |
| Content labels | Opinion/commentary label on Buddy's Blog, Franz Beard, Thoughts of the Day columns; Paid/subscription: All Access posts |
| Paid content | Select "some content requires subscription" and use the markup in checklist B |

### Ownership and masthead (names only from the site's About page)
- Buddy Martin, Editor-in-Chief
- Brenden Martin, Owner / Executive Producer
- Franz Beard, Columnist
Other bylines on the site (Loren Meadows, Carlton Reese, Eddie Gilley, photographer Chris Spears) are not on the About page; add after Brenden approves.

## 5. Policy text to paste (draft, needs Brenden's yes before it goes live)

**Editorial standards.** GatorBait Media covers University of Florida athletics. Reporting is attributed to named sources or official releases. Commentary is labeled as columns. Roster, recruiting and portal items are held until confirmed by the school, the athlete, a family member or two independent sources. Photos carry credit. Staff do not accept payment for coverage. Sponsored or promotional content is labeled.

**Corrections.** If we get something wrong we fix it quickly, add a note at the top or bottom of the story saying what changed and when, and keep the story's original date. Report an error to brenden@gatorbaitmedia.com.

**Ownership.** GatorBait Media is owned by Buddy Martin and Brenden Martin.

(These paragraphs are drafted from what the site already says about itself; they are a proposal, not a published policy.)

## 6. 10-minute click path for Brenden

1. Open https://publisher.google.com and sign in with the Google account that should own the publication.
2. Add publication: name GatorBait Media, URL https://www.gatorbaitmedia.com, English, United States.
3. Verify ownership: use the meta-tag or DNS method (Jarvis can supply the tag; DNS is faster if the domain is on Wix).
4. Paste contact email, social links and upload the square logo and cover from section 4.
5. Add the RSS feed https://www.gatorbaitmedia.com/blog-feed.xml as a feed (or add the section pages).
6. Under Settings, set content labels and mark that some content requires a subscription.
7. Add Search Console: open https://search.google.com/search-console, add domain gatorbaitmedia.com (same Google account), then connect it to AdCopilot/OpenRush so Jarvis can read News and Discover data.
8. Hit Publish on the Publisher Center publication. Review is a few days; articles keep flowing in Google News meanwhile.

**The one thing Brenden must click:** step 1, sign in at publisher.google.com with his Google account (and grant Search Console access in step 7). Nothing here can be done without his account, and no worker connected anything.
