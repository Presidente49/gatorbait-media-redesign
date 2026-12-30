# Column covers

Covers built for a columnist's standing column: a game photo, the columnist's picture and the column's label on one 16:9 picture. The first one is Franz Beard's "Thoughts of the Day."

Brenden asked for it on Dec. 17, 2026: "Use a game photo as the cover, with Franz's profile picture and the Thoughts of the Day label on it, and make his profile picture just a little smaller than it is now. Look at the other Thoughts of the Day covers and the Thoughts of the Day templates in the Wix Media Manager, and build it to match them."

His rule from the same message comes first, on every story: "If the writer picked or suggested a cover image for a story, keep that image and just crop it to fit properly instead of replacing it." Check the writer's filing and email for a picture before you build one of these.

## What is on the cover

It is the house look from `docs/START-HERE.md` ("Brand look: gator scales on everything"), the same one as Franz's column graphic `category-franz-beard-blog.jpg`, with a game photo added:

- The brand gator-scale background, `assets/brand/gatorbait-background-gator-scales-1920x1080.jpg`. No flat navy.
- The game photo, sharp on the left. Its right and bottom edges fade into the scales.
- The GATORBAIT wordmark, top left, chrome and hot orange with the blue extrusion.
- The orange COLUMN tag, "FRANZ BEARD", and "THOUGHTS OF THE DAY" in chrome with "DAY" in hot orange, as on the Oct. 6 and Oct. 7 series covers. The date sits under it in AP style.
- Franz's picture in the glass panel, 598 x 646 on a 1600 x 900 canvas. On the column graphic the panel is 704 x 760, so this is 85% of that size, with the same framing.
- "gatorbaitmedia.com" bottom left.
- The photo credit under Franz's picture. Both photos on the Dec. 16 cover are Chris Spears's, so it reads "Photos by Chris Spears, GatorBait Media". If the game photo is someone else's, credit each one by name.

Type is Barlow Condensed and Barlow only. The chrome, the hot orange and the extrusion are the ones on `deploy/category-cards-20261205/card.html`.

## Where the front page cuts a cover

Measured on the live front page on Dec. 17, 2026. A cover is 16:9. Each box draws it with `object-fit: cover`, so anything wider or narrower than 16:9 loses part of the picture. The last column is what is left of a 1600 x 900 canvas.

| Box | Size | Shape | Anchor | What is left |
|---|---|---|---|---|
| Lead, phone | 367 x 206 | 16:9 | 50% 36% | all of it |
| Lead, desktop | 792 x 364 | 2.18:1 | 50% 36% | y 59 to 794 |
| "From the desk", desktop | 362 x 134 | 2.70:1 | center | y 154 to 746 |
| "From the desk", phone | 88 x 72 | 1.22:1 | center | x 250 to 1350 |
| List thumbnail | 128 x 72 desktop, 92 x 52 phone | 16:9 | center | all of it |
| Row card | 280 x 157 desktop, 259 x 146 phone | 16:9 | center | all of it |
| Story page top picture | full width | 16:9 | center | all of it |
| Share card on Facebook | 1.91:1 | 1.91:1 | center | y 31 to 869 |

So, on the 1600 x 900 canvas:

- The main player's head sits between y 165 and y 590, and between x 250 and x 900. It then shows whole in every box.
- Franz's face sits between x 1125 and x 1316, inside the narrow phone box.
- The title's baseline is at y 733, inside the 2.70:1 strip. The date row (y 754 to 785) is inside the desktop lead and wholly below the strip, so the strip drops it cleanly and never cuts through it.
- The wordmark (y 84 to 144) is inside the desktop lead and wholly above the strip.
- The site line (y 820 to 859) is below the desktop lead. Only the 16:9 boxes and the share card show it.
- The narrow phone box cuts the first letters of the title. At 88 x 72 the title is about 5 pixels tall and cannot be read either way; the two faces are what that box shows.

`render.cjs` checks the text rules, the fonts, the two photos and the brand background, and exits with an error if one is missing or broken. The player's head is yours to place with `--px`, `--py` and `--pw`, and `boxes_sim.py` shows the finished cover in each box.

## Naming the player

A Florida basketball player is named only when his number shows on the finished cover and ESPN's box score for that game lists the number once. If the label would cover the number, move or shrink the photo, or leave the name out of the alt text. Opponents are not named. Football players are not named when numbers are shared.

## How to build one

```
python3 deploy/column-covers/totd/make.py --photo /path/to/game-photo.jpg \
  --date "Dec. 16, 2026" --credit "Photos by Chris Spears, GatorBait Media" \
  --out /tmp/totd/card.html --px 0 --py -10 --pw 1017
node deploy/column-covers/totd/render.cjs /tmp/totd/card.html /tmp/totd/cover.png
python3 -c "from PIL import Image; Image.open('/tmp/totd/cover.png').convert('RGB').save('/tmp/totd/cover.jpg', quality=92, subsampling=0, optimize=True)"
python3 deploy/column-covers/totd/boxes_sim.py /tmp/totd/cover.jpg /tmp/totd/boxes.jpg
```

Look at `boxes.jpg` before the cover goes anywhere. Then commit the JPEG here, import it to Wix from the commit's raw URL, set both the cover image id and its URL on the post in one update with no email, and check the story page and the front page on a phone and on desktop. A post with explicit SEO tags needs its `og:image` and `twitter:image` changed in the same update. Change the credit line at the top of the story in the same update if the credit changed.

The game photo comes from the game the column is about, or the team's most recent game. No photograph runs as a cover twice, apart from a column cover that replaces a plain crop of the same frame on the same post.

## Franz's picture

`totd/franz-portrait-1400.jpg` is a 1400 x 933 copy of the Media Manager original `16b519_6ae19f7c44c049c799afd23871bb9fea~mv2.jpg` (3000 x 2000), the photo his column graphic is built from. Its file data credits Chris Spears Photography, with the description "Opening day of spring football for the Florida Gators" and the date March 17, 2022.

## Covers built

| File | Post | Game photo | Built |
|---|---|---|---|
| `totd-20261216-lloyd-franz-house-look-1920x1080.jpg` (1920 x 1080; SHA-256 starts `04cdb4aeb59006eb`) | Franz Beard, "Thoughts of the Day: December 16, 2026" (post `c74957e8`) | Photo by Chris Spears, GatorBait Media: Florida guard Alex Lloyd (4) with the ball against Georgia Tech, Florida 92, Georgia Tech 77, Kia Center, Orlando, Dec. 12, 2026. Frame 20 of 40 in the Media Manager folder "2026.12.12 Fla Bball vs Ga Tech", original `16b519_102f3f8faf3e4e298e4f53c63f6b2e7b~mv2.jpg` (2089 x 3000). No. 4 is Alex Lloyd in ESPN's box score for the game. Placed with `--px 0 --py -10 --pw 1017`. | Dec. 17, 2026. Franz's filing for the day held no picture and suggested none. It replaces a first cut from the same morning that put the label on flat navy (commit `9db19675`, Wix media `d3cfa5_feb8025219c245bab9a20a6f96ba48c6~mv2.jpg`), which broke the scales rule, and before that a plain 16:9 crop of the same frame (`deploy/cover-crops/totd-20261216-lloyd-georgia-tech-16x9.jpg`). |
