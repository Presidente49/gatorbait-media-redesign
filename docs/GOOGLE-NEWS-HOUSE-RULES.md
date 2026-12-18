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
