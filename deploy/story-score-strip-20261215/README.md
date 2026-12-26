# Story score strip: honest LIVE tag and dated kickoffs (Dec. 15, 2026): live rev 9

Embed `a689dfef-6bfb-4c1d-b02c-d918bf0dc78b` ("GBM - Story Light Header + Live Scores v1"), HEAD, category ESSENTIAL. It draws the dark score strip above every story.

## Problems (Dec. 15 public QC, finding 6)

- The orange tag always said LIVE, even with no game in progress.
- Upcoming games showed a time with no date. Florida's bowl game read "FLA · NEB 12:00 PM ET" 16 days before kickoff. The code cut the date off ESPN's "12/31 - 12:00 PM EST".

## Change (script only; the look is the same)

- The tag reads LIVE only while a listed game is in progress, otherwise SCORES. It starts as SCORES before the feed loads.
- An upcoming game shows its date unless it is today, in AP style in Eastern time, built from the event's own timestamp: "Dec. 31, noon ET", "Dec. 18, 8 p.m. ET", "10:15 p.m. ET" for a game today, "Dec. 27, time TBD" when ESPN has no time. If the timestamp cannot be read, the old text is used.
- Scores, finals, which games are listed, their order and the styling are untouched.

6,607 to 7,505 characters (limit 15,000).

## Files

- `live-r8.html`: the live body before the change (6,607 characters, FNV-1a 3940845260).
- `live-r9.html`: the live body after (7,505 characters, FNV-1a 4234961259).

## How it was checked

1. Eight sample games through the new code in Node with the clock fixed at 8:36 p.m. ET on Dec. 15: later today, Dec. 19 noon, Dec. 19 8 p.m., Jan. 1 3:30 p.m., a TBD time, an unreadable date, a game in progress and a final. All read as intended.
2. The patched code swapped into a live story page with local Chromium at 390 and 1366 px (both copies of the embed in the page were swapped): 19 games with dates, strip still 37 px tall, no script errors, no sideways scroll. The tag read LIVE with the Kennesaw State and Tulsa game in progress, and SCORES when the feed's live games were marked final for the test.
3. Guarded PATCH (revision, length, fingerprint; each anchor matched once; category re-sent), read-back equal to the tested file, then a live check at 390, 430 and 1366 px.

## Rollback

PATCH the embed back to `live-r8.html` with the current revision, re-sending category ESSENTIAL. No site publish is needed either way.

## Not changed

- The strip still lists football only (ESPN's FBS scoreboard), also above basketball stories. Making it follow the story's sport belongs with the sport-aware story kit change.
- When no game qualifies (no Florida game, nothing ranked, nothing in progress) the strip keeps its "Loading scores" text. That can happen after the bowls; fix it before then.
