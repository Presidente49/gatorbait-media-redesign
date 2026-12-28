# Magazine, ReliaQuest Bowl issue (built Dec. 28, 2026, not live yet)

Build: `MAG_VARIANT=rulebook node sports-live/build-magazine.mjs`. QA: `node deploy/magazine-20261228/qa.mjs <outdir>`.

- New `game` section (matchup table, who is out, link to the preview). The Christmas poem and the college sports bill are out of this issue; the renderer now treats `poem`, `bill` and `game` as optional.
- Buddy Martin's New Year column leads the columns; Franz Beard's "To be, or not to be" follows.

Before it goes live, in `sports-live/magazine-issue-rulebook.json`:

1. `cover.image`: swap in the final art (now a Chris Spears stand-in). Change the cover preload in the loader to match.
2. `game.url`: the preview post must be published first (Wix draft `74b34882-fcf9-4e58-9729-8f05ad9fbd43`).

Live objects: loader embed `1dd74333` (rev 218 on Dec. 28, bundle commit `38a55b3f`), homepage card embed `7ca45db7`, and the /magazine share tags.
Rollback: put the loader back on `38a55b3f33905559649f460542601c862f7f5e84`, and restore the Christmas card and share tags.
