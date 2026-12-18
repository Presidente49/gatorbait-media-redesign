# Stats embed `756655cf`: no outside fetches, Dec. 18, 2026

Brenden: nothing leaves the site. The embed fetched the ESPN API and the GitHub Pages feed at page load.

- Live: rev 8 to rev 9 (PATCH, ESSENTIAL re-sent, no site publish). 14,561 to 13,300 characters.
- Removed: the minute-by-minute live score pull, the feed pull, both hosts. Data is inline from the committed Dec. 6 snapshot (8-4, through Nov. 27, 13 games). Sources are plain text.
- Verified: public page HTML equals the built embed byte for byte; renders at 390 and 1366.
- Rollback: `rollback-rev8.html` (fp `c7d310e3`, 14,561 chars). PATCH it back at the then-current revision with category ESSENTIAL.
- Refresh: the bowl game (Dec. 31) no longer updates the page on its own. Rebuild with `python automation/florida_stats.py --build-only`, then a data-only PATCH (shell fingerprint unchanged).
