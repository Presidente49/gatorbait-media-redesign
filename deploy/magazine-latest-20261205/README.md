# Latest from GatorBait strip on /magazine (Dec. 5, 2026)

New embed "GBM - Magazine Latest Strip v1" (loader pinned to a commit SHA). It adds a section at the end of `#gbm-magazine-page` listing the 8 newest posts from /blog-feed.xml, so the hand-built issue never looks stale and the render-qc check sees the newest post. Fetch failure shows the last good list from localStorage. The issue embed (1dd74333) is not touched.

Rollback: set the embed `enabled:false` (or delete it). Nothing else changes.
Phone checks: 320, 390, 430 and 1366 px, no sideways scroll, 16px+ text, 44px tap targets.
