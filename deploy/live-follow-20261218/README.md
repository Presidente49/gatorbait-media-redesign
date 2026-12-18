# Live-follow player (Dec. 18, 2026)

Brenden, Dec. 17: "make the live show follow people around when they're on the website ... until they X it out. Only when we're live."
When a stream on @TheBuddyMartinShow is live, every page gets a small floating card. When nothing is live, nothing is added to the page at all.

## Pieces

| Piece | Where | What |
|---|---|---|
| Worker `live-now` | Cloudflare, free tier, `https://live-now.gatorbaitmedia.workers.dev/live.json` (workers.dev route, one path) | Says whether the channel is live now: `{live, videoId, title, asOf}`. CORS only `https://www.gatorbaitmedia.com`. 30 s cache. Source: `worker/live-now.js`. |
| KV `live-now-flags` (`8c44384e...`) | Cloudflare, bound as `FLAGS` | Kill switch. |
| Embed "GBM - Live follow player v1" | Wix, HEAD, ESSENTIAL, loadOnce true, ~2.2 KB | Tiny loader (`embed.tpl.html`): polls the Worker, loads the bundle only when live. |
| Bundle | `sports-live/live-follow.js`, pinned by commit SHA with SRI, hosts cdn, gcore, fastly | Draws and removes the card. |

## Detection

The Worker fetches `youtube.com/channel/UCtR8b1sKFuwaRjKy5BiXRvA/live` (no key, no login) and reads the page: the current video id, plus a "watching now" view count tied to that video, with a playability status that is not `LIVE_STREAM_OFFLINE` and no "upcoming". A scheduled stream in its waiting room (view count says "waiting") is NOT live (a real saved page proves it: `fixtures/upcoming-waiting-room.html.gz`). Then a second check: oEmbed must accept the video (embeddable) and name our channel as author. Any stream on the channel counts, including the Florida Gator Lowdown. Anything unclear answers `live:false` (HTTP 200) or HTTP 503 `{live:false,error:1}` (could not tell). The page shows nothing for either.

The schedule (Mon-Thu 8:55-10:30 p.m. ET) is NOT used to show the card: a card with no stream behind it is never allowed. Polling stays at 60 s all day.

## What a visitor sees

- **Not live:** nothing. Zero added DOM nodes, no style tag, no bundle download, one tiny JSON request a minute while the tab is visible (`zero-dom.mjs` proves it across 10 not-live and error answers).
- **Live, desktop (720 px and up):** a 340 px card bottom-right: "LIVE NOW: <title>", Watch, X, a poster with a play button, "Open on YouTube", and the promo line. Tapping the poster or Watch starts the YouTube (youtube-nocookie) player. Autoplay is off until the tap.
- **Live, phone:** a pill at the bottom (above the safe area) with "LIVE NOW: <title>", Watch and X. Watch opens the mini player in place; tap play to start.
- **X:** removes the card for the rest of that live session (sessionStorage keyed by video id, never nags again for the same stream). A new stream shows it again.
- The promo line ("All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.") drops out after Dec. 31, 2026 Eastern time.
- Hidden on `/checkout`, `/cart`, `/thank-you-page`, `/payment`, `/pricing-plans/<anything>`, `/account`, `/my-account`, `/members`, `/login`, `/signup`. The `/pricing-plans` list page keeps it.
- It stacks above the cookie banner, the sale bar and the Magazine sign-up sheet (it measures fixed bars at the bottom of the screen and raises itself; the Magazine modal sits above it).
- If the stream ends while the card is open: it disappears at the next poll (up to about 90 s with the 30 s cache). Up to three failed polls in a row keep an already-open card so a network blip does not yank it mid-watch; after three it is removed.

## Page-to-page behaviour

This site's own navigation does a full page load (checked on the live site: a `window` marker is gone after clicking an in-site link), so the card is redrawn on every page by the loader (about 1 s after load, after the first idle moment). A playing video restarts as a poster on the next page (a browser cannot carry an iframe across a document load). Phone expand state and X are remembered in sessionStorage. The code also handles Wix client-side routing (a route check every 800 ms while live) for any page that does navigate without a reload. Wix does not run `loadOnce` embeds on a 404 page, so no card there.

## Jarvis controls

KV namespace `live-now-flags` (via the Cloudflare MCP `execute` tool, `PUT /accounts/<account>/storage/kv/namespaces/<ns>/bulk`):

- Force OFF now (kill switch): `[{"key":"mode","value":"off"}]`. Back to normal: `[{"key":"mode","value":"auto"}]`.
- Force ON: `[{"key":"mode","value":"on"},{"key":"force","value":"{\"videoId\":\"<11 chars>\",\"title\":\"<title>\"}"}]` (needs a real stream or video id; there is no card without a video id).
- KV propagation is up to about 60 s, plus the 30 s browser cache. Allow about 90 s.
- Preview on any page: add `?gblive=1` (shows a labeled sample card, no Worker call); `?gblive=0` clears remembered X for the tab.

## Rollback

1. Wix: PATCH the embed `enabled:false` (id in the #34 receipt). One step, removes the loader everywhere.
2. Worker: `mode=off` in KV, or delete the workers.dev route (`POST /accounts/<account>/workers/scripts/live-now/subdomain {"enabled":false}`), or delete the script. With the Worker gone every poll fails and nothing ever shows.

## Tests (files here)

- `worker/test-parse.mjs`: parser against 3 saved YouTube pages (live, scheduled waiting room, channel with no stream).
- `zero-dom.mjs`: blank page, control vs loader, 10 not-live/error answers, after three simulated polls: node count is control + the loader's own script, zero nodes added after load, no bundle request.
- `qa.mjs`: real gatorbaitmedia.com pages with the loader injected into the document and the Worker faked: 320/390/430/1366 on `/`, a story, `/magazine`, `/recruiting`, `/about`; sizes, tap targets, fonts, overflow, stacking, X memory, hidden routes, new stream, stream end. `control.mjs`: the same pages without the loader (CLS and console errors baseline). `measure.js`: throttled iPhone profile (4x CPU, 150 ms, 1.6 Mbps), control vs not-live vs live.
- Results in `results/`. The fixture proxy swaps the document; it is not PageSpeed.
