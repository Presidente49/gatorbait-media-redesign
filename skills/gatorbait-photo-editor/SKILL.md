---
name: gatorbait-photo-editor
description: Pick and crop GatorBait photos. Use before any story cover, film or Magazine page, thumbnail, email or graphic that shows a photo, and to fix photos that are repeated, loose or badly cropped.
---

# GatorBait photo editor

Brenden, Jan. 1, 2027: "Just all old, same old pictures. Not cropped correctly. Too much headroom." We had been recycling about 15 photos while more than 600 full-size ones sat in the Wix media bin.

## Pick

1. Read the story first. Write what the photo has to show in one line.
2. Make a contact sheet: `python tools/photo-editor/sheet.py <game> <folder>`. Look at every frame, not the first good one. Games are listed in `library-2026.json`. New games: find the dated folder in Wix media and add it.
3. Choose the photo that **proves the words**. J'Vari Flowers had two interceptions, so show Flowers, name on his back, making one. "Is Philo the guy?" gets Philo with his hand on his chin.
4. Match the mood. A loss does not get a touchdown celebration.
5. Order of preference: face or eyes, then a name and number, then contact or a catch, then a crowd. Huddles, backs of linemen and wide field shots come last.
6. Never repeat a photo from the last eight covers or within one piece. Two frames from the same second count as one photo.

## Crop

Chris Spears shoots wide so we can crop. Crop.

- **The subject fills at least two thirds of the frame height.**
- **Headroom is about 10 percent.** More looks empty. Never cut a helmet or a chin, unless it is a deliberate eyes-only close-up.
- Cut out empty turf, sky, officials' backs, half people at the edges and ad boards when you can.
- Leave space on the side the player is looking or running toward.
- Cut at the waist or mid-thigh, never at a knee, ankle or wrist.
- Make a separate crop for each shape: square or tall for phones, wide for desktop. A square squeezed into a wide frame cuts heads off.
- Keep words, buttons and YouTube stamps off the face.
- At least 1,000 original pixels across after cropping. Never enlarge.
- `python tools/photo-editor/crop.py` prints a ready Wix link made from the full-size original.

## Limits

- This season only, unless the story is about the past.
- No Ole Miss photos from Sept. 26, 2026 as covers or thumbnails.
- Skip the "Hold for review" folder at Florida State.
- Never add, remove or repaint anyone or anything in a news photo. Cropping and light exposure work only.
- Credit every photo. Media-bin game folders are "Photo: Chris Spears, GatorBait Media." UAA photos follow `docs/PHOTO-ATTRIBUTION.md`.
- Name a player only when the number or name is readable and the roster agrees.

## Check

Look at the finished page at phone and desktop size. Ask: is this the best frame of that game, is it new, is anyone's head cut, is there dead space? Then show a contact sheet of the whole piece so repeats stand out.

## Where this came from

AP Mode rules (authentic approved photography, phone-readable), `tools/photo-look`, and ideas seen in free photo culling skills on GitHub: judge the moment and the eyes before sharpness, compare frames in a burst, and never touch the original. No outside code was installed.
