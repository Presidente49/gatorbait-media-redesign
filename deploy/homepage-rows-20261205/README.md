# Front page story rows on the scales background (Dec. 5, 2026)

Brenden's phone photo, Dec. 5: story headlines below the lead cards were dark navy on the navy scales background (contrast about 1.1:1). Cause: my Dec. 3 embed `0195e3af` ("GBM - Homepage Brand Background v1") put the scales on `body` and removed the module's light panel but whitened only two headings.

- Live: embed `0195e3af` rev 1 to rev 2, CSS appended (`rows.css`): compact rows become glass cards with white headlines and light bylines; desktop feature rows get the same; "All stories" is white; phone headlines 22px; the stray white rule inside each row is gone. White lead cards on phones and every other module are untouched.
- Guard used: rev 1, FNV-1a 3320024804 (1,020 chars). After: 3,841 chars, FNV 3804174786.
- Rollback: PATCH the embed with `rollback/embed-0195e3af-rev1.html` as `embedData.html` (HEAD, ESSENTIAL, enabled, loadOnce false), resending the current revision.
