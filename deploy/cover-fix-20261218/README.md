# Cover fixes, Dec. 18, 2026 (copy desk worker for Jarvis)

Two in-place cover swaps (`UPDATE` then `UPDATE_PUBLISH`; no new email, `firstPublishedDate` unchanged, text and excerpt identical before and after).

| Post | Before | After |
| --- | --- | --- |
| Loren Meadows, Norfolk State recap `b4150db5-9112-4763-80f9-7fe36b27fefc` | `ae876a_5f2353d7814a448e8d14394f58d30ee2~mv2.jpg` (1920x1080), Dec. 14 Bethune-Cookman postgame press-conference frame, same photo as `923a97cf` | `d3cfa5_8975f6d2564a40648571d04475d054cb~mv2.jpg` (2000x1125 crop of the official Florida Athletics photo of Skye Owen, No. 5, from the Dec. 17 Norfolk State game; credit "Photo courtesy of the University of Florida (UAA)") |
| Franz Beard, VyStar column `cc8778e0-4951-4207-8bcc-449b1ae7ea0e` | `ae876a_3a09e06479b24def83c4a1c8df3f9f60~mv2.jpg` (2656x3984 portrait, Alex Lloyd No. 4); a 16:9 crop landed on the chin | `d3cfa5_f9e2990934d145c4a0872025c8cbe4a6~mv2.jpg` (2177x1224 crop of Chris Spears frame "(34 of 40)", Urban Klavzar No. 7, Georgia Tech game Dec. 12; head room above the hair) |

Files here: the two derivatives (`*-16x9.jpg`). Originals: Spears frame in the Media Manager folder "2026.12.12 Fla Bball vs Ga Tech"; the Owen photo from floridagators.com gallery 10905 (Dec. 17 Norfolk State), imported through the Media Manager as `d3cfa5_622cd531106f48358a799099cbc48551~mv2.jpg` (2000x1333).

Rollback: PATCH the draft `media` back to the "Before" id (id, url, width, height, altText) with `UPDATE`, then `UPDATE_PUBLISH`.

Known limit: the Owen frame has the subject at the left edge; 16:9 card, post and Latest crops keep her head and the ball, but 1:1 and 4:5 center crops clip her left shoulder and head. A more centered Norfolk State frame would fix that.

## Follow-ups, Dec. 18 (later)

In-place `UPDATE` then `UPDATE_PUBLISH`, no new email; title, excerpt, categories, tags, slug and `firstPublishedDate` read back identical.

- `b4150db5` (Loren) and `cc8778e0` (Franz): SEO title and meta description set in the draft's `seoData.tags` (title tag 54 and 55 chars; descriptions 151 and 147 chars). Live pages checked cache-busted: `<title>` and `description` show the new text. Loren's duplicate "By Loren Meadows ..." line removed (body 8 to 7 paragraphs, 82 characters fewer, nothing else changed).
- `713cc5c7` (Buddy, Philo column): cover was a 480 x 349 portrait. Now the Chris Spears Vanderbilt frame of Aaron Philo (No. 12) throwing, 3000 x 1767, existing media id `ae876a_6b7c999869e44c6bbab329e3e6511df1~mv2.jpg` (not among the newest 45 covers). Rollback: media back to `ae876a_cd04b122e8724beaabf467a7451b574e~mv2.jpg`, 480 x 349, original alt text.
- GatorBait News category `bfa28fde-175f-4fb1-ae7e-fad7a0e50527`: `coverImage` set to Chris Spears frame `d3cfa5_886c22d32224408e933692539abaa54c~mv2.jpg` (3000 x 1687, team huddle, Oct. 10 game per file name). Category page og:image and twitter:image now use it. Rollback: PATCH category without `coverImage`.
- Not changed: Loren's cover (the Owen frame is the only Norfolk State frame in the Media Manager; the floridagators.com gallery could not be fetched from this session, so no centered frame was found; the blog API has no focal-point field), `fba54203`, `f1876c52`, `132684db`.
