// Headlines about Florida recruiting and the transfer portal, from three kinds of feed:
//  - ESPN team news JSON (site.api.espn.com) for football and men's and women's basketball: ESPN's own reports.
//  - FloridaGators.com RSS (the school) when it loads; it sits behind Incapsula and usually does not.
//  - Google News RSS searches: tips only, never a source of record. A tip points the desk at a story to read.
// Only the title, outlet, link and time are kept (headline-only, like automation/rss/rss_digest.mjs). Gator Country is
// dropped wherever it appears: title, link, outlet name or outlet site.
import { parseItems, toIso } from '../../../automation/rss/rss_digest.mjs';
import { cleanText, normName } from './text.mjs';
import { BLOCKED_PUBLISHER } from './http.mjs';

const ESPN_API = 'https://site.api.espn.com/apis/site/v2/sports';
export const ESPN_NEWS = [
  { id: 'espn-news-football', sport: 'football', label: 'ESPN Florida football news (JSON)', url: `${ESPN_API}/football/college-football/news?team=57&limit=30` },
  { id: 'espn-news-mbb', sport: 'mens-basketball', label: "ESPN Florida men's basketball news (JSON)", url: `${ESPN_API}/basketball/mens-college-basketball/news?team=57&limit=30` },
  { id: 'espn-news-wbb', sport: 'womens-basketball', label: "ESPN Florida women's basketball news (JSON)", url: `${ESPN_API}/basketball/womens-college-basketball/news?team=57&limit=30` },
];
export const FG_RSS = [
  { id: 'floridagators-rss-football', sport: 'football', label: 'FloridaGators.com football RSS', url: 'https://floridagators.com/rss.aspx?path=football' },
  { id: 'floridagators-rss-mbb', sport: 'mens-basketball', label: "FloridaGators.com men's basketball RSS", url: 'https://floridagators.com/rss.aspx?path=mbball' },
  { id: 'floridagators-rss-wbb', sport: 'womens-basketball', label: "FloridaGators.com women's basketball RSS", url: 'https://floridagators.com/rss.aspx?path=wbball' },
];
export const GOOGLE_NEWS = [
  { id: 'google-news-recruiting', label: 'Google News search: Florida Gators recruiting (tips only)', q: '"Florida Gators" (commit OR commitment OR flip OR decommit OR signs OR signing OR "transfer portal" OR NIL) when:2d' },
  { id: 'google-news-portal', label: 'Google News search: Florida Gators transfer portal (tips only)', q: '"Florida Gators" "transfer portal" when:2d' },
].map((g) => ({ ...g, url: `https://news.google.com/rss/search?q=${encodeURIComponent(g.q)}&hl=en-US&gl=US&ceid=US:en` }));

