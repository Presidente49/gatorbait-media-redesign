# Show Live Strip, no ESPN fetch, Dec. 18, 2026

Embed `79372d76-8460-47bc-83c4-bd025e3a8c7f` (GBM - Show Live Strip v1, HEAD, enabled, ESSENTIAL, all pages).

- **Change:** removed the live-score chip code (fetch of the ESPN scoreboard header JSON every 60 seconds, painted into the header ticker). Nothing else changed. Rev 12 to rev 13, 8,537 to 6,205 characters, fingerprint (djb2) `8c3a0a88` to `bf92a614`. No site publish.
- **Why not re-feed it:** a commit-pinned data file is not live, so a chip fed from it would show stale scores. Gap: an on-site live score feed.
- **Files:** `rollback-rev12.html` (live before), `new-rev13.html` (live after; byte-identical to the rendered embed on the live site).
- **Rollback:** PATCH the embed at the then-current revision with `rollback-rev12.html`, category ESSENTIAL re-sent from that GET.
