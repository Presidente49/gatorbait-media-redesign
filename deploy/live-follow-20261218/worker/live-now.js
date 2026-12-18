// GatorBait "live now" Worker. One route: GET /live.json -> {live, videoId, title, asOf}.
// Fails closed: anything unclear answers live:false (definite no, HTTP 200) or 503 {live:false} (could not tell).
// No API keys, no secrets. Free tier: one KV namespace (FLAGS) for the kill switch, Cache API for the 30 s cache.
const CHANNEL_ID = 'UCtR8b1sKFuwaRjKy5BiXRvA';           // @TheBuddyMartinShow
const HANDLE_RE = /\/@thebuddymartinshow\/?$/i;            // oEmbed author_url must match this channel
const ORIGINS = ['https://www.gatorbaitmedia.com', 'https://gatorbaitmedia.com'];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const TTL = 30;

// Pure parser (unit-tested against saved pages in fixtures/). Returns {live, videoId, title, why}.
export function parseLivePage(html) {
  const none = (why) => ({ live: false, videoId: '', title: '', why });
  if (!html || html.length < 5000) return none('short page');
  const status = (html.match(/"playabilityStatus":\{"status":"([A-Z_]+)"/) || [])[1] || '';
  if (status === 'LIVE_STREAM_OFFLINE') return none('stream offline or waiting room');
  if (/"isUpcoming":true/.test(html)) return none('upcoming');
  let id = (html.match(/"videoDetails":\{"videoId":"([\w-]{11})"/) || [])[1]
    || (html.match(/"currentVideoEndpoint":\{[^]{0,600}?"watchEndpoint":\{"videoId":"([\w-]{11})"/) || [])[1]
    || ((html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/) || [])[1]) || '';
  if (!id) return none('no current video');
  // Live signals, all tied to the current video's own blocks.
  const vc = html.match(/"videoViewCountRenderer":\{"viewCount":\{([^]{0,500}?)\},"isLive":true/);
  const watchingNow = !!(vc && /watching/i.test(vc[1]) && !/waiting|scheduled|premiere/i.test(vc[1]));
  const liveNow = /"isLiveNow":true/.test(html) && /"isLiveContent":true/.test(html);
  if (!watchingNow && !liveNow) return none('no live signal');
  let title = (html.match(/"videoPrimaryInfoRenderer":\{"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/) || [])[1]
    || (html.match(/"playerOverlayVideoDetailsRenderer":\{"title":\{"simpleText":"((?:[^"\\]|\\.)*)"/) || [])[1] || '';
  try { title = JSON.parse('"' + title + '"'); } catch (e) { title = ''; }
  return { live: true, videoId: id, title, why: watchingNow ? 'watching now' : 'isLiveNow' };
}

function clean(s) { return String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
const VID = /^[\w-]{11}$/;

async function detect() {
  const r = await fetch('https://www.youtube.com/channel/' + CHANNEL_ID + '/live', {
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9', 'Cookie': 'SOCS=CAI; CONSENT=YES+1' }, redirect: 'follow',
  });
  if (!r.ok) throw new Error('youtube ' + r.status);
  const p = parseLivePage(await r.text());
  if (!p.live) return { live: false };
  // Second check: the video must be embeddable and published by our channel (oEmbed 401/404 otherwise).
  const o = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + p.videoId));
  if (o.status === 401 || o.status === 404) return { live: false };
  if (!o.ok) throw new Error('oembed ' + o.status);
  const j = await o.json();
  if (!HANDLE_RE.test(String(j.author_url || ''))) return { live: false };
  return { live: true, videoId: p.videoId, title: clean(j.title || p.title) };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], 'Vary': 'Origin' };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET', 'Access-Control-Max-Age': '86400' } });
    const u = new URL(request.url);
    if (u.pathname !== '/live.json') return new Response('Not found', { status: 404, headers: cors });
    const json = (o, s, ttl) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=' + ttl } });
    const asOf = new Date().toISOString();
    try {
      // Kill switch (KV key "mode": off | on | auto; "on" needs KV key "force" = {"videoId","title"}).
      let mode = 'auto', force = null;
      if (env && env.FLAGS) {
        mode = ((await env.FLAGS.get('mode')) || 'auto').trim().toLowerCase();
        if (mode === 'on') { try { force = JSON.parse(await env.FLAGS.get('force')); } catch (e) { force = null; } }
      }
      if (mode === 'off') return json({ live: false, asOf, src: 'flag-off' }, 200, 15);
      if (mode === 'on' && force && VID.test(String(force.videoId || ''))) return json({ live: true, videoId: force.videoId, title: clean(force.title) || 'The Buddy Martin Show', asOf, src: 'flag-on' }, 200, 15);
      const cache = caches.default, key = new Request('https://live-now.cache/live.json');
      let hit = await cache.match(key);
      if (hit) return new Response(hit.body, { status: 200, headers: { ...Object.fromEntries(hit.headers), ...cors } });
      const d = await detect();
      const out = d.live ? { live: true, videoId: d.videoId, title: d.title, asOf, src: 'auto' } : { live: false, asOf, src: 'auto' };
      const res = json(out, 200, TTL);
      await cache.put(key, res.clone());
      return res;
    } catch (e) {
      return json({ live: false, error: 1, asOf }, 503, 10);   // could not tell: the page shows nothing
    }
  },
};
