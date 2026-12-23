# Recruiting tracker, Dec. 23, 2026 data

`recruiting-tracker.js` is the live type-fixes bundle (`deploy/type-fixes-20261223/recruiting-tracker.js` at `7cc82333`) with only the built-in recruit and portal snapshots and the build id replaced. The page paints this snapshot when the JSON feed takes longer than 400 ms, so it has to carry current data.

Rollback: point embed 334a3a8d back at the `7cc82333` file.
