# Portal Board learning loop

Brenden, Dec. 22: "We should be always recursive learning loops engaged."

- **Object:** the Portal Board (preview in deploy/portal-board-20261222/; not live yet). The live portal tracker on /recruiting#portal is the current version.
- **Number:** GA4 views of /recruiting and engagement time, 7 days before deploy vs 7 days after; phone first.
- **Speed guard:** no images; markup, CSS and script about 31 KB (8 KB compressed) without fonts, which the live page already loads. Fail if /recruiting visibly loads slower.
- **Pass:** engagement time on /recruiting up 15% or more and no overflow at 320/390/430.
- **Fail, then change one thing:** (1) move the field above the countdown, (2) shorter card list behind "Show all", (3) restore the plain table.
- **Data freshness:** counts must match recruiting/portal.json and FloridaGators.com at each check; daily from Jan. 4 to Jan. 13.
- **Still open:** competitor boards not yet compared (247Sports blocked the read on Dec. 22).

## Log
- Dec. 22: built. Feedback applied the same day: position table replaced by a field view ("a cooler way to represent that"), tap a position to filter.
