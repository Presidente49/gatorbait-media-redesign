// Per-sport configuration for the GatorBait section modules (roster + season stats).
// Add a sport = one entry here. Data rules (Brenden, Dec. 17, 2026): our own pages, credited as plain text, no outbound links.
// Primary sources: ESPN JSON API (roster check, box scores, record, rankings) and FloridaGators.com (official roster, headshots).
// FloridaGators.com refuses plain fetches from this environment (HTTP 403), so its rosters come from the cached scrapes in sports-live/hub-data/
// (same JSON shape as tools/sport-hub/parse-roster-md.mjs writes). A sport with no cache and no usable ESPN roster is listed as a gap, never invented.
export const ESPN_SITE = 'https://site.api.espn.com/apis/site/v2/sports/';
export const BRAND = { site: 'GatorBait Media', team: 'Florida Gators' };

const common = { conf: 'SEC', kind: 'basketball' };

export const SPORTS = {
  'mens-basketball': {
    ...common, key: 'mens-basketball', title: 'Florida Men\u2019s Basketball', short: 'men\u2019s basketball', season: '2026-27',
    page: '/florida-mens-basketball-roster', category: '/gatorbait-media-blogs/categories/gator-basketball',
    espn: { sport: 'basketball', league: 'mens-college-basketball', teamId: '57' }, ufCache: 'sports-live/hub-data/mens-basketball-roster.json', ufDate: 'Nov. 3, 2026',
    posNames: { G: 'Guard', F: 'Forward', C: 'Center', 'F/C': 'Forward/Center' }, hasStats: true,
    related: [{ label: 'Women\u2019s basketball roster', href: '/florida-womens-basketball-roster' }],
  },
  'womens-basketball': {
    ...common, key: 'womens-basketball', title: 'Florida Women\u2019s Basketball', short: 'women\u2019s basketball', season: '2026-27',
    page: '/florida-womens-basketball-roster', category: '/gatorbait-media-blogs/categories/gator-womens-basketball',
    espn: { sport: 'basketball', league: 'womens-college-basketball', teamId: '57' }, ufCache: 'sports-live/hub-data/womens-basketball-roster.json', ufDate: 'Nov. 3, 2026',
    posNames: { G: 'Guard', F: 'Forward', C: 'Center' }, hasStats: true,
    related: [{ label: 'Men\u2019s basketball roster', href: '/florida-mens-basketball-roster' }],
  },
  'womens-gymnastics': {
    ...common, kind: 'roster', key: 'womens-gymnastics', title: 'Florida Gymnastics', short: 'gymnastics', season: '2027',
    page: '/florida-gymnastics-roster', category: '/gatorbait-media-blogs/categories/gator-gymnastics',
    espn: null, ufCache: 'sports-live/hub-data/womens-gymnastics-roster.json', ufDate: 'Nov. 3, 2026', hasStats: false,
    posNames: { AA: 'All-around' }, related: [],
  },
  // Gaps: ESPN has no usable Florida roster for these (empty or placeholder rows), and FloridaGators.com 403s plain fetches here.
  // Each starts working as soon as sports-live/hub-data/<file> exists (one scrape per sport; see tools/sections/README.md).
  volleyball: { ...common, kind: 'roster', key: 'volleyball', title: 'Florida Volleyball', short: 'volleyball', season: '2026', page: '/florida-volleyball-roster', category: '/gatorbait-media-blogs/categories/gator-volleyball', espn: null, ufCache: 'sports-live/hub-data/volleyball-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  soccer: { ...common, kind: 'roster', key: 'soccer', title: 'Florida Soccer', short: 'soccer', season: '2026', page: '/florida-soccer-roster', category: '/gatorbait-media-blogs/categories/gator-soccer', espn: null, ufCache: 'sports-live/hub-data/womens-soccer-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  softball: { ...common, kind: 'roster', key: 'softball', title: 'Florida Softball', short: 'softball', season: '2027', page: '/florida-softball-roster', category: '/gatorbait-media-blogs/categories/gator-softball', espn: null, ufCache: 'sports-live/hub-data/softball-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  baseball: { ...common, kind: 'roster', key: 'baseball', title: 'Florida Baseball', short: 'baseball', season: '2027', page: '/florida-baseball-roster', category: '/gatorbait-media-blogs/categories/gator-baseball', espn: null, ufCache: 'sports-live/hub-data/baseball-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  'swimming-diving': { ...common, kind: 'roster', key: 'swimming-diving', title: 'Florida Swimming & Diving', short: 'swimming & diving', season: '2026-27', page: '/florida-swimming-diving-roster', category: '', espn: null, ufCache: 'sports-live/hub-data/swimming-diving-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  'track-field': { ...common, kind: 'roster', key: 'track-field', title: 'Florida Track & Field', short: 'track & field', season: '2026-27', page: '/florida-track-roster', category: '', espn: null, ufCache: 'sports-live/hub-data/track-field-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  tennis: { ...common, kind: 'roster', key: 'tennis', title: 'Florida Tennis', short: 'tennis', season: '2027', page: '/florida-tennis-roster', category: '', espn: null, ufCache: 'sports-live/hub-data/tennis-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
  golf: { ...common, kind: 'roster', key: 'golf', title: 'Florida Golf', short: 'golf', season: '2026-27', page: '/florida-golf-roster', category: '', espn: null, ufCache: 'sports-live/hub-data/golf-roster.json', hasStats: false, posNames: {}, related: [], pending: true },
};

export const PROMO = 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.';
