# No outbound links, Dec. 18, 2026

Brenden, Dec. 17: "We should never be linking to ESPN ever. We should never link outside of our website." Sources stay credited as text.

## What changed
| Where | Objects | What |
|---|---|---|
| Inline embeds (PATCH at current revision, ESSENTIAL, no publish) | `756655cf` stats, `79372d76` show live strip, `f8b950c9` footer | Box-score and source links became text; live-score chip opens our football or basketball hub; footer Scores and Schedule opens the football hub, Roster opens /roster. `embed-patches.json` |
| Loader re-pins (nine embeds) | `88f4438b` `c193642f` `1dc6f0b2` `57a3da8f` `1dd74333` `334a3a8d` `72b6a528` and the homepage pair `0c13f955`, `ca1267d3` | Each now loads `bundles/<file>`: its live pinned file plus `tools/no-outbound-links/patch_bundle.py`, nothing else. `pins.json` |
| Blog posts (in-place UPDATE_PUBLISH) | 560 published posts, 1,402 link nodes | Only outside LINK decorations (and 4 image links) removed; text, title, slug, categories, tags, cover, first-published date proved unchanged per post; no email fires. Ledger: CMS collection `NoOutboundLinksLedger20261218` (post id, node path, decoration index, URL, text) |
| Repo sources | `sports-live/` bundles and `src/` fragments, `latest-feed` | Same patch on main copies; dormant Google archive-search form removed from the Latest feed |
| Guard | `tools/check-no-outbound-links.mjs` + test + `.github/workflows/no-outbound-links.yml` | Fails a PR that adds an outside link to a public bundle, embed copy or release copy |

## Kept, and why
Our pages; Wix checkout, pricing-plan, member, login and payment hosts; `mailto:`; our YouTube (@thebuddymartinshow) and official Facebook, Instagram and X profiles; our podcast listings (Apple, SoundCloud); the Venmo handle already on the plans page; share intents; data fetches (ESPN JSON feeds, image CDNs, fonts) because they are not links; homepage JSON-LD (machine-readable, not clickable).

## Not done
- 11 old published posts have unpublished draft edits (2023 to 2025), so an UPDATE_PUBLISH would also ship those stale edits. Their outside links are still live. Ids start `ba9b8f2f 5d076a3f 4f0b050f 48f62dbf 21a2dedb 354904ee d12b169d 71496ff8 9c78d14a 55086106 5b607534`.
- Unpublished draft posts (never published) were not changed.
- Wix editor-level menus cannot be read by API; server-rendered pages (home, magazine, hubs, show, about, pricing, contact) carry no outside anchors.
- PR #788 and its speed branch are untouched; the Magazine bundle copy here is the live pinned file plus the patch. Apply `patch_bundle.py` to `sports-live/magazine-basketball.js` there before that PR merges, or the guard will fail on it.

## Rollback
- Loaders: replace `newPin` and `newPath` with `oldPin` and `oldPath` from `pins.json` in each loader (also the `src=` comment) at the then-current revision, ESSENTIAL re-sent. Old commits stay on the CDN. Tracker: put `B+'recruiting-tracker.js'` back in place of the full URL.
- Inline embeds: apply `embed-patches.json` backwards (each `new` string to its `old`), guarded, at the then-current revision.
- Posts: read the ledger collection; for each row open the post's draft, go to node path `nodeId` (dot-separated child indices from `richContent.nodes`), and put the LINK decoration `{type:"LINK", linkData:{link:{url, target}}}` back at `decoIndex`; UPDATE_PUBLISH. Image links: set `imageData.link` on that node.

## Gaps to rebuild on our own site (data from ESPN or FloridaGators.com, credited as text)
1. Game page with box score and scoring summary for every Florida game (stats page, hubs, Magazine, scoreboard and live chip all pointed to ESPN gamecast or box scores).
2. On-site team ratings page for basketball (KenPom and Torvik links were 174 nodes in posts).
3. Recruiting source panel in the tracker (outlet, date, what it said) in place of links to 247, On3, SI, ESPN, WRUF, NCAA.
4. Player cards (profile, class, hometown, headshot) behind the roster page names.
5. Full schedule and results page per sport (football has one in the hub; hoops and gymnastics lean on it).
6. Official photo gallery credits (UAA) with no link: add a GatorBait photo-credits page.
7. On-site archive search (replaces the removed Google search box).
