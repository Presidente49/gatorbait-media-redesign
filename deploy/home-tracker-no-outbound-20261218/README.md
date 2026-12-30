# Home Game Tracker v1 (embed 877bdac7), outside links removed, Dec. 18, 2026

- Object: custom embed `877bdac7-5f59-42c1-b5aa-00f6d41a2d84`, HEAD, ESSENTIAL, **disabled** (stays disabled).
- Change: rev 4 to rev 5. Removed the ESPN API fetch (`U` now empty, `load()` returns early) and the Varsity Network "Listen live" anchor. The own-site "Open the Game Center" link remains.
- Rollback: PATCH rev 5 with `before-rev4.html` (sha256 d7f724358f82bdc2df841882a5cd4f04298428170fff6b33eec6c0a773b1659a), category ESSENTIAL. Do not re-enable it; the code expired Oct. 4, 2026.
- Guard: `node tools/check-no-outbound-links.mjs after.html` reports 0 findings.
