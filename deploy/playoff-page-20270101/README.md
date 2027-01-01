# College Football Playoff page

Brenden, Jan. 1, 2027: "Run the scores from today, you can have a cfb page with brackets." Then: "Add today's news," and "There is no depth, shadow, anything" about title graphics.

- Page: `/post/college-football-playoff-bracket-scores`. It is a normal Wix story, so it has its own address and search text. `sports-live/playoff-page.js` draws live scores and the bracket above the words and hides the cover on that page only.
- Data: ESPN's public scoreboard, read in the reader's browser. Every 20 seconds while a game is on, every 10 minutes otherwise.
- If ESPN fails, the cover and the written scores still show.
- Rollback: disable the page's Wix embed. The story stays.

## Title lettering with depth

`marketing/covers/franz-fourth-and-one-v2.jpg` and `cfp-bracket-v2.jpg` set the standard:

- Barlow Condensed 800, slanted 7 degrees, tight tracking.
- A solid side on every letter (26 steps, lit blue to dark blue), one light source from the upper left, and a soft shadow on what is behind.
- The person stands in front and casts a shadow too. Never cover a letter the reader needs.
- Blue grade on the real photo behind. No fake blurred backdrop.
- The photo shows what the story is about. The first cover had a touchdown celebration on a story about a failed fourth down.
- Keep the words inside the middle 1,125 pixels when there is no person, so square list thumbnails show them whole.
- Do not touch the person: no color changes to face, cap or clothes.
