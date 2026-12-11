// Refreshes sports-live/buddy-videos.json from public YouTube RSS feeds (no key, no account).
// YouTube's feed sends no CORS header, so the show page and homepage read this file from GitHub Pages instead.
// Dec. 11, 2026 fix: the channel feed is flooded with Shorts (clips), which the show page was listing as "recent shows".
// Full shows now come from the show's own full-episode playlists (Podcast episodes, Florida Gator Lowdown); any entry
// that YouTube serves as a Short is dropped. Shorts are kept in a separate `shorts` list.
// Usage: node sports-live/build-buddy-videos.mjs   (run by the refresh-newsroom-feed workflow)
import { writeFileSync } from 'node:fs';
const CHANNEL = 'UCtR8b1sKFuwaRjKy5BiXRvA';
const FULL_PLAYLISTS = ['PL1twZqsaZwxneDPF2RojFUTMXgr-OK41I', 'PLIekxRlp1omM'];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
async function entries(url) {
  const r = await fetch(url);
  if (!r.ok) return [];
  const x = await r.text();
  return [...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => ({
    id: /<yt:videoId>([^<]+)</.exec(m[1])[1], title: dec(/<title>([^<]+)</.exec(m[1])[1]), published: /<published>([^<]+)</.exec(m[1])[1],
  }));
}
// YouTube answers /shorts/<id> with 200 for a Short and a 303 redirect to /watch for a regular video.
async function isShort(id) {
  try { const r = await fetch('https://www.youtube.com/shorts/' + id, { redirect: 'manual' }); return r.status === 200; } catch { return null; }
}
const full = new Map();
for (const p of FULL_PLAYLISTS) for (const e of await entries('https://www.youtube.com/feeds/videos.xml?playlist_id=' + p)) full.set(e.id, e);
const channel = await entries('https://www.youtube.com/feeds/videos.xml?channel_id=' + CHANNEL);
const shorts = [], extra = [];
for (const e of channel) {
  if (full.has(e.id)) continue;
  const s = await isShort(e.id);
  if (s === true) shorts.push(e); else if (s === false) extra.push(e);
}
for (const e of extra) full.set(e.id, e);
const checked = [];
for (const e of full.values()) { if ((await isShort(e.id)) !== true) checked.push(e); }
const videos = checked.sort((a, b) => (a.published < b.published ? 1 : -1)).slice(0, 12);
if (videos.length < 3) throw new Error('fewer than 3 full episodes found');
writeFileSync(new URL('./buddy-videos.json', import.meta.url), JSON.stringify({ channelId: CHANNEL, fetchedAt: new Date().toISOString(), videos, shorts: shorts.slice(0, 12) }, null, 2) + '\n');
console.log('wrote', videos.length, 'full episodes,', shorts.length, 'shorts');
