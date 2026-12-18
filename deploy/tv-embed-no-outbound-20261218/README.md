# TV media hub embed: no outside font host, Dec. 18, 2026

Embed `82c4ca83-98df-4f35-9972-7345a2a71755` (GBM - TV + News Images v9.1), HEAD, enabled, ESSENTIAL, loadOnce false, all pages, hub route-gated to /the-buddy-martin-show.

## Change
- Revision 42 to 43, in-place PATCH, category ESSENTIAL re-sent, no site publish.
- The three Barlow `@font-face` sources (400, 700, 800) moved from `presidente49.github.io/.../assets/weather/` to `cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@d91e58d7431bdb5d13bad894e9d7f09c67e07546/assets/weather/` (commit-pinned; woff2 bytes identical to main, compared with cmp). One `F` variable holds the base so the embed stays under 15,000 characters (14,867 before, 14,796 after).
- Nothing else changed: same script, same markup, same YouTube, YouTube Music and Apple Podcasts listing links.

## Kept (our own show listings)
- YouTube channel `@TheBuddyMartinShow` (channel UCtR8b1sKFuwaRjKy5BiXRvA) and its player (youtube-nocookie embed).
- Playlists `PLIekxRlp1omM` (Lowdown) and `PL1twZqsaZwxneDPF2RojFUTMXgr-OK41I` (Podcast): both resolve to our channel (feed channelId matches).
- Apple Podcasts show page id1321645302: title "The Buddy Martin Show - Podcast".
- Open item: Shorts playlist `PL1twZqsaZwxnM5F4xVYTJlia_-IIIHgKa` could not be re-confirmed today (playlist page title "undefined", RSS feed 404, not in the channel's public Playlists tab). It checked out on Oct. 20 (`deploy/broadcast-playlists-20261020/playlist-primary-check.json`). It was left in place; the Shorts box falls back to its YouTube link. Needs a look in YouTube Studio.

## Checks
- `node tools/check-no-outbound-links.mjs embed-after.html`: 0 findings.
- Script extracted and `node --check`: ok.
- Live page HTML (cache-busted) carries the new embed: decoded text equals `embed-after.html` byte for byte (sha256 d610f7149118ae76...).
- Firecrawl screenshots at 390x844 and 1366x900 render the show page. The hub is built and then hidden on this route by the show widget (see `deploy/podcast-page-20261217/README.md`, decision 1), so the page looks as before.
- Other embeds on the page still reference presidente49.github.io (recruiting JSON, breaking.json); not in scope for this object.

## Rollback
PATCH `embed-before.html` (revision 42 content) back at the then-current revision, category ESSENTIAL re-sent. `embed-before.html` equals the live revision 42 (14,867 characters).
