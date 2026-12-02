# Florida vs. Duke game-day set (Dec. 1, 2026)

- `pregame-cover.html`, `feed.html`, `story.html` render to the three PNGs.
- `final-score-template.html` takes `?data=<JSON>` or loose params; `render.js` renders both final sizes.
- `sample-final.json` holds fake scores (SAMPLE tag is added by render.js only).

Re-render:
```
node render-pregame.js          # all three, or: node render-pregame.js feed
node render.js game.json [outDir]
```
Needs Playwright Chromium (`NODE_PATH=$(npm root -g)` if not local).

Fonts: Barlow and Barlow Condensed only, loaded from `fonts/` via `gameday.css` (no network). Keep `fonts/` and `gameday.css` beside the HTML files.
