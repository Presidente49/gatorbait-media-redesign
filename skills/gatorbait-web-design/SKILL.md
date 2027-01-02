---
name: gatorbait-web-design
description: The GatorBait web design team's playbook. Use to design, redesign, critique or polish any page on the site. Runs a maker and a separate critic who sees only screenshots.
---

# GatorBait web design team

| Seat | Job |
|---|---|
| `gatorbait-web-designer` | Direction, layout, build, phone feel and motion |
| `gatorbait-photo-editor` | Picks and crops the real photo, makes clean cutouts |
| `gatorbait-font-desk` | Type, sizes, line breaks |
| `gatorbait-web-critic` | Judges screenshots only. Never sees the code or the designer's reasons |

Jarvis decides and is the only one who publishes.

## Steps

1. **Direct.** One sentence: what the reader came for, and the one thing they should remember. Pick one signature idea, use it once or twice on a page, and keep everything else calm.
2. **Build** with real stories, real photos and real numbers. Plan the phone first.
3. **Break it.** Swap in the longest real headline, a missing photo and a one-word title. Check 320, 360, 390, 768, 1024 and 1440 px for sideways scroll and cut-off words.
4. **Critique.** Send the critic screenshots only, at 390 and 1440 px. It scores first impression, photos, type, rhythm, phone comfort and "would you know it is GatorBait with the logo covered?"
5. **Fix the worst three and shoot again.** Two rounds, then Brenden sees it. Every fix gets looked at, because fixes cause new faults.

## Checks that catch most faults

- Text contrast 4.5 to 1 or better. Reading text 18 px or larger, 60 to 75 characters a line.
- Tap targets 44 px or taller. Form text 16 px or larger so phones do not zoom in.
- Hover effects only on devices with a mouse. Every tap shows a response.
- First screens use `svh`, never `vh`. Never turn off pinch zoom.
- More space above a heading than below it. Tight groups, wide gaps between groups.
- One planned motion per page at most. Honor reduced motion. No layout jump while loading.
- Nothing floats over the words.
- The photo matches the story: no celebration beside a loss.
- A stat block has one point. Lead with one number; never a grid of equal numbers.

## Brenden's taste, which beats any outside advice

No stripes or slanted edges. No everything-in-a-rounded-card. No fades over photos. No ghosted or repeated photos. No big plain buttons, no small text in a big box, no empty space with no job. Barlow family only. UF blue `#0021A5` in solid fields; orange `#FA4616` as a small accent only. This-season players, cropped tight.

## Where this came from

Rules were adapted in our own words, text only. No outside scripts, hooks or plugins are installed. Checked Jan. 2, 2027.

- Anthropic `frontend-design` (already installed, current): direction and avoiding generic looks.
- Impeccable by Paul Bakaus, Apache-2.0, commit `a4c4862`: critique scoring and the quality floor.
- Taste Skill by Leonxlnx, MIT, commit `033b4aa`: photo-led openings and studying peers.
- Emil Kowalski's skills, MIT, commit `f5ea3bc`: phone feel and worst-case testing.
