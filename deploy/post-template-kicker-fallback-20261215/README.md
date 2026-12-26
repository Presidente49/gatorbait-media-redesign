# Story label fallback: "Florida Gators" (Dec. 15, 2026): live rev 32

Embed `14a887e3-38ea-4258-ae0b-7d19cf9feead` ("GBM - Post template v1"), HEAD, category ESSENTIAL.

## Problem

Found in the Dec. 15 public QC. The template picks the label above a story's headline from keywords in the page address (Recruiting, Basketball, Column, Game story and so on). A story that matches none got the fallback "Gators Football". That was wrong on basketball stories whose addresses carry no sport word ("Orlando Magic: No. 9 Gators pull away from Georgia Tech"), on the women's basketball dismissal statement and on the holiday sale post.

## Change

The fallback text only, in its two places:

- CSS default: `content:?gbm-kicker,"Gators Football")` becomes `content:?gbm-kicker,"Florida Gators")`
- Script default: `var t="Gators Football",n=` becomes `var t="Florida Gators",n=`

Keyword labels and the columnist rule are untouched. 14,987 to 14,985 characters (limit 15,000).

## Files

- `live-r31.html`: the live rev 31 body as read on Dec. 15 before the change (14,987 characters, FNV-1a 2487944924). The repo did not hold this revision.
- `live-r32.html`: the live rev 32 body (14,985 characters, FNV-1a 2385857462).

## How it was checked

Pre-test with local Chromium: the patched code swapped into live story pages before the write. Story pages carry the template twice (an inline copy and a copy inside the page data), so both were swapped. Then a guarded PATCH (revision, length and fingerprint; each anchor matched once; category re-sent) with read-back, and a live check at 390, 430 and 1366 px.

| Story | Before | After |
| --- | --- | --- |
| Weathersby statement | Gators Football | Florida Gators |
| Georgia Tech basketball | Gators Football | Florida Gators |
| Recruiting Notebook | Recruiting | Recruiting |
| Buddy Martin column | Column | Column |
| Women's basketball recap | Basketball | Basketball |

## Show posts read "Live show", not "Column" (9:04 p.m. ET, Dec. 15): live rev 33

"buddy-martin" in a page address maps to Column, so every Buddy Martin Show post ("LIVE NOW: The Buddy Martin Show", `live-now-the-buddy-martin-show-4`) carried the Column label. The first rule in the list was a one-off for a single October show post (`/whatchamacallit/` to "Tonight"). It is now `/martin-show/` to "Live show". Being first, it wins over the Column rule for show posts only.

- `live-r33.html`: the live rev 33 body (14,983 characters, FNV-1a 2893781876). `live-r32.html` is its rollback.
- Pre-test with both copies of the template swapped (the copy inside the page data escapes every slash, so the rule appears there as `[\/whatchamacallit\/,...`): tonight's show post and the Dec. 3 guest show post read "Live show"; two Buddy Martin columns still read "Column"; the Recruiting Notebook reads "Recruiting"; the Weathersby statement reads "Florida Gators".
- The October post the old rule covered is itself a show post and now reads "Live show".

## Rollback

PATCH the embed back to `live-r32.html` (or `live-r31.html` to undo both changes) with the current revision, re-sending category ESSENTIAL. No site publish is needed either way.

## Follow-up

Address keywords will never cover every story. The story kit (`sports-live/src/story-kit.js`) has the room to set the label from the post's category; that is the durable fix and belongs with the sport-aware story kit change.
