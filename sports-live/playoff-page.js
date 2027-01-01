/* GatorBait College Football Playoff page (Brenden, Jan. 1, 2027: "Run the scores from today, you can have a cfb page with brackets").
 * Draws live scores and the full bracket at the top of one story page, in place of its cover. The words below it are the normal Wix story,
 * so the page still works, and still reads for search engines, if this file or ESPN's feed fails.
 * Data: ESPN's public college football scoreboard. Read only. No outbound links. Scoped under #gbm-cfp. */
(function () {
  'use strict';
  if (window.__GBM_CFP__) return; window.__GBM_CFP__ = 1;
  var PATH = /^\/post\/college-football-playoff-bracket-scores\/?$/, ID = 'gbm-cfp';
  // The first host answers from any page; the second refused this site on Jan. 1, 2027, so it is only the spare.
  var HOSTS = ['https://site.web.api.espn.com', 'https://site.api.espn.com'], FEED = '/apis/site/v2/sports/football/college-football/scoreboard?';
  // ESPN game ids in bracket order, top to bottom. FROM says whose winner fills an open spot.
  var ROUNDS = [
    { t: 'First round', g: ['401874295', '401874297', '401874298', '401874296'] },
    { t: 'Quarterfinals', g: ['401874342', '401874321', '401874299', '401874320'] },
    { t: 'Semifinals', g: ['401874300', '401874301'] },
    { t: 'Championship', g: ['401874322'] }
  ];
  var FROM = { '401874342': ['401874295'], '401874321': ['401874297'], '401874299': ['401874298'], '401874320': ['401874296'],
    '401874300': ['401874342', '401874321'], '401874301': ['401874299', '401874320'], '401874322': ['401874300', '401874301'] };
  var BOWL = { '401874342': 'Peach Bowl', '401874321': 'Rose Bowl', '401874299': 'Fiesta Bowl', '401874320': 'Cotton Bowl', '401874300': 'Orange Bowl', '401874301': 'Sugar Bowl', '401874322': 'Las Vegas' };
  var S = { g: {}, day: [], root: null, html: '', timer: 0, at: 0 };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function on() { return PATH.test(location.pathname || ''); }
  function et(ms, o) { o.timeZone = 'America/New_York'; try { return new Intl.DateTimeFormat('en-US', o).format(new Date(ms)); } catch (_) { return ''; } }
  function key(ms) { return et(ms, { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/(\d+)\/(\d+)\/(\d+)/, '$3$1$2'); }
  function day(ms) { var m = +et(ms, { month: 'numeric' }); return et(ms, { weekday: 'short' }) + '., ' + ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][m - 1] + ' ' + et(ms, { day: 'numeric' }); }
  function clock(ms) { var t = et(ms, { hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(/\s?AM/, ' a.m.').replace(/\s?PM/, ' p.m.'); return t === '12 p.m.' ? 'Noon' : t; }

  function trim(e) {
    var c = e.competitions && e.competitions[0]; if (!c) return null;
    var st = c.status && c.status.type || {}, note = (c.notes || []).map(function (n) { return n.headline || ''; }).join(' ');
    var tv = (c.broadcasts && c.broadcasts[0] && c.broadcasts[0].names) || [];
    return { id: String(e.id), ms: Date.parse(e.date), state: st.state, off: /CANCEL|POSTPON/.test(st.name || ''), detail: st.shortDetail || '', note: note, tv: tv.slice(0, 2).join('/'),
      t: (c.competitors || []).slice().sort(function (a) { return a.homeAway === 'away' ? -1 : 1; }).map(function (x) {
        var m = x.team || {}, r = x.curatedRank && x.curatedRank.current;
        return { id: String(m.id), name: m.location || m.displayName || '', logo: m.logo || '', seed: r >= 1 && r <= 25 ? r : 0, score: x.score, win: x.winner === true, tbd: !(parseInt(m.id, 10) > 0) };
      }) };
  }
  function winner(id) { var g = S.g[id]; return g && g.state === 'post' ? g.t.filter(function (x) { return x.win; })[0] || null : null; }
  function sides(id) {
    var g = S.g[id], t = g ? g.t.slice(0, 2) : [], have = {};
    t.forEach(function (x) { if (!x.tbd) have[x.id] = 1; });
    var wait = (FROM[id] || []).map(winner).filter(function (w) { return w && !have[w.id]; });
    t = t.map(function (x) { if (!x.tbd) return x; var w = wait.shift(); return w ? { id: w.id, name: w.name, logo: w.logo, seed: w.seed, score: '', win: false } : x; });
    // Better seed on top, open spots last, so every pairing reads the same way.
    return t.sort(function (a, b) { return (a.tbd ? 99 : a.seed || 98) - (b.tbd ? 99 : b.seed || 98); });
  }

  function mark(x, px) { return x.logo ? '<img src="' + esc(x.logo.replace('/i/teamlogos/', '/combiner/i?img=/i/teamlogos/').replace(/(\.png).*$/, '$1') + '&w=' + px * 2 + '&h=' + px * 2) + '" width="' + px + '" height="' + px + '" alt="" loading="lazy" decoding="async">' : '<i class="nl"></i>'; }
  function team(x, g, px) {
    if (!x || x.tbd) return '<div class="tm tbd"><i class="nl"></i><span>To be decided</span></div>';
    var played = g.state !== 'pre';
    return '<div class="tm' + (x.win ? ' w' : g.state === 'post' ? ' l' : '') + '">' + mark(x, px) + '<span>' + (x.seed ? '<sup>' + x.seed + '</sup>' : '') + esc(x.name) + '</span>' + (played && x.score !== '' ? '<b>' + esc(x.score) + '</b>' : '') + '</div>';
  }
  function when(g, short) { return g.state === 'in' ? '<em class="live">' + esc(g.detail.replace(' - ', ' · ')) + '</em>' : g.state === 'post' ? '<em>' + esc(g.detail) + '</em>' : '<em>' + (short ? '' : esc(day(g.ms)) + ' · ') + esc(clock(g.ms)) + '</em>'; }

  function scores() {
    var now = Date.now(), today = key(now), all = {}, list;
    S.day.forEach(function (g) { all[g.id] = g; });
    Object.keys(S.g).forEach(function (id) { all[id] = all[id] || S.g[id]; });
    list = Object.keys(all).map(function (id) { return all[id]; }).filter(function (g) { return !g.off; });
    var by = function (a, b) { return a.ms - b.ms; };
    var cur = list.filter(function (g) { return key(g.ms) === today || g.state === 'in'; }).sort(function (a, b) { return (b.state === 'in') - (a.state === 'in') || a.ms - b.ms; });
    var next = list.filter(function (g) { return g.state === 'pre' && key(g.ms) > today; }).sort(by);
    var nk = next[0] && key(next[0].ms); next = next.filter(function (g) { return key(g.ms) === nk; });
    if (!cur.length) cur = list.filter(function (g) { return g.state === 'post'; }).sort(by).slice(-2);
    function block(title, a, cls) {
      return a.length ? '<div class="day' + (cls || '') + '"><div class="h3" role="heading" aria-level="3">' + esc(title) + '</div><div class="gs">' + a.map(function (g) {
        var label = BOWL[g.id] ? BOWL[g.id] + ' · Playoff' : g.note.replace(/College Football Playoff (Quarterfinal|Semifinal) at the /, '').replace(/ Pres(ented|\.) by.*$/, '');
        return '<div class="sg ' + g.state + '">' + '<div class="lb">' + esc(label) + '</div>' + (S.g[g.id] ? sides(g.id) : g.t).map(function (x) { return team(x, g, 34); }).join('') + '<div class="mt">' + when(g, cls) + (g.state !== 'post' && g.tv ? '<i>' + esc(g.tv) + '</i>' : '') + '</div></div>';
      }).join('') + '</div></div>' : '';
    }
    var live = cur.some(function (g) { return g.state === 'in'; });
    return [block((key(cur.length ? cur[0].ms : now) === today ? 'Today' : 'Latest finals') + (live ? ', live' : ''), cur), block(next[0] ? 'Next: ' + day(next[0].ms) : '', next, ' nx')];
  }

  function game(id) {
    var g = S.g[id]; if (!g) return '';
    return '<div class="bg ' + g.state + '">' + sides(id).map(function (x) { return team(x, g, 24); }).join('') + '<div class="mt">' + when(g) + '<i>' + esc([BOWL[id], g.state === 'post' ? '' : g.tv.split('/')[0]].filter(Boolean).join(' · ')) + '</i></div></div>';
  }
  function bracket() {
    var ch = winner('401874322');
    return '<div class="bk"><div class="bt"><div class="h2" role="heading" aria-level="2"><span>The</span> bracket</div><div class="st">' + (ch ? 'National champion: ' + esc(ch.name) : 'Title game Jan. 25 in Las Vegas') + '</div></div><div class="tree">' + ROUNDS.map(function (r, i) {
      return '<section class="r r' + i + '"><div class="h3" role="heading" aria-level="3">' + r.t + '</div><div class="col">' + r.g.map(function (id) { return '<div class="sl">' + game(id) + '</div>'; }).join('') + '</div></section>';
    }).join('') + '</div></div>';
  }

  var CSS =
    '#gbm-cfp{box-sizing:border-box;--b:#0021a5;--o:#fa4616;--k:#07142f;display:block;width:100%;max-width:1264px;margin:0 0 34px;color:var(--k);font:600 15px/1.3 Barlow,Arial,sans-serif;text-align:left}' +
    '#gbm-cfp *{box-sizing:border-box}#gbm-cfp .h2,#gbm-cfp .h3,#gbm-cfp em,#gbm-cfp i,#gbm-cfp sup{margin:0;padding:0;font-style:normal;border:0;background:none}' +
    '#gbm-cfp img{display:block;object-fit:contain;flex:none;margin:0!important;border-radius:0!important;box-shadow:none!important}' +
    /* scores */
    '#gbm-cfp .bk+.day{margin-top:34px}#gbm-cfp .day .h3{font:800 24px/1 "Barlow Condensed",Barlow,sans-serif;letter-spacing:-.005em;color:var(--k);padding-bottom:12px}' +
    '#gbm-cfp .gs{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}' +
    '#gbm-cfp .sg{position:relative;min-width:0;padding:14px 16px 12px;border-radius:14px;background:#fff;box-shadow:0 1px 1px #07142f14,0 4px 8px -2px #07142f1f,0 18px 30px -14px #07142f4d}' +
    '#gbm-cfp .lb{font-size:13px;line-height:1.2;color:#55627d;padding-bottom:7px}' +
    '#gbm-cfp .tm{display:flex;align-items:center;gap:10px;min-width:0}#gbm-cfp .tm span{flex:1;min-width:0;font-weight:700;letter-spacing:-.005em}' +
    '#gbm-cfp .tm sup{display:inline-block;vertical-align:baseline;position:static;font-size:.72em;line-height:1;font-weight:700;margin-right:5px;color:#55627d}' +
    '#gbm-cfp .tm b,#gbm-cfp .tm i,#gbm-cfp .tm span{color:inherit}#gbm-cfp .tm b{font:800 24px/1 "Barlow Condensed",Barlow,sans-serif;font-variant-numeric:tabular-nums}#gbm-cfp .tm.l{color:#5a6780}#gbm-cfp .tm.w span,#gbm-cfp .tm.w b{font-weight:800}' +
    '#gbm-cfp .sg .tm{min-height:42px;font-size:19px}#gbm-cfp .sg .tm b{font-size:38px;letter-spacing:-.01em}#gbm-cfp .sg .tm.w b{color:var(--b)}' +
    '@media(min-width:1100px){#gbm-cfp .nx .gs{grid-template-columns:repeat(auto-fit,minmax(225px,1fr))}}' +
    '#gbm-cfp .mt{display:flex;justify-content:space-between;gap:10px;font-size:13px;line-height:1.25;color:#55627d;padding-top:7px}#gbm-cfp .mt .live{color:#c53406;font-weight:800}' +
    '#gbm-cfp .mt .live:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--o);margin-right:6px}' +
    '#gbm-cfp .nl{flex:none;width:24px;height:24px}' +
    /* bracket: one blue field, lit from the top left, with the white games standing on it */
    '#gbm-cfp .bk{position:relative;margin-top:30px;padding:26px 28px 32px;border-radius:18px;color:#fff;background:radial-gradient(120% 90% at 12% 0%,#1d47d8 0%,#0021a5 46%,#001a86 100%);box-shadow:0 2px 2px #07142f26,0 26px 44px -22px #0021a599,inset 0 1px 0 #ffffff40}' +
    '#gbm-cfp .bt{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding-bottom:20px}#gbm-cfp .bt .st{font-weight:600;color:#dbe4ff;padding-bottom:5px}' +
    '#gbm-cfp .bt .h2{font:800 clamp(50px,6.4vw,84px)/.8 "Barlow Condensed",Barlow,sans-serif;letter-spacing:-.025em;text-transform:uppercase;color:#fff;transform:skewX(-7deg);transform-origin:0 100%;text-shadow:0 1px 0 #cfd9f6,0 2px 0 #a9b9e6,0 3px 0 #7f95d3,0 4px 0 #5a73bd,0 5px 1px #00104f,0 12px 16px #000b3aa6}' +
    '#gbm-cfp .bt .h2 span{display:block;font-size:.4em;line-height:1;letter-spacing:0;color:#fff;margin:0 0 .12em -.27em;text-shadow:0 2px 4px #000b3a99}' +
    '#gbm-cfp .r>.h3{font:700 15px/1 Barlow,sans-serif;color:#dbe4ff;padding-bottom:12px}' +
    '#gbm-cfp .bg{position:relative;z-index:1;padding:8px 12px 9px;border-radius:11px;background:linear-gradient(180deg,#fff,#f1f4fc);color:var(--k);box-shadow:0 1px 0 #fff inset,0 2px 2px #00104f59,0 12px 18px -8px #000b3acc}' +
    '#gbm-cfp .bg .tm{min-height:31px;gap:8px;font-size:16px}#gbm-cfp .bg .mt{padding-top:5px;font-size:12.5px}#gbm-cfp .bg .tm.tbd{color:#5a6780}#gbm-cfp .bg .tm.tbd span{font-weight:600}' +
    '#gbm-cfp .bg.in{box-shadow:0 0 0 3px var(--o),0 12px 18px -8px #000b3acc}' +
    '#gbm-cfp .r+.r{margin-top:24px}#gbm-cfp .col{display:grid;gap:12px}' +
    '@media(min-width:600px) and (max-width:979px){#gbm-cfp .col{grid-template-columns:1fr 1fr}#gbm-cfp .r3 .col{grid-template-columns:1fr}}' +
    /* desktop tree: four columns, each game centered on the two that feed it, drawn lines between */
    '@media(min-width:980px){#gbm-cfp .tree{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 44px}#gbm-cfp .r,#gbm-cfp .r+.r{margin:0;display:flex;flex-direction:column}' +
    '#gbm-cfp .col{flex:1;display:flex;flex-direction:column;gap:0}#gbm-cfp .sl{flex:1;display:flex;flex-direction:column;justify-content:center;position:relative;padding:8px 0}' +
    '#gbm-cfp .r0 .sl:after,#gbm-cfp .r1 .sl:after,#gbm-cfp .r2 .sl:after{content:"";position:absolute;left:100%;top:50%;width:22px;border-top:2px solid #ffffffb3}#gbm-cfp .r0 .sl:after{width:44px}' +
    '#gbm-cfp .r1 .sl:nth-child(odd):after,#gbm-cfp .r2 .sl:nth-child(odd):after{height:50%;border-right:2px solid #ffffffb3;border-top-right-radius:8px}' +
    '#gbm-cfp .r1 .sl:nth-child(even):after,#gbm-cfp .r2 .sl:nth-child(even):after{top:auto;bottom:calc(50% - 1px);height:50%;border-top:0;border-right:2px solid #ffffffb3;border-bottom:2px solid #ffffffb3;border-bottom-right-radius:8px}' +
    '#gbm-cfp .r2 .sl:before,#gbm-cfp .r3 .sl:before{content:"";position:absolute;right:100%;top:50%;width:22px;border-top:2px solid #ffffffb3}}' +
    '@media(max-width:599px){#gbm-cfp{padding:0 18px}#gbm-cfp .bk{margin-left:-18px;margin-right:-18px;padding:22px 18px 26px;border-radius:0}#gbm-cfp .bt{display:block}#gbm-cfp .bt .st{padding-top:12px}' +
    /* phones: games two across, and the next slate as one quiet list */
    '#gbm-cfp .col{grid-template-columns:1fr 1fr;gap:10px}#gbm-cfp .r3 .col{grid-template-columns:1fr}#gbm-cfp .sl{min-width:0;display:grid}#gbm-cfp .bg{padding:8px 10px}#gbm-cfp .bg .tm{gap:6px;font-size:clamp(13px,3.75vw,15px)}#gbm-cfp .bg .tm span{white-space:nowrap;letter-spacing:-.025em}#gbm-cfp .bg .tm b{font-size:22px}#gbm-cfp .bg .tm img,#gbm-cfp .bg .nl{width:20px;height:20px}#gbm-cfp .bg .tm sup{display:none}#gbm-cfp .r:not(.r3) .bg .mt{display:block}#gbm-cfp .r:not(.r3) .bg .mt i{display:block}' +
    '#gbm-cfp .nx .gs{display:block;padding:2px 16px;border-radius:14px;background:#fff;box-shadow:0 1px 1px #07142f14,0 4px 8px -2px #07142f1f,0 18px 30px -14px #07142f4d}#gbm-cfp .nx .sg{display:grid;grid-template-columns:1fr auto;gap:0 12px;padding:11px 0;border-radius:0;box-shadow:none}#gbm-cfp .nx .sg+.sg{border-top:1px solid #dfe5f1}#gbm-cfp .nx .lb{display:none}#gbm-cfp .nx .tm{grid-column:1;min-height:28px;font-size:17px}#gbm-cfp .nx .tm img{width:22px;height:22px}#gbm-cfp .nx .mt{grid-column:2;grid-row:1/3;display:block;padding:0;text-align:right;align-self:center;font-size:14px}#gbm-cfp .nx .mt em{display:block;color:var(--k);font-weight:700}}' +
    /* the page cover stays for shares and story cards; here the live board replaces it */
    'html.gbm-cfp-on #gbm-hero{display:none!important}';

  function paint() {
    if (!S.root) return;
    var d = scores(), h = d[0] + bracket() + d[1]; if (h === S.html) return;
    S.html = h; S.root.innerHTML = '<style>' + CSS + '</style>' + h;
  }
  function mount() {
    if (!on()) { if (S.root) S.root.remove(); document.documentElement.classList.remove('gbm-cfp-on'); return; }
    var d = document.querySelector('[data-hook="post-description"]'); if (!d || Object.keys(S.g).length < 11) return;
    if (!S.root) { S.root = document.createElement('section'); S.root.id = ID; S.root.setAttribute('aria-label', 'Live playoff scores and bracket'); }
    if (S.root.nextElementSibling !== d) d.parentNode.insertBefore(S.root, d);
    document.documentElement.classList.add('gbm-cfp-on'); paint();
  }
  function read(q, i) { i = i || 0; return fetch(HOSTS[i] + FEED + q + '&_=' + Math.floor(Date.now() / 15000), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { if (!Array.isArray(j.events)) throw 0; return j.events.map(trim).filter(Boolean); }).catch(function (e) { if (i < HOSTS.length - 1) return read(q, i + 1); throw e; }); }
  function get() {
    clearTimeout(S.timer);
    if (!on()) return;
    if (document.hidden && S.at) { S.timer = setTimeout(get, 30000); return; }
    var now = Date.now(), H = 3600000;
    Promise.all([read('dates=2026&seasontype=3&week=999&limit=300')].concat([now - 6 * H, now + 18 * H].map(function (t) { return read('groups=80&limit=60&dates=' + key(t)).catch(function () { return []; }); }))).then(function (a) {
      var want = {}, g = {}, n = 0; ROUNDS.forEach(function (r) { r.g.forEach(function (id) { want[id] = 1; }); });
      a[0].forEach(function (x) { if (want[x.id]) { g[x.id] = x; n++; } });
      if (n < 11) throw 0;
      S.g = g; S.day = a[1].concat(a[2]); S.at = now; mount();
      var busy = S.day.some(function (x) { return x.state === 'in' || (x.state === 'pre' && Math.abs(x.ms - now) < 20 * 60000); });
      S.timer = setTimeout(get, busy ? 20000 : 600000);
    }).catch(function () { S.timer = setTimeout(get, 60000); });
  }
  get();
  // Wix can redraw the story; put the board back if it does.
  setInterval(mount, 1200);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && on()) get(); });
  ['popstate', 'gbmroutechange'].forEach(function (e) { window.addEventListener(e, function () { setTimeout(function () { mount(); if (on()) get(); }, 300); }); });
})();
