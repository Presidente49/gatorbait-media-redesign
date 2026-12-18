// Minimal RSS 2.0 reader for the Wix blog feed (https://www.gatorbaitmedia.com/blog-feed.xml).
// Workers have no DOMParser, and the feed is small and regular, so a strict regex pass is enough.

export interface Story {
  title: string;
  url: string;
  date: string; // YYYY-MM-DD (UTC)
  summary: string;
  categories: string[];
}

const RECRUITING_CATEGORY = /recruit|portal/i;
const RECRUITING_WORDS = /\b(recruit\w*|commit\w*|decommit\w*|flip(s|ped)?|transfer portal|portal|signing (day|period)|signee|national signing|class of 20\d\d|20\d\d class|NIL)\b/i;

function decode(s: string): string {
  return s
    .replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(item: string, name: string): string {
  const m = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
}

export function parseFeed(xml: string): Story[] {
  const out: Story[] = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const item = m[1];
    const url = tag(item, 'link');
    const title = tag(item, 'title');
    if (!url || !title) continue;
    const pub = Date.parse(tag(item, 'pubDate'));
    const categories = [...item.matchAll(/<category>([\s\S]*?)<\/category>/gi)].map((c) => decode(c[1]));
    out.push({
      title,
      url,
      date: Number.isFinite(pub) ? new Date(pub).toISOString().slice(0, 10) : '',
      summary: tag(item, 'description').slice(0, 400),
      categories,
    });
  }
  return out;
}

/** Recruiting and portal items only: the "Gator Recruiting" category, or recruiting words in the title or summary. */
export function recruitingStories(stories: Story[], limit = 8): Story[] {
  return stories
    .filter((s) => /^https:\/\/www\.gatorbaitmedia\.com\//.test(s.url))
    .filter((s) => s.categories.some((c) => RECRUITING_CATEGORY.test(c)) || RECRUITING_WORDS.test(`${s.title} ${s.summary}`))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, limit);
}
