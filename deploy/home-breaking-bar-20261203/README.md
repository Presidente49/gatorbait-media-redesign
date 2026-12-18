# Homepage breaking news bar (Dec. 3, 2026)

Brenden, Dec. 3: "I think we need a breaking news bar somewhere in the homepage."

- **What it is:** a slim orange bar under the homepage header: a navy "BREAKING" tag, the headline, and an arrow. The whole bar links to the story. Homepage only (`/`); every other page is untouched.
- **Embed:** "GBM - Homepage Breaking News Bar v1", BODY_END, ESSENTIAL, `loadOnce: false`; source `embed.html` here (about 3.4 KB, well under the 15,000-character cap).
- **Data:** `sports-live/breaking.json` on main, fetched from the commit-pinned jsDelivr copy (Dec. 18: no outside host). Each time `breaking.json` changes, commit it, then re-pin the `SRC` commit hash in the live embed (revision-checked PATCH, ESSENTIAL). The bar shows only while `active` is `true` and the time is before `expires`. With `active: false`, an expired date or a fetch failure, there is no bar and no gap.
- **Running it:** when a real breaking story publishes, set `headline`, `url` (must be a gatorbaitmedia.com https link), `postedAt` and `expires` (normally 12 to 24 hours out) and `active: true`; commit to main. To hide it sooner, set `active: false`.
- **Checks (dry run, then live):** 390 and 430 px phone (two-line clamp, 58 px tall, under the navy header, no sideways scroll); 1024, 1366 and 1920 px desktop (one line, 47 px, right under the header rule).
- **Rollback:** disable or delete the embed; or set `active: false` in `breaking.json`.