// The University of Florida, not Florida State, FAU, FIU, USF, UCF, the state's high schools or its pro teams.
export const FLORIDA = /(?<!\b(?:South|North|Central|West|Southwest|Northwest|Southeast|Northeast)\s)\bFlorida\b(?!['’]s high school|\s+(?:State|Atlantic|International|A&M|Gulf Coast|Tech|Memorial|Southern|Poly(?:technic)?|Panthers|Marlins|Rays|Dolphins|Lightning|Jaguars|Buccaneers|Seminoles|high school|HS|prep|prospects? to)\b)|\bGators?\b|\bUF\b/i;
export const RECRUITING = /\b(commit(?:s|ted|ting|ment|ments)?|de-?commit(?:s|ted|ting|ment)?|re-?commit(?:s|ted|ment)?|flip(?:s|ped|ping)?(?!\s+off)|sign(?:s|ed|ing|ings|ee|ees)|NLI|letter of intent|recruit(?:s|ed|ing)?|pledge[sd]?|official visits?|transfers?|transferr(?:ed|ing)|portal|NIL|(?:five|four|three|two|[2-5])-star|class of 20\d\d|20\d\d class|signing day)\b/i;
const PORTAL = /\b(transfer portal|portal|transfers?|transferr(?:ed|ing))\b/i;
const FL = '(?:Florida(?! State| Atlantic| International)|Gators?|UF)';
const COMMIT_IN = new RegExp(`\\b(?:commit(?:s|ted)?|pledges?|pledged|flips?|flipped|transfers?|transferring|signs?|signed|heads?|headed|moves?)\\s+(?:back\\s+)?(?:to|with)\\s+(?:the\\s+)?${FL}\\b|\\b${FL}\\b[^.:;]{0,50}?\\b(?:lands?|landed|gets?|got|adds?|added|nabs?|nabbed|reels? in|secures?|secured|picks? up|lands commitment)\\b|\\b(?:picks?|picked|chooses?|chose|selects?|selected)\\s+${FL}\\b`, 'i');
const ENTRY_OUT = new RegExp(`\\b${FL}\\b[^.:;]{0,60}?\\b(?:enters?|entered|entering|to enter|will enter|hits?|in(?:to)? the|jumps? into)\\s+(?:the\\s+)?(?:NCAA\\s+)?(?:transfer\\s+)?portal\\b|\\b(?:leav(?:es|ing)|transfers? from|transferring from|departs?)\\s+(?:the\\s+)?${FL}\\b|\\b${FL}\\b[^.:;]{0,30}?\\b(?:loses?|lost)\\b`, 'i');
const TARGET = /\b(visit(?:s|ing|ed)?|target(?:s|ing|ed)?|eye(?:s|ing)?|interest(?:ed)?|offer(?:s|ed)?|hosts?|hosting|contact(?:s|ed)?|finalists?|top (?:\d+|three|four|five|six)|in the mix|pursu(?:e|es|ing|it))\b/i;

// Portal event type for a headline, or null when it is not a portal story.
export function portalKind(text) {
  const t = String(text || '');
  if (!PORTAL.test(t) || !FLORIDA.test(t)) return null;
  if (COMMIT_IN.test(t)) return 'portal_commit_in';
  if (ENTRY_OUT.test(t)) return 'portal_entry_out';
  if (TARGET.test(t)) return 'portal_target';
  return 'portal_news';
}

export const isBlocked = (it) => BLOCKED_PUBLISHER.test([it.title, it.url, it.outlet, it.outletUrl, it.description].filter(Boolean).join(' '));

export function guessSport(text) {
  const t = String(text || '');
  if (/women['’]s basketball|\bWBB\b|lady gators/i.test(t)) return 'womens-basketball';
  if (/basketball|\bhoops\b|\bMBB\b|point guard|power forward|\bguard\b(?! [A-Z])/i.test(t)) return 'mens-basketball';
  return 'football';
}

const POSITION = '(?:QB|RB|WR|TE|OL|OT|OG|IOL|DL|DT|DE|EDGE|Edge|LB|CB|DB|S|ATH|K|P|LS|quarterback|running back|wide receiver|receiver|tight end|offensive lineman|offensive tackle|defensive lineman|defensive end|defensive tackle|edge rusher|linebacker|cornerback|safety|guard|forward|center|wing|big man)';
const NAME = "([A-Z][A-Za-z'’.-]+(?:\\s+[A-Z][A-Za-z'’.-]+){1,2}(?:\\s+(?:Jr\\.?|Sr\\.?|II|III|IV))?)";
const NAME_AFTER_POS = new RegExp(`\\b${POSITION}\\s+${NAME}`);
const NAME_BEFORE_VERB = new RegExp(`${NAME}\\s+(?:enters|commits|announces|signs|joins|transfers|picks|chooses|flips|decommits|de-commits|is entering|will enter|has entered|has committed)\\b`);

// Title Case headlines capitalize verbs too ("QB DJ Lagway Has Transfer Decision"), so a name stops at these words.
const NOT_NAME = new Set('has have had is are was were will would could should can gets got makes made says said talks reveals sets set takes earns names lands commits commit committed enters entered entering picks announces signs signed joins transfers transfer portal decision decides visit visits offer offers update plans opens cuts narrows ready back out in on at to for from with after before over and or the a an of up down off into flips flipped decommits official officially shares explains discusses breaks expected expects schedules locks lists includes adds drops returns leaves hints set'.split(' '));
const SCHOOLS = /^(?:Florida|Gators?|Former|Ex|Ohio|Texas|Georgia|Miami|LSU|Alabama|Auburn|Tennessee|Oregon|Michigan|USC|Clemson|Oklahoma|Kentucky|Missouri|Arkansas|Vanderbilt|The)\b/;

// The player a headline is about: a tracked recruit's name when one appears, else a name after a position or before a
// commitment verb. Returns { name, key, classYear } or null. Never invents a name.
export function headlineName(title, known = []) {
  const t = String(title || '');
  const low = normName(t.replace(/['’]s\b/gi, '')); // "Easton Royal's mother" names Easton Royal
  for (const k of known) if (k.key && k.key.length > 6 && (' ' + low + ' ').includes(' ' + k.key + ' ')) return { name: k.name, key: k.key, classYear: k.classYear ?? null };
  const m = NAME_AFTER_POS.exec(t) || NAME_BEFORE_VERB.exec(t);
  if (!m) return null;
  const words = [];
  for (const w of m[1].split(/\s+/)) { if (NOT_NAME.has(w.toLowerCase().replace(/[^a-z]/g, ''))) break; words.push(w); }
  const name = words.join(' ').trim();
  if (words.length < 2 || SCHOOLS.test(name)) return null;
  return { name, key: normName(name), classYear: null };
}

export function parseEspnNews(json, feed) {
  const arts = json && Array.isArray(json.articles) ? json.articles : null;
  if (!arts) return { error: 'no articles list in the response' };
  return {
    items: arts.map((a) => ({
      title: cleanText(a.headline),
      description: cleanText(a.description),
      url: (a.links && a.links.web && a.links.web.href || '').replace(/^http:/, 'https:') || null,
      publishedAt: toIso(a.published),
      outlet: 'ESPN',
      sport: feed.sport,
      feed: feed.id,
      recruitingTag: (a.categories || []).some((c) => c && c.type === 'league' && /recruit/i.test(c.description || '')),
    })).filter((i) => i.title && i.url),
  };
}

export function parseGoogleNews(xml, feed) {
  if (!/<rss[\s>]/i.test(String(xml || ''))) return { error: 'response was not an RSS feed' };
  return {
    items: parseItems(xml).map((i) => {
      const src = /<source url="([^"]*)">([\s\S]*?)<\/source>/.exec(i.raw);
      const outlet = src ? cleanText(src[2]) : null;
      let title = i.title;
      if (outlet && title.endsWith(' - ' + outlet)) title = title.slice(0, -(outlet.length + 3)).trim();
      return { title, url: i.link, publishedAt: toIso(i.date), outlet: outlet || 'Google News', outletUrl: src ? src[1] : null, via: 'Google News', sport: guessSport(title), feed: feed.id };
    }).filter((i) => i.title && /^https:\/\//.test(i.url || '')),
  };
}

export function parseSchoolRss(xml, feed) {
  if (!/<(rss|feed)[\s>]/i.test(String(xml || ''))) return { error: 'response was not an RSS feed' };
  return { items: parseItems(xml).map((i) => ({ title: i.title, url: i.link, publishedAt: toIso(i.date), outlet: 'FloridaGators.com', sport: feed.sport, feed: feed.id })).filter((i) => i.title && /^https?:\/\//.test(i.url || '')) };
}

// Keep a headline when it is about Florida and about recruiting or the portal (or names a tracked recruit).
export function keepHeadline(it, known = []) {
  if (isBlocked(it)) return false;
  const text = `${it.title} ${it.description || ''}`;
  const named = headlineName(it.title, known);
  const focus = FLORIDA.test(text) || (named && known.some((k) => k.key === named.key));
  return Boolean(focus && (RECRUITING.test(text) || it.recruitingTag || (named && known.some((k) => k.key === named.key))));
}
