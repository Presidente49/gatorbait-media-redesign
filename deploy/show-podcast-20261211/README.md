# Show page podcast section (Dec. 11, 2026)

Wix custom embed `cc6bc2c2-2211-4dd5-9315-030612a9138e` "GBM - Show Podcast Section v1" (BODY_END, ESSENTIAL, loadOnce false, 3,352 chars). Route-gated to `/the-buddy-martin-show`; inserts one "Listen to the podcast" section above "Watch and listen".

- Player: SoundCloud widget for user 8482146, the account behind the podcast RSS feed, so new episodes appear on their own. The RSS feed itself sends no CORS header for gatorbaitmedia.com, so the page cannot read it directly.
- Buttons: Apple Podcasts listing 1321645302 and the SoundCloud profile.
- Untouched: page title, SEO, welcome copy, YouTube embed, feed artwork, every other embed.
- Ordered by Brenden, Dec. 11 (relayed by Marlowe on PR #728; confirmed by Brenden before the build).
- Verified live signed out at 390 and 1366 px: section present, player loads, no horizontal scroll; the homepage is unaffected.
- Rollback: disable the embed.
