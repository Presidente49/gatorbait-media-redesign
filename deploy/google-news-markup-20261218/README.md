# Google News markup, checklist B and D (Dec. 18, 2026)

- `4d3ab24a` (News SEO) rev 7 -> 8: adds script `gbm-news-paywall-ld`. The post NewsArticle comes from the Blog Post SEO pattern (static), so paywall markup is set at render time: gated posts (Wix "want to read more" heading plus subscribe link present) get `isAccessibleForFree:false` and `hasPart` (WebPageElement, `[data-hook="post-description"]`); all others get `isAccessibleForFree:true`. Rollback: `4d3ab24a-rev7-live-rollback.html`. Proposed/applied: `4d3ab24a-rev8-proposed.html`.
- `5a43ae83` (Site Fixer) rev 38 -> 39: org `email` info@ to brenden@gatorbaitmedia.com. Rollback: `5a43ae83-rev38-live-rollback.html`.
- Policy URLs unchanged until /editorial-standards and /corrections exist. Visible footer/policy text in other embeds still shows info@.
