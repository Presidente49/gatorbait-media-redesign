# Year One: digital magazine prototype

Private prototype, Dec. 29, 2026. Cover plus three scenes of a digital magazine about Jon Sumrall's first Florida season. Not published, not on Wix, not linked from anywhere. It replaces the look of the 48-page print draft (PR 748), not its facts.

| Scene | What it does |
|---|---|
| Cover | One Chris Spears portrait, cut into layers. The lights come up, YEAR runs behind his cap, ONE sits in front. |
| Tallahassee | J'Vari Flowers owns the screen. The 26 passes behind him. "See the photo as shot" shows the untouched frame. |
| Austin | Franz Beard's exorcism column, word for word (`story.json`, checked against the live post Dec. 29). Body 19.5 px on phones, 21 px on desktop. |
| Season | Drag across 12 games: photo, score and record change. Auburn plays our show's pick. Rivalry-week show video below. |

Page turns: fly through the O in ONE; one orange brush stroke; stadium lights out and back on.

## Rules it follows
- Every cutout stays in its own photograph. No AI-made people, faces, motion or settings. The light banks, grain and paint are drawn in code.
- No Sept. 26 Ole Miss photo (standing hold). Ole Miss and Missouri are type-only pages.
- Barlow for words. Display lettering is drawn in `lettering.py`; it is not a font.
- Sound and video start only on a tap. Reduced motion gets straight cuts.

## Tool used
BiRefNet cutout model (MIT), run locally on onnxruntime. Nothing is uploaded. No motion library: the browser's Web Animations API does the work, so the reader downloads nothing extra. Motion 12.43 (MIT) and GSAP 3.15.1 (free, but its own license, not open source) were compared and not needed.

## Rebuild
Pictures, video and fonts are not in git. Originals are the Wix files named in the PR 748 photo manifest, saved as `hi/<KEY>.jpg`. Then, with an `out/img` folder:

    python3 cutouts.py SC-12@600,0,2600,2000 FSU-53@200,0,2500,1963 TEX-sack@380,0,1480,1333
    python3 plates.py hi cut out/img && python3 season.py hi out/img
    python3 lettering.py out/img && python3 extras.py out/img && python3 build.py out

`story-2.webp` (TEX-locker) and `game-raw.webp` (FSU-53) are plain resizes. The show clip is cut from "GatorBait Florida-FSU Cinematic Sizzle - Final Mix.mp4" (hosts only); the pick is 8.4 to 20.0 s of "Loren Meadows - Florida Auburn Predictions.mp4". Fonts are the latin woff2 files from `@fontsource/barlow` and `@fontsource/barlow-condensed` (OFL).

## To become the real reader
The current reader (`sports-live/src/magazine-rulebook.js`) lays out an issue JSON. The scenes here map to that contract: move the words, scores, credits and photo ids now in `template.html` and `year-one.js` into the issue JSON, and scope the CSS to the page root. That work is not done.
