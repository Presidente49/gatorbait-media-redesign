# Show page podcast section (Dec. 11, 2026)

Wix custom embed `cc6bc2c2-2211-4dd5-9315-030612a9138e`, now "GBM - Show Podcast Section v2 (dated list + SEO)" (BODY_END, ESSENTIAL, loadOnce false, ~13.2k chars). Route-gated to `/the-buddy-martin-show`; sits above "Watch and listen".

- List: every episode, dated (AP style), newest first, with search, year, From/To date range and sort filters, 25 at a time, inline play. Data: Cloudflare Worker `podcast-feed` (source in `worker/`) reads the show's SoundCloud RSS, so new and backfilled episodes appear on their own. If the Worker is down the section falls back to the SoundCloud player.
- Buttons: Apple Podcasts (listing 1321645302), SoundCloud, YouTube. Holiday offer line shows through Dec. 31 only, then a plain join line.
- SEO set by the embed: title "The Buddy Martin Show | Florida Gators Podcast & Live Show"; description and social title/description to match; PodcastSeries JSON-LD (latest 20 episodes with audio, duration, date) and BreadcrumbList. The page's own bundle resets the title once, so the embed re-applies it. The Wix SEO panel itself can only be edited in the Editor.
- Untouched: welcome copy, YouTube embed, feed artwork, every other embed.
- Verified live signed out at 390 and 1366 px.
- Rollback: disable the embed (the show page's own sections remain).

## Dec. 12 design pass (embed rev 4, 14,495 chars)

Brenden: the section felt clunky; add an Apple Podcasts subscribe button. Same data, Worker and SEO; new layout. Subscribe on Apple Podcasts, SoundCloud and YouTube buttons sit at the top; year dropdown became scrollable year chips; date range and sort sit behind a Dates button; episode rows are compact (date and length above the title, round play button). On a phone the section is about a third shorter (4,466 to 2,938 px). Rollback: PATCH embed cc6bc2c2 back to the rev 3 html (git history of embed.html on main, commit before this one). Note: the feed's years are 2026, 2023, 2022, 2020, 2019, 2018 and 2017 only (the SoundCloud RSS has no episodes for 2021, 2024 or 2025); that is the source, not the page.
