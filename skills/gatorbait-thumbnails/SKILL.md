---
name: gatorbait-thumbnails
description: Make GatorBait thumbnails and covers (YouTube, show posts, story covers, vertical video) from a real photo, five words or fewer, with built-in checks. Use for any request to make, fix or review a thumbnail.
---

# GatorBait thumbnails

Based on five thumbnails Brenden sent Dec. 23, 2026 ("analyze these thumbnails and then make a skill on make them"). `docs/START-HERE.md` and `skills/gatorbait-fonts/SKILL.md` win where they conflict.

## What the five taught us

Judged at 168 px and 120 px wide, close to the size people see in a video list.

| Thumbnail | Keep | Leave out |
|---|---|---|
| Never Seen the Swamp | Best words: four, huge, white on dark, with a matchup plate. Reads at 120 px. | No person or real place. Good for a show board, weak for a news story. |
| Back to Fundamentals (wide) | Best picture plan: one player on the right, blurred crowd, words on the left, one orange line. | Four small text lines vanish. Smoke and sparks compete with the words. |
| Back to Fundamentals (tall) | Recomposed for a phone, not cropped from the wide one. | Same small text. |
| Death Valley? | One real scene and a question that makes you want the answer. | Serif type is off brand. Hands run behind the words. |
| "Oklahoma Has Never Seen the Swamp" | A quote with a name on it. | Three lines, and an empty slab fills a third of the frame. The four-word version says it better. |

**The recipe:** the person from "Back to Fundamentals", the word count of "Never Seen the Swamp", the curiosity of "Death Valley?".

## Rules

1. **One idea, five words or fewer.** Two lines at most. Do not repeat the story headline; add to it.
2. **One real person or place.** Chris Spears first. Player on the right, looking or moving toward the words when the photo allows. Never flip a photo to get that.
3. **White, plus one orange line.** Orange goes on the word that matters. Barlow Condensed 800 only.
4. **One plate at most,** four words: the matchup, score or show name. Nothing else but the wordmark and photo credit.
5. **Words never touch a face.** Set `face` in the spec and the tool checks it.
6. **Real depth only.** A dark blue fade, the scale background and letter shadow. No smoke, sparks, lens flares or fake stadiums.
7. **Never change a person.** No generated or retouched face, body, uniform or number.
8. **Wide and tall are separate layouts.** Set the crop for each.
9. **Facts first.** Check team, opponent, score and date on ESPN or FloridaGators.com. A quote needs its source and speaker.
10. **Stay clear of YouTube's stamps.** The video length covers the bottom right corner and a progress bar runs along the bottom. No words or credit there. The tool checks it.
11. **Different from the last eight covers.** Same photo with a new crop still counts as a repeat.

## Depth standard (Brenden, Jan. 1, 2027: "There is no depth shadow anything")

Lettered covers need four real layers: the blurred real photo in Gator blue, solid 3D letters (face, 26-step side, soft shadow), the person cut out in front, and the person's own cast shadow. Recipe: `marketing/covers/20270101-depth/render.js`.

- The backdrop is another photo from the same game. Blurring the player's own photo leaves a ghost of them behind the words.
- Keep every word between 16% and 84% of the width. The front-page list crops to about 1.22:1 and cuts anything wider.
- A cutout that ends at the photo's edge must sit on the cover's edge.
- Letter spacing is slightly open, +0.018em ("Watch the title letter spacing," Brenden, Jan. 2, 2027). Never tighten it below zero: the 3D sides fill the gaps and letters collide. Shrink the type to fit instead.
- Vary side, scale and color. Leave some covers as clean photos with no words.

## Photo limits

- No photo from Florida at or against Ole Miss, Sept. 26, 2026. The tool refuses it.
- Use another school's photo or logo only with cleared rights and its credit.
- No podium shots. Use the newest game photo that fits.

## Pick a layout

| Layout | Use for |
|---|---|
| `person` | News, analysis, columns, most show posts. The default. |
| `scene` | Stadium, crowd and place stories. |
| `board` | Live show matchups with no fitting photo. Not two in a row. |

If a clean photo alone tells the story, use the photo with no words. That is still the first choice for news covers.

## Make one

1. Write a spec beside the photo. Copy `tools/thumbnails/examples/bowl-sample.json`.
2. `face` is left, top, right, bottom of the face as fractions of the photo. `zoom`, `x` and `y` set the crop for `wide` and `tall`.
3. Run `node tools/thumbnails/make.mjs <spec.json> <output folder>`.
4. It writes `-wide.jpg` (1920x1080), `-tall.jpg` (1080x1920) and `-small.png`, and prints PASS or FAIL.
5. **Look at `-small.png` first.** PASS covers word count, credit, letter size, edges and the face box. It cannot judge the photo, the facts or the taste.

An optional `cutout` (a transparent PNG with the same crop as the photo) puts the player in front of the words. It must be cut from the same real photo.

## Before it ships

- Someone other than the maker checks it.
- Check 16:9, 1:1 and 4:5 crops for story covers.
- Record photo file, credit, game date and spec in the #34 receipt.
- After a week, compare click rate with the show's usual rate and add what it taught us here. One result is a hint, not a rule.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.

## Outside thumbnail agents, checked Jan. 1, 2027

Looked at ten free ones on GitHub and read `ArnavPuri/designskills` (29 design skills) closely. Not adopted: shocked faces, glow rings, emojis, outlined text and image generators are the template look Brenden rejects. Kept one idea: rule 10. It caught our own photo credit sitting under the time stamp.
