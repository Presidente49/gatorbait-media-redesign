# Podcast section embed: outside links removed (Dec. 18, 2026)

Object: `cc6bc2c2-2211-4dd5-9315-030612a9138e` GBM - Show Podcast Section v2, BODY_END, enabled. Rev 6 (14,530 chars, djb2 91fef1e1) to rev 7 (14,084 chars, djb2 e1254f47). PATCH at the current revision, ESSENTIAL re-sent, no site publish.

## Removed
- SoundCloud player iframe fallback (`w.soundcloud.com`, `api.soundcloud.com`): the Worker-down fallback is now text plus our Apple Podcasts and SoundCloud profile links.
- RSS `webFeed` (`feeds.soundcloud.com/...sounds.rss`) from the PodcastSeries JSON-LD.
- Per-episode `soundcloud.com/...` url in PodcastEpisode JSON-LD (now the show page).
- Unused iframe CSS.

## Kept
Apple Podcasts, SoundCloud profile and @TheBuddyMartinShow YouTube links (our podcast listings); schema.org JSON-LD context (not a link).

## Needs a decision (not done)
The episode list still loads `episodes.json` from our own Worker on workers.dev, and the play button streams our episode mp3s from SoundCloud's CDN (`feeds.soundcloud.com/stream`). Moving the Worker under a gatorbaitmedia.com route is a Cloudflare route/DNS change. Hosting the audio on our site is a separate build.

## Rollback
PATCH `cc6bc2c2` with `cc6bc2c2-rev6-before.html` at the then-current revision, category ESSENTIAL. `cc6bc2c2-rev7-after.html` is what is live.
