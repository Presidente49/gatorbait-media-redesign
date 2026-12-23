# Women's basketball stats, Dec. 23, 2026

The stats box said 1-0 through Nov. 2 because the file was typed by hand once and never again. Now `tools/sport-hub/fetch-uf-wbb-stats.mjs` reads UF's official PDF, refuses it unless players, games and totals add up, and `.github/workflows/uf-wbb-stats.yml` runs it every hour. The page re-reads the file on every load.

Embed `57a3da8f-d1b6-4f7d-87b8-4d6d16472c52` r5 loads this bundle: current numbers baked in, no empty "Box scores" line, ampersands read right in headlines.
Rollback pin: `00a789d2226dd00c172db9a2bf37950fed0e0987/deploy/roster-photos-20261223/sport-hub-womens-basketball.js`. Keep branch `claude/wbb-stats-auto-20261223`.
