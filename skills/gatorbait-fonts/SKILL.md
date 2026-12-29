---
name: gatorbait-fonts
description: GatorBait's font and lettering skill. Use before building or changing any page, cover, graphic, Magazine or email that carries text, and to audit type on live pages (faces, weights, sizes, line breaks, clipping, readability on a phone).
---

# GatorBait fonts

Owner direction, Dec. 23, 2026: Brenden asked for the font agent built from the most modern free design repos. This is that skill, saved in the repo so it is not lost again. `docs/START-HERE.md` and `docs/HOMEPAGE-BASELINE-LOCK.md` win where they differ. This skill reports and proposes; Jarvis makes every live change.

## Fixed

- Barlow family only: Barlow and Barlow Condensed. No third family, no serif. Fallback: Arial, sans-serif.
- Do not restyle the approved homepage without Brenden's explicit yes.
- Self-host or use commit-pinned font files. Load only the weights a page uses, four files at most.

## Roles

Starting values, taken from the section pages that went live Dec. 23. **Proposed as the sitewide standard; Brenden has not approved that rollout.**

| Role | Face and weight | Phone | Desktop | Line height | Tracking |
|---|---|---|---|---|---|
| Page name (one per page) | Barlow Condensed 800 | 92px and up, fitted to width | up to 150px | about 0.8 to 1 | -0.012 to -0.025em |
| Lead headline | Barlow 700 or 800 | 30px | up to 50px | 1.03 to 1.1 | -0.015 to -0.02em |
| Card headline | Barlow 700 | 18 to 20px | 19 to 22px | 1.1 to 1.2 | 0 |
| Story text | Barlow 400 | 16px | 17px | 1.62 to 1.68 | 0 |
| Summary | Barlow 500 | 17px | 17 to 19px | 1.35 to 1.45 | 0 |
| Label, byline, credit | Barlow 500 to 700 | 14px or more | 14 to 15px | 1.3 | 0 |

One role looks the same on every page. If two neighbors differ by only a pixel or two, make them one size. Use fewer sizes before adding a new one.

## Setting type

1. **Tracking follows size.** Tighten big type, leave text near zero, never tighten small type.
2. **Line height follows size.** Big type is tight. Story text is open. Wider columns need more.
3. **Story columns run 45 to 75 characters**, about 65 is best.
4. **Headlines:** `text-wrap: balance`. Story text: `text-wrap: pretty`. Break by hand only between phrases, and check every width.
5. **Light type on dark** gets a little more line height and one step more weight.
6. **Numbers that change or line up** (scores, stats, clocks) use `font-variant-numeric: tabular-nums`.
7. **Center what the eye sees.** Letters in a button or box often sit low even when the code says centered. Look at the picture, not the numbers.
8. **Sentence case.** No all-caps labels above every heading. Do not color one word of a headline.
9. **Keep zoom and phone text-size settings working.** Never block them.

## Lettering on covers and graphics

- Start with a real photo. If the headline already sits under the picture, the art may need no words.
- Few words, large. The art must read at 390px wide.
- Depth comes from light, bevel, layers and frosted glass over a real photo. No flat type cards.
- One effect carries the piece. If you notice the effect before the words, remove it.
- Letters never cover a face, and never touch or leave the edge. Check 16:9, square and 4:5 crops.

## Audit

1. Run `node tools/fonts/audit.mjs <files or folders>` on the source. It lists faces, weights and sizes, and fails on any face outside the Barlow family. A clean run is a floor, not proof.
2. Look at the live page at 390, 430 and 1366 px, 320 when relevant. Firecrawl scrape only; no browsers on live sites.
3. Check that Barlow is really showing. `assets/sitewide-type.css` forces wide Barlow with `!important`, and on Dec. 23 it widened and clipped Magazine headlines that passed local tests. Section pages avoid this with a shadow root.
4. Test the longest real headline, a missing font and enlarged text.
5. Report **PASS**, **FAIL** or **UNVERIFIED** per page, with the exact spot, a picture and the smallest fix.

## Sources

Rewritten for GatorBait from ideas in free, open-source projects, read Dec. 23, 2026. No code or files were copied.

- pbakaus/impeccable at `e5dff61`, "typeset" (Apache 2.0): roles, measure, line breaks, optical alignment, design look plus mechanical scan.
- Leonxlnx/taste-skill at `bada7b7` (MIT): at most two faces and four font files, few heading sizes, sentence case.
- emilkowalski/skill at `82d613b` (MIT): tracking and line height by size, tabular numbers.
- nextlevelbuilder/ui-ux-pro-max-skill at `dfb47a4` (MIT): lists Barlow Condensed with Barlow as its sports pairing.

To refresh, re-read those projects and update this file by pull request. Do not install them as plugins.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.
