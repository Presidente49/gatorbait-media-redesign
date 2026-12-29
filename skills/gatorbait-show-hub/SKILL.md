---
name: gatorbait-show-hub
description: The Buddy Martin Show page, podcast feed Worker, live-post routine and episode-vs-Shorts rules.
---

# Show / Podcast hub

## Pieces
- Page `/the-buddy-martin-show`: embed `cc6bc2c2` v2 (dated, filterable podcast list, SEO title/description/JSON-LD, holiday line through Dec. 31).
- Feed: Worker `podcast-feed`. Source in `deploy/show-podcast-20261211/worker/`. New Workers can return error 1042 for about a minute after the route is created; wait, do not redeploy.
- Data: `buddy-videos.json` lists **full episodes only** (PR #751). Shorts stay in its `shorts` key. Test a video id: `https://www.youtube.com/shorts/<id>` returns 200 for a Short and 303 for a regular video. YouTube RSS is reachable from the container.
- Live post: Mon-Thu 8:58 p.m. ET routine (Jarvis session). Cover is Brenden's episode art if he sent it, otherwise the show logo. Always set media id **and** url.

## Gotchas
- The page's own script can reset what an embed set (the show page resets its own title). Re-apply once, guarded; never in a loop. A MutationObserver on `document.title` froze a browser once.
- Re-query the blog for tonight's title before creating the post.
- Waiting on Brenden: show social links (Facebook, Instagram, X, TikTok) for the page.

Every job runs the loop in `docs/learning/AGENT-LOOP.md`: read your desk's notes first, attack your own work before handing it over, and end with one `Learned:` line.
