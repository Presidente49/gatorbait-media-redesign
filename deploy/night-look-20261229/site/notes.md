# GatorBait "Night" demo, Dec. 29, 2026

**The idea:** bring back the near-black glass look from Oct. 19, run it on every page, and let the photo you tap grow into the story.

Private demo. Nothing was published or changed on Wix, GitHub or anywhere else.

## What is real and what is simulated

| File | What it is |
|---|---|
| `demo.html` | Self-contained phone demo, 3.3 MB. Real headlines, short public openings, real photos. |
| `demo.mp4` | 15-second recording of `demo.html`. |
| `wix-flow.mp4` | The **real** live site with the layer added in my own test browser. Waits are trimmed, speed is not changed. |
| `wix-front.png`, `wix-story.png` | Real live pages with the layer added. |
| `layer/night.css`, `layer/night.js` | The code that would run on Wix. |

Simulated in `demo.html` only:
- Page loads happen inside one file. They use the same motion as the live test, but they are faster: real pages took about 0.25 to 0.9 seconds to start.
- Header, menu, portal, show, Magazine, roster and All Access pages are short stand-ins. On Wix the real pages stay and are recolored.
- The lead is the bowl story. On the live site the newest story leads.
- Buttons for the full story, joining, the store and sign-in open the live site.

## Where each part came from

| Part | Best existing piece | What improved |
|---|---|---|
| Overall look | Oct. 19 black glass homepage | Picked over the Swamp Night look book because Brenden approved it. Kept near-black; blue and orange are only accents. |
| Lead | Swamp Night, direction 03 | Photo at full strength, short headline on glass, no dark fade. |
| Score and next game | Bowl tracker plus the Broadcast score bug | Two cards became one. No dead space. |
| Section pages | `deploy/section-pages-v1` | Same frosted header, darker, no late jump. |
| Story page | Story front v1 | Photo first, larger type, dark page, thin reading-progress line. |
| Show | Live show page and Brenden's own covers | Covers untouched. |
| Magazine | Dec. 24 cover and contents | Cover shown whole. |
| Footer | Footer v16 links | Same links, dark cards. |
| Menu | Navigation v2 | Same links, plus a five-button bar at the thumb. |

## How it goes on Wix

One HEAD embed loads two hosted files (pinned version). Together they are 40 KB, about 13 KB compressed. The files are too big to paste into one Wix embed (15,000-character limit).

**Undo:** switch that one embed off. For one browser only, add `?gbn=off` to any address; `?gbn=on` brings it back. Tested: the front page returned as it is today.

| Piece | Existing embed | Replace or extend |
|---|---|---|
| Page-to-page motion | `e795bd67` page transition | Takes over. The old one stays idle and resumes when the layer is off. |
| Front page top | `622d8ece` home code | Extends. Hides the old lead and list. |
| Header and menu | `7fee4de6`, `efdd45eb` | Recolors only. |
| Story page | `ed872869`, `a5452619` | Recolors; new photo on top. |
| Story sale bar | `#gbm-hbar` | Hidden, because it collided with the bottom bar. |
| Section pages | `53e15504`, `602fb362` | Recolors only. |
| Footer | `f8b950c9` | Recolors; adds room for the bottom bar. |
| Show, Magazine, plans, sign-in | Wix and existing embeds | Recolors only. |

If approved, the old theme shell (`c66d5b7f`), story sale card (`ded7c5e3`) and `e795bd67` are candidates to retire later. Prove each one separately. Until then this adds one embed and about 13 KB; it removes nothing.

**Wix keeps:** stories, members, the paywall, sign-in, plans, checkout and email.
**Cannot do on Wix:** a true single-page app. Every tap is still a real page load.

## Tested on the real site

- Nine page changes in a row: front, story, back, story from the list, back, recruiting, story, show, plans, home. All used the native motion. No white frame.
- Members gate, log-in form and Join buttons are still there. The menu opens.
- "Cancel my subscription" can be tapped on front, story and plans at 390.
- If the story feed fails, the page retries, then shows today's front page in dark. Tested three ways.
- Demo at 390, 360 and 1366: no sideways scroll, one main heading per page. Automated check found no text under 4.5:1 and no tap target under 44 px. Text on glass over photos was estimated against a mid-gray, not measured pixel by pixel.
- Reduced motion turns the page motion off.

### Bugs the real site exposed, now fixed
- The old page fade blacked out the photo for about two seconds.
- My bottom bar covered "Cancel my subscription".
- The email pop-up covers that link on stories **on today's live site**. The layer moves it aside at the footer.
- A failed story feed left the front page blank.

## Jarring moments that remain

1. **Plans page:** Wix loads the plan list late, so the page can jump about five seconds in. It happened in three of the four recorded walks. Not fixed.
2. **Plans page text:** long, with a tall gap above the plans. That is page content, not something this layer should rewrite.
3. **Recruiting and show:** a short dark pause (under half a second to about a second) before the content appears. It replaces a visible jump.
4. **Cookie notice** covers the bottom bar until it is answered.
5. **Email pop-up** still slides in over stories.
6. **Art covers** (Magazine, Christmas pieces) are cropped in the small tiles.
7. **Desktop headers** differ slightly between the front page and other pages.

## Search

Done in the layer or demo: one main heading per demo page, headings in order, team names written out, sentence case, real text rather than text in pictures, photo descriptions on every demo picture.

Needs work on the live site:
- The live front page has three main headings (two hidden); some category pages have two or three. Fix at the source embed.
- The front page headlines are drawn by script after load. The server's own story links must stay in the page.
- On the live front page, picture descriptions fall back to "Photo for: headline", because the feed has none. Add real alt text in Wix.

Needs Wix SEO settings: page titles and descriptions for front, recruiting, portal, show and Magazine; share pictures; canonical addresses.

## Not proven

- **iPhone Safari.** Only Chromium was available, no WebKit. The page motion needs Safari 18.2 or later; older phones get a normal page load. Try it on a real iPhone first.
- **Signed-in members.** Not tested. No sign-in, purchase or cancellation was completed.
- **Real speed on a weak signal.** If a page takes over about four seconds, the browser skips the motion.
- **Photo cropping** for new stories needs a focus point; the default is centered near the top.
- **Game facts** are typed in. They need a feed or an update after Dec. 31.
- **The offer** ends Dec. 31 and must come down then.

## Photos and facts

- Photos: Chris Spears, GatorBait Media, except O'Neal story (University of Florida, UAA), Craddock story (UAA archive), Oklahoma crowd (UAA and Victoria Riccobono) and the Magazine cover (courtesy of Buddy Martin). No face, body or uniform was altered.
- Game facts: ESPN. Portal dates: our Dec. 29 story. Roster: our roster page.
- Fonts: Barlow and Barlow Condensed, free under the Open Font License.

## Spaces phone app

Carries over: near-black pictures, short headlines, the photo choices, the score card as a picture. Does not carry over: glass, motion, countdown, bottom bar.

## Sources for the ideas

- Page-to-page motion: https://developer.chrome.com/docs/web-platform/view-transitions/cross-document and https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition
- Scroll-driven motion: https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ and https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view
- Safari 26: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
- Apple Design Awards 2026: https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/
- Awwwards: https://www.awwwards.com/inspiration_search/sites_of_the_month/
- FanSided relaunch: https://www.sportsvideo.org/2026/11/17/fansided-launches-redesigned-app-with-live-scores-and-personalized-feeds/
- Wix page transitions: https://support.wix.com/en/article/change-your-page-transitions
