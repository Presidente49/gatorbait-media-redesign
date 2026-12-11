const FEED = 'https://feeds.soundcloud.com/users/soundcloud:users:8482146/sounds.rss';
const ORIGINS = ['https://www.gatorbaitmedia.com', 'https://gatorbaitmedia.com'];
function dec(s) { return s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
function tag(it, n) {
  const m = it.match(new RegExp('<' + n + '[^>]*>([\\s\\S]*?)</' + n + '>'));
  return m ? dec(m[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim()) : '';
}
async function load() {
  let url = FEED, pages = 0;
  const seen = new Map();
  while (url && pages < 40) {
    const r = await fetch(url, { headers: { 'User-Agent': 'GatorBaitPodcastList/1' } });
    if (!r.ok) break;
    const x = await r.text();
    const parts = x.split('<item>').slice(1);
    for (const p of parts) {
      const it = p.split('</item>')[0];
      const guid = tag(it, 'guid');
      const enc = it.match(/<enclosure[^>]*url="([^"]+)"/);
      const d = new Date(tag(it, 'pubDate'));
      if (!guid || !enc || isNaN(d)) continue;
      const sum = tag(it, 'itunes:summary') || tag(it, 'description');
      seen.set(guid, { t: tag(it, 'title'), d: d.toISOString().slice(0, 10), u: enc[1], l: tag(it, 'link'), dur: tag(it, 'itunes:duration'), s: sum.replace(/\s+/g, ' ').slice(0, 220) });
    }
    const nx = x.match(/<atom:link href="([^"]+)" rel="next"/);
    url = nx ? dec(nx[1]) : null;
    pages++;
  }
  const eps = Array.from(seen.values()).sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  return { updated: new Date().toISOString(), count: eps.length, episodes: eps };
}
export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], 'Vary': 'Origin' };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET', 'Access-Control-Max-Age': '86400' } });
    const u = new URL(request.url);
    if (u.pathname !== '/episodes.json') return new Response('Not found', { status: 404, headers: cors });
    const cache = caches.default;
    const key = new Request('https://podcast-feed.cache/episodes.json');
    let res = await cache.match(key);
    if (!res) {
      try {
        const data = await load();
        if (!data.count) throw new Error('empty');
        res = new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=900' } });
        await cache.put(key, res.clone());
      } catch (e) {
        return new Response(JSON.stringify({ error: 'feed_unavailable' }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
      }
    }
    const out = new Response(res.body, res);
    Object.entries(cors).forEach(([k, v]) => out.headers.set(k, v));
    return out;
  }
};
