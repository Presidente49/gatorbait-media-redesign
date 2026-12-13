# Loop: "Latest from GatorBait" strip on /magazine (from Dec. 5, 2026)

**Hypothesis.** A live strip of the 8 newest posts at the bottom of the hand-built Magazine keeps the page from looking stale and gives Magazine visitors a next click.
**Metric.** (1) The render-qc check for /magazine passes daily. (2) Clicks from the strip to posts: add `?src=mag-strip` to the strip links in the next version, then read GA4.
**Pass/fail.** Pass: render-qc green 7 days in a row, and at least 5 percent of Magazine sessions click a strip link by Dec. 20. Fail: either missing.
**Change one thing.** 1) add the src tag; 2) move the strip higher on the page; 3) show 4 posts with larger photos; 4) hide posts already in the issue.
**Guardrails.** Embed d205ddd1 (rev 2, bundle pinned to a commit). Never edit the issue embed 1dd74333.
## Log
- Dec. 5: live at 320/390/430/1366, orange borders; newest post first.

- Dec. 13 weekly read: not measured this sweep (no new tagged data pulled for this loop); carried forward unchanged.
