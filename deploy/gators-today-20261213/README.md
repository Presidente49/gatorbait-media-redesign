# Gators today / Next game box, v2 (Dec. 13, 2026)

Wix custom embed `3d82f3f3-9327-402c-9650-e273968c4a44` ("GBM - Gators Today v1"), HEAD, ESSENTIAL, homepage only.

Brenden, Dec. 13: the box showed the Dec. 31 ReliaQuest Bowl with a time and no date, so it read as a game today. Rule from now on:

- A day with a Florida game in any sport: title "Gators today", show that day's games (ET) with live scores.
- Any other day: title "Next game" and always show the full date with the time, for example "Thu., Dec. 31 · 12:00 p.m. ET · ReliaQuest Bowl, Tampa". Never a time without a date.

How: scoreboard events are kept as "today" only when their ET date is today (or they are in progress). Later events from the scoreboards, plus the men's and women's basketball, baseball and softball team schedules, feed "Next game" (the earliest upcoming game across sports).

Rollback: re-PATCH the v1 HTML in `deploy/gators-today-20261212/embed.html` (branch `claude/social-loop-20261212`, PR #760).
