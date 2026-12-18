# Loop: homepage Magazine block (from Dec. 6, 2026)

**Hypothesis.** The Magazine block sat near the bottom of the homepage (about 5,050 px down at 390 px) with no cover image. Moving it right after the lead story with the current cover in the scales look will raise clicks to /magazine.
**Metric.** GA4 sessions landing on `/magazine?edition=...` (the block's link carries the edition) per day, and homepage-to-Magazine clicks if the event exists. Baseline before the change: not measured (block had no cover); first week is the baseline.
**Pass/fail.** Pass: /magazine edition-link sessions at least 3x the Nov. 30-Dec. 5 level by Dec. 20 and the live QC for the band and block stays green at 320/390/430/1366/1920. Fail: no lift after 14 days.
**Change one thing (in order).** 1) cover choice (Signing Day, then Bowl Preview when official); 2) headline and button copy; 3) placement (above or below the Recruiting band); 4) panel color weight.
**Guardrails.** Never touch Home Code 622d8ece or skin 0c13f955; the embed is 7ca45db7 (rev 3). The Recruiting band must stay below the first screen.
## Log
- Dec. 6: moved after the lead story, scales restyle; embed rev 3. Band QC passes after the order swap.

- Dec. 13 weekly read: not measured this sweep (no new tagged data pulled for this loop); carried forward unchanged.

- Dec. 16 transfer check: the Signing Day cover was the largest request on the desktop homepage. Wix served 753,622 bytes as PNG. The same Wix image at 1000 × 562 and quality 80 serves 61,616 bytes as WebP. Home Code revision 77 changes only that output format. The signed-out homepage loads the WebP and retains the edition link, artwork, alt text and credit. Future edition checks should inspect the actual image response type and decoded dimensions. Track reader LCP separately from the 692,006-byte cover saving.
