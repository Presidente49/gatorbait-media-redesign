// GatorBait YouTube art, Dec. 4, 2026. One record per piece. Loaded by the templates (window.PIECES)
// and by render.mjs. Words are exactly as ordered; `lines` only decides the line breaks.
// Photos: Chris Spears, Nov. 27, 2026, FSU game, Wix Media folder 06e9a26d00c54fd3892ce5817f4ad576.
var PIECES = [
  // A. The Buddy Martin Show (tbms)
  { id: 'tbms_full-episodes', channel: 'tbms', kind: 'cover', subject: 'logo',
    words: 'THE BUDDY MARTIN SHOW / FULL EPISODES',
    lines: [['THE', 'BUDDY'], ['MARTIN SHOW'], ['FULL EPISODES']] },
  { id: 'tbms_lowdown', channel: 'tbms', kind: 'cover',
    words: 'FLORIDA GATOR LOWDOWN', lines: [['FLORIDA GATOR'], ['LOWDOWN']],
    photo: { id: '16b519_402a8f329dc147d4b9c5386802988fc0~mv2.jpg', n: 53, size: 'auto 118%', pos: '60% 40%' } },
  { id: 'tbms_interviews', channel: 'tbms', kind: 'cover',
    words: 'GATOR INTERVIEWS', lines: [['GATOR'], ['INTERVIEWS']],
    photo: { id: '16b519_bfb5c70a69744033a59714d0e6efea4a~mv2.jpg', n: 72, size: 'auto 112%', pos: '26% 20%' } },
  { id: 'tbms_postgame-pressers', channel: 'tbms', kind: 'cover',
    words: 'POSTGAME PRESSERS / 2026', lines: [['POSTGAME'], ['PRESSERS'], ['2026']],
    photo: { id: '16b519_137d59b9ec03483f801ab9d51d8c8378~mv2.jpg', n: 69, size: 'auto 150%', pos: '52% 22%' } },
  { id: 'tbms_traditions', channel: 'tbms', kind: 'cover', subject: 'stripes',
    words: 'GATOR TRADITIONS', lines: [['GATOR'], ['TRADITIONS']] },
  { id: 'tbms_hype-anthems', channel: 'tbms', kind: 'cover',
    words: 'HYPE & ANTHEMS', lines: [['HYPE &'], ['ANTHEMS']],
    photo: { id: '16b519_e811496799b347839e282cb8f16c662d~mv2.jpg', n: 57, size: 'auto 112%', pos: '60% 30%' } },
  { id: 'tbms_highlights', channel: 'tbms', kind: 'cover',
    words: 'SHOW HIGHLIGHTS', lines: [['SHOW'], ['HIGHLIGHTS']],
    photo: { id: '16b519_6c199b309bd44832aa5f690f66f3b1c1~mv2.jpg', n: 62, size: 'auto 118%', pos: '50% 50%' } },
  { id: 'tbms_podcast', channel: 'tbms', kind: 'podcast', subject: 'logo',
    words: 'THE BUDDY MARTIN SHOW / FULL EPISODES',
    lines: [['THE', 'BUDDY'], ['MARTIN SHOW'], ['FULL EPISODES']] },

  // B. GatorBait Media TV (gbmtv)
  { id: 'gbmtv_banner', channel: 'gbmtv', kind: 'banner',
    words: 'GATORBAIT MEDIA + The Week in Gator Football', lines: [['GATORBAIT MEDIA']], small: 'The Week in Gator Football',
    photo: { id: '16b519_3757045b5d1f4de7bd6ff6cec02d007c~mv2.jpg', n: 15, size: 'cover', pos: '50% 40%' } },
  { id: 'gbmtv_icon', channel: 'gbmtv', kind: 'icon', words: 'GB', lines: [['GB']] },
  { id: 'gbmtv_best-of-the-week', channel: 'gbmtv', kind: 'cover',
    words: 'BEST OF THE WEEK', lines: [['BEST OF'], ['THE WEEK']],
    photo: { id: '16b519_68a9d7451f9444b3ab2d3e5f879cd23d~mv2.jpg', n: 64, size: '120%', pos: '60% 45%' } },
  { id: 'gbmtv_presser-room', channel: 'gbmtv', kind: 'cover',
    words: 'THE PRESSER ROOM', lines: [['THE PRESSER'], ['ROOM']],
    photo: { id: '16b519_298a31c04884451e966111c13e3fa28a~mv2.jpg', n: 87, size: '125%', pos: '330px 26%', mask: 'linear-gradient(90deg,transparent 31%,rgba(0,0,0,.7) 42%,#000 56%)' } },
  { id: 'gbmtv_buddy-franz', channel: 'gbmtv', kind: 'cover', subject: 'amp',
    words: 'BUDDY & FRANZ', lines: [['BUDDY &'], ['FRANZ']] },

  // C. Florida Gators History | Gator Archives (gatorarchives)
  { id: 'gatorarchives_banner', channel: 'gatorarchives', kind: 'banner',
    words: 'FLORIDA GATORS HISTORY + Gator Archives', lines: [['FLORIDA GATORS'], ['HISTORY']], small: 'Gator Archives' },
  { id: 'gatorarchives_icon', channel: 'gatorarchives', kind: 'icon', words: 'A (mark)', lines: [['A']] },
  { id: 'gatorarchives_buddy-stories', channel: 'gatorarchives', kind: 'cover', glyph: 'mic',
    words: 'BUDDY MARTIN TELLS THE STORIES', lines: [['BUDDY MARTIN'], ['TELLS THE'], ['STORIES']],
    decades: ['1960s', '1970s', '1980s'] },
  { id: 'gatorarchives_old-florida', channel: 'gatorarchives', kind: 'cover', glyph: 'sun',
    words: 'THE BOYS FROM OLD FLORIDA', lines: [['THE BOYS FROM'], ['OLD FLORIDA']],
    decades: ['1920s', '1930s', '1940s'] },
  { id: 'gatorarchives_legends', channel: 'gatorarchives', kind: 'cover', glyph: 'quote',
    words: 'LEGENDS IN THEIR OWN WORDS', lines: [['LEGENDS IN'], ['THEIR OWN WORDS']],
    decades: ['1950s', '1990s', '2000s'] },
  { id: 'gatorarchives_by-the-decade', channel: 'gatorarchives', kind: 'cover', glyph: 'decades',
    words: 'GATORS BY THE DECADE', lines: [['GATORS BY'], ['THE DECADE']],
    decades: ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'] }
];
if (typeof module !== 'undefined') module.exports = PIECES;
