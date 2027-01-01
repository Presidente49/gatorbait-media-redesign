/* One bundle, two pages: the Recruiting section (signing class, 2028, targets) and the Transfer Portal section (isP(): leaving, who is back, coming in).
   Neither page carries the other's lists; Recruiting keeps one link to the portal page at #portal, where old links land.
   GatorBait Florida recruiting tracker: football, plus one closed Basketball group (recruits.json `basketball`). Data: recruiting/recruits.json and, for the Transfer Portal section, recruiting/portal.json.
   Rules: skills/gatorbait-writer/references/RECRUITING-DESK.md. Every ranking names its service and the date it was read. A verbal
   commitment is not a signing. A portal move is verified only by the player, the school or two named outlets. No empty values. Stars are a
   service's own count with its read date (ratings[].stars); the only photos are Florida Athletics' signee portraits, drawn by the Signee Board.
   The Signee Board (sports-live/recruiting-board.js, a second bundle) draws the 27 signees as photo cards at the top; this file draws the rest.
   Compact by design below the board: it sits above the Recruiting section's story list, so the summaries show and every list is a closed <details>. */
(function () {
  'use strict';
  var BUILD = '__BUILD__', FEED = 'https://presidente49.github.io/gatorbait-media-redesign/recruiting/recruits.json';
  var PFEED = 'https://presidente49.github.io/gatorbait-media-redesign/recruiting/portal.json';
  var SNAP = /*RECRUITS*/null/*RECRUITS-END*/;
  var PSNAP = /*PORTAL*/null/*PORTAL-END*/;
  /* Keys that never travel to this bundle. The build reads this same pattern to make both snapshots. `bio` and `photo` are the Signee Board's
     (its own bundle carries them); `stars` now travels, as a service's count inside ratings. */
  var DROP = /^(note|inGatorBaitPost|reportedUnverified|result|sourceLog|bio|photo)$/;
  var CFG = window.__GBM_RECRUIT_CFG__ || {};
  var ROUTE = CFG.route ? new RegExp(CFG.route) : /^\/(recruiting|gatorbait-media-blogs\/categories\/(gator-recruiting|transfer-portal))\/?$/;
  function isP() { return CFG.portal != null ? !!CFG.portal : /\/transfer-portal\/?$/.test(location.pathname || ''); }
  /* Roster news in recruits.json (who re-signed, who is in the portal) belongs to the portal page, not to Recruiting. */
  var ROSTER = /^Roster retention|\bportal\b|\bre-?signs?\b|\bretention\b|\bis back\b/i;
  var BANNED = /gator\s*country|gatorcountry/i;
  var WAIT = 400; /* ms the first paint waits for fresher data, so the page is drawn once and the stories under it never move */
  var WAITB = 1500; /* ms it waits when the Signee Board bundle is still on its way (the loader starts it beside this one) */
  var MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var ST = { AL: 'Ala.', AK: 'Alaska', AZ: 'Ariz.', AR: 'Ark.', CA: 'Calif.', CO: 'Colo.', CT: 'Conn.', DE: 'Del.', DC: 'D.C.', FL: 'Fla.', GA: 'Ga.', HI: 'Hawaii', ID: 'Idaho', IL: 'Ill.', IN: 'Ind.', IA: 'Iowa', KS: 'Kan.', KY: 'Ky.', LA: 'La.', ME: 'Maine', MD: 'Md.', MA: 'Mass.', MI: 'Mich.', MN: 'Minn.', MS: 'Miss.', MO: 'Mo.', MT: 'Mont.', NE: 'Neb.', NV: 'Nev.', NH: 'N.H.', NJ: 'N.J.', NM: 'N.M.', NY: 'N.Y.', NC: 'N.C.', ND: 'N.D.', OH: 'Ohio', OK: 'Okla.', OR: 'Ore.', PA: 'Pa.', RI: 'R.I.', SC: 'S.C.', SD: 'S.D.', TN: 'Tenn.', TX: 'Texas', UT: 'Utah', VT: 'Vt.', VA: 'Va.', WA: 'Wash.', WV: 'W.Va.', WI: 'Wis.', WY: 'Wyo.' };
  /* Position group, the positions it holds, and its column on wide screens: 0 offense, 1 defense and specialists. */
  var GROUPS = [['Quarterback', ['QB'], 0], ['Running back', ['RB'], 0], ['Wide receiver', ['WR'], 0], ['Tight end', ['TE'], 0], ['Offensive line', ['OT', 'IOL', 'OL', 'OG', 'C'], 0], ['Defensive line', ['DL', 'DT', 'DE'], 1], ['Edge', ['Edge', 'EDGE'], 1], ['Linebacker', ['LB', 'ILB', 'OLB'], 1], ['Cornerback', ['CB'], 1], ['Safety', ['S', 'DB'], 1], ['Athlete', ['ATH'], 1], ['Specialists', ['K', 'P', 'LS'], 1]];
  var HOSTS = [[/(^|\.)247sports\.com$/, '247Sports'], [/(^|\.)espn\.com$/, 'ESPN'], [/(^|\.)wruf\.com$/, 'WRUF'], [/(^|\.)si\.com$/, 'SI'], [/(^|\.)gatorbaitmedia\.com$/, 'GatorBait'], [/(^|\.)floridagators\.com$/, 'FloridaGators.com'], [/(^|\.)saturdaydownsouth\.com$/, 'Saturday Down South'], [/(^|\.)on3\.com$/, 'On3'], [/(^|\.)rivals\.com$/, 'Rivals'], [/(^|\.)(x|twitter)\.com$/, 'X'], [/(^|\.)instagram\.com$/, 'Instagram'], [/(^|\.)gainesville\.com$/, 'Gainesville Sun'], [/(^|\.)yahoo\.com$/, 'Yahoo Sports'], [/(^|\.)hailfloridahail\.com$/, 'Hail Florida Hail'], [/(^|\.)news4jax\.com$/, 'News4JAX'], [/(^|\.)wcjb\.com$/, 'WCJB'], [/ncaa/, 'NCAA']];
  var PLAYER = ['player', 'players'];
  /* Class-rank tiles name the service for what it is. */
  var TILE = { '247Sports Composite': '247Sports Composite (blend of all services)', '247Sports': '247Sports’ own ranking' };
  var SPORT = { football: 'Football', 'mens-basketball': 'Men\'s basketball', 'womens-basketball': 'Women\'s basketball' };
  var T0 = null, D0 = null, live = null, RAW = null, feedP = null, first = true, pending = false, shown = null;
  var livePortal = null, portalP = null, shownP = null, jumped = null;
  /* Set at each draw: the page's "As of" date (a line repeats its read date only when it differs) and GatorBait story dates by URL. */
  var ASOF = '', STORY = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function has(v) { return v !== null && v !== undefined && v !== ''; }
  function url(u) { return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) && !BANNED.test(u) ? u : ''; }
  function date(iso, noYear) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); if (!m) return ''; return MONTHS[+m[2] - 1] + ' ' + (+m[3]) + (noYear ? '' : ', ' + m[1]); }
  function height(h) { var m = /^(\d)-(\d{1,2})(\.5)?$/.exec(h || ''); return m ? m[1] + '-' + m[2] + (m[3] ? ' 1/2' : '') : ''; }
  function size(r) { var h = height(r.height), w = has(r.weight) ? String(r.weight) : ''; return h && w ? h + ', ' + w : h || (w ? w + ' pounds' : ''); }
  function town(r) { var s = has(r.state) ? (ST[r.state] || r.state) : ''; return has(r.city) ? r.city + (s ? ', ' + s : '') : s; }
  function host(u) { try { var h = new URL(u).hostname.replace(/^www\./, ''); for (var i = 0; i < HOSTS.length; i++) if (HOSTS[i][0].test(h)) return HOSTS[i][1]; return h; } catch (e) { return ''; } }
  function link(u, label) { u = url(u); return u && /^https:\/\/(?:www\.)?gatorbaitmedia\.com(?:[\/?#]|$)/.test(u) ? '<a href="' + esc(u) + '">' + esc(label) + '</a>' : esc(label); }
  function count(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function slim(k, v) { return v === null || DROP.test(k) ? undefined : v; }
  function onRoute() { return !!CFG.force || ROUTE.test(location.pathname || ''); }
  function keep() { return CFG.keep != null ? !!CFG.keep : /\/categories\//.test(location.pathname || ''); }

  /* A rating is shown only with a service, a read date and at least one number. */
  function ratings(r) {
    return (r.ratings || []).filter(function (x) { return x && has(x.service) && /^\d{4}-\d{2}-\d{2}/.test(x.readDate || '') && !BANNED.test(x.service) && (has(x.stars) || has(x.rating) || has(x.nationalRank) || has(x.positionRank) || has(x.stateRank)); });
  }
  function ratingHtml(x) {
    var p = [];
    if (has(x.stars)) p.push(esc(x.stars) + '-star');
    if (has(x.rating)) p.push('Rating ' + esc(x.rating));
    if (has(x.nationalRank)) p.push('No. ' + esc(x.nationalRank) + ' overall');
    if (has(x.positionRank)) p.push('No. ' + esc(x.positionRank) + ' at position');
    if (has(x.stateRank)) p.push('No. ' + esc(x.stateRank) + ' in state');
    return '<li><b>' + link(x.url, x.service) + '</b> ' + p.join(' · ') + readOn(x.readDate) + '</li>';
  }
  /* "Read <date>" only where it differs from the page's "As of" date. */
  function readOn(d, plain) { return date(d) && d !== ASOF ? (plain ? 'Read ' + esc(date(d)) : ' <small>Read ' + esc(date(d)) + '</small>') : ''; }
  function sources(r) {
    var seen = {}, out = [];
    (r.sources || []).forEach(function (u) { if (!url(u)) return; var h = host(u); seen[h] = (seen[h] || 0) + 1; out.push([u, h, seen[h]]); });
    /* A GatorBait story is labeled by its date ("GatorBait, Nov. 16"); other repeats of one outlet are numbered. */
    return out.map(function (s) { var st = s[1] === 'GatorBait' && STORY[s[0]]; return link(s[0], st ? 'GatorBait, ' + date(st, 1) : s[1] + (seen[s[1]] > 1 ? ' ' + s[2] : '')); }).join(' · ');
  }
  function badge(r) {
    return (r.status === 'Signed' ? '<span class="rt-b ok">Signed</span>' : '') +
      (r.bubble ? '<span class="rt-b un">On the bubble</span>' : '') +
      (r.verified === true ? '' : '<span class="rt-b un">Single report, unconfirmed</span>');
  }
  function left(r) {
    var a = r.status === 'Flipped' ? 'Flipped' + (has(r.flippedTo) ? ' to ' + r.flippedTo : '') : 'Decommitted';
    return esc(a + (date(r.statusDate) ? ' ' + date(r.statusDate) : '')) + (date(r.commitDate) ? '<small>Had committed ' + esc(date(r.commitDate)) + '</small>' : '');
  }
  /* One player. A field with nothing read is left out, never shown empty. mode: 'commit', 'left' or ''. */
  function card(r, lvl, mode) {
    var rs = ratings(r), meta = [r.position, size(r)].filter(has).join(' · '), rows = '';
    function dd(label, html) { if (html) rows += '<div><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
    dd('High school', has(r.highSchool) ? esc(r.highSchool) + (town(r) ? '<small>' + esc(town(r)) + '</small>' : '') : esc(town(r)));
    if (mode === 'left') dd('Status', left(r));
    if (mode === 'commit') { dd('Committed', esc(date(r.commitDate))); if (r.status === 'Signed') dd('Signed', esc(date(r.signedDate))); }
    dd('Ratings', rs.length ? '<ul class="rt-r">' + rs.map(ratingHtml).join('') + '</ul>' : '');
    dd('Sources', sources(r));
    return '<li class="rt-card"><div class="rt-ct"><h' + lvl + ' class="rt-nm">' + esc(has(r.display) ? r.display : r.name) + '</h' + lvl + '>' + badge(r) + '</div>' +
      (meta ? '<p class="rt-mm">' + esc(meta) + '</p>' : '') +
      (has(r.publicNote) && !BANNED.test(r.publicNote) ? '<p class="rt-nt">' + esc(r.publicNote) + '</p>' : '') +
      (rows ? '<dl>' + rows + '</dl>' : '') + '</li>';
  }
  function cards(rows, lvl, mode) { return '<ul class="rt-cards">' + rows.map(function (r) { return card(r, lvl, mode); }).join('') + '</ul>'; }
  /* A closed disclosure: heading and count in the summary, the list inside. Native <details>, so keyboard and screen readers work unaided. */
  function fold(id, lvl, title, n, unit, body) {
    return '<details id="' + id + '"><summary><h' + lvl + '>' + esc(title) + '</h' + lvl + '>' +
      (n == null ? '' : '<span class="rt-gc">' + n + '<span class="rt-sr"> ' + unit[n === 1 ? 0 : 1] + '</span></span>') +
      '<span class="rt-ch" aria-hidden="true"></span></summary><div class="rt-pn">' + body + '</div></details>';
  }
  function pick(D, year, status) { return D.recruits.filter(function (r) { return r && has(r.name) && !BANNED.test(JSON.stringify(r)) && (!year || r.classYear === year) && status.indexOf(r.status) > -1; }); }

  /* Transfer Portal (recruiting/portal.json). Leaving, Coming in and Portal targets are closed groups, drawn only once they have rows.
     The one exception is Coming in, which says so plainly when it is empty. With no rows at all the section says so in one line with
     the football window, and gives the basketball windows on a smaller line.
     Notes for a group with no rows (Florida's stated plan) go in one closed "Florida's portal plan" group; a note that only says a
     list is empty is not drawn. Window dates show only with a primary source. */
  var PGROUPS = [['leaving', 'Leaving'], ['coming', 'Coming in'], ['targets', 'Portal targets']];
  /* AP date ranges: Jan. 4-13, 2027; April 30-May 3, 2027; Dec. 30, 2026-Jan. 3, 2027. noYear drops a year the line already gave. */
  function span(a, b, noYear) {
    var x = /^(\d{4})-(\d{2})-(\d{2})$/.exec(a || ''), y = /^(\d{4})-(\d{2})-(\d{2})$/.exec(b || '');
    if (!x || !y || b < a) return '';
    if (a === b) return date(a, noYear);
    if (x[1] !== y[1]) return date(a) + '-' + date(b);
    return date(a, 1) + '-' + (x[2] === y[2] ? String(+y[3]) : date(b, 1)) + (noYear ? '' : ', ' + y[1]);
  }
  function prows(P, g) {
    return (Array.isArray(P[g]) ? P[g] : []).filter(function (r) { return r && has(r.name) && !BANNED.test(JSON.stringify(r)) && (r.sources || []).some(url); })
      .sort(function (a, b) { return a.statusDate === b.statusDate ? (a.name < b.name ? -1 : 1) : (a.statusDate || '') < (b.statusDate || '') ? 1 : -1; });
  }
  function pwindow(P) {
    var ws = ((P.meta || {}).windows || []).filter(function (x) { return x && has(x.label) && !BANNED.test(JSON.stringify(x)); });
    var ok = ws.filter(function (x) { return span(x.start, x.end) && url(x.sourceUrl); }), year = '';
    if (!ok.length) return '<p class="rt-pw">Window dates not yet confirmed.</p>';
    var one = ok.every(function (x) { return x.sourceUrl === ok[0].sourceUrl; });
    function by(x) { return /^NCAA$/.test(x.source || '') ? 'the NCAA' : (x.source || host(x.sourceUrl)); }
    /* Confirmed windows first, credited to their source; any sport still unconfirmed is said so after the credit, not under it. */
    var parts = ok.map(function (x) {
      var y = (x.end || '').slice(0, 4), s = span(x.start, x.end, year === y && y === (x.start || '').slice(0, 4));
      year = y; return esc(x.label) + ' <span class="rt-nw">' + esc(s) + '</span>' + (one ? '' : ' (per ' + link(x.sourceUrl, by(x)) + ')');
    });
    var later = ws.filter(function (x) { return ok.indexOf(x) < 0; }).map(function (x) { return esc(x.label); });
    return '<p class="rt-pw"><b>Windows.</b> ' + parts.join(' · ') + (one ? ', per ' + link(ok[0].sourceUrl, by(ok[0])) : '') + '.' +
      (later.length ? ' ' + later.join(' and ') + ': dates not yet confirmed.' : '') + '</p>';
  }
  function pratings(r) { return (Array.isArray(r.ratings) ? r.ratings : []).filter(function (x) { return x && has(x.service) && /^\d{4}-\d{2}-\d{2}/.test(x.readDate || '') && !BANNED.test(x.service) && (has(x.rating) || has(x.transferRank) || has(x.positionRank)); }); }
  function pratingHtml(x) {
    var p = [];
    if (has(x.rating)) p.push('Rating ' + esc(x.rating));
    if (has(x.transferRank)) p.push('No. ' + esc(x.transferRank) + ' among transfers');
    if (has(x.positionRank)) p.push('No. ' + esc(x.positionRank) + ' at position');
    return '<li><b>' + link(x.url, x.service) + '</b> ' + p.join(' · ') + readOn(x.readDate) + '</li>';
  }
  function pmove(r) {
    var to = has(r.destination) ? r.destination : '', d = date(r.statusDate);
    var t = { Announced: 'Announced plans to enter', Entered: 'Entered the portal', Committed: 'Committed to ' + to, Signed: 'Signed with ' + to, Enrolled: 'Enrolled at ' + to, Withdrew: 'Withdrew from the portal' }[r.status] || '';
    return t ? esc(t + (d ? ', ' + d : '')) + (r.status !== 'Entered' && date(r.enteredDate) ? '<small>Entered ' + esc(date(r.enteredDate)) + '</small>' : '') : '';
  }
  /* One portal player. Fields with nothing read are left out. g: 'leaving', 'coming' or 'targets'. */
  function pcard(r, g) {
    var rs = pratings(r), meta = [r.position, r.eligibility, r.sport !== 'football' ? SPORT[r.sport] : ''].filter(has).join(' · '), rows = '';
    function dd(label, h) { if (h) rows += '<div><dt>' + label + '</dt><dd>' + h + '</dd></div>'; }
    if (g === 'leaving') dd('Status', pmove(r));
    if (g === 'coming') { dd('From', esc(r.previousSchool || '')); dd('Committed', esc(date(r.commitDate))); if (r.status !== 'Committed') dd(esc(r.status), esc(date(r.statusDate))); }
    if (g === 'targets') { dd('School', esc(r.currentSchool || '')); dd('Portal', esc((r.status === 'Entered' ? 'Entered' : 'Announced plans to enter') + (date(r.statusDate) ? ', ' + date(r.statusDate) : ''))); dd('Florida', esc(r.floridaInterest || '')); }
    dd('Ratings', rs.length ? '<ul class="rt-r">' + rs.map(pratingHtml).join('') + '</ul>' : '');
    dd('Sources', sources(r) + readOn(r.readDate).replace(/^ /, ''));
    var b = (g === 'coming' && (r.status === 'Signed' || r.status === 'Enrolled') ? '<span class="rt-b ok">' + esc(r.status) + '</span>' : '') +
      (r.bubble ? '<span class="rt-b un">On the bubble</span>' : '') +
      (r.verified === true ? '' : '<span class="rt-b un">Single report, unconfirmed</span>');
    return '<li class="rt-card"><div class="rt-ct"><h4 class="rt-nm">' + esc(r.name) + '</h4>' + b + '</div>' + (meta ? '<p class="rt-mm">' + esc(meta) + '</p>' : '') +
      (has(r.publicNote) && !BANNED.test(r.publicNote) ? '<p class="rt-nt">' + esc(r.publicNote) + '</p>' : '') + (rows ? '<dl>' + rows + '</dl>' : '') + '</li>';
  }
  function pnote(s) { return '<p class="rt-pq">' + esc(s.text) + '<small>Source: ' + link(s.sourceUrl, s.source || host(s.sourceUrl)) + (date(s.readDate) && s.readDate !== ASOF ? ', read ' + esc(date(s.readDate)) : '') + '</small></p>'; }
  function pnotes(P, g) { return ((P.meta || {}).status || []).filter(function (s) { return s && s.group === g && has(s.text) && url(s.sourceUrl) && !BANNED.test(s.text + ' ' + (s.source || '')); }); }
  /* A group with rows. Its notes follow the cards; a note that says the list is empty is dropped beside rows of that sport. */
  function pgroup(P, g, title, rows) {
    var notes = pnotes(P, g).filter(function (s) { return !(s.empty === true && rows.some(function (r) { return r.sport === s.sport; })); }).map(pnote).join('');
    return fold('rt-p-' + g, 3, title, rows.length, PLAYER, '<ul class="rt-cards">' + rows.map(function (r) { return pcard(r, g); }).join('') + '</ul>' + (notes ? '<div class="rt-pqs">' + notes + '</div>' : ''));
  }
  /* Who is back: the re-signings in recruits.json latestMoves, newest first, each with its source, and the running story that has them all. */
  function pback(D) {
    var M = D.meta || {}, full = (M.stories || []).filter(function (s) { return s && /who is back/i.test(s.title || '') && url(s.url); })[0];
    var li = (M.latestMoves || []).filter(function (x) { return x && /^Roster retention: /.test(x.text || '') && date(x.date) && url(x.url) && !BANNED.test(JSON.stringify(x)); })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; })
      .map(function (x) { return '<p class="rt-pq">' + esc(x.text.slice(18)) + '<small>' + esc(date(x.date, 1)) + '. Source: ' + link(x.url, x.source || host(x.url)) + '</small></p>'; }).join('');
    return li || full ? fold('rt-p-back', 3, 'Who is back', null, PLAYER, (full ? '<p class="rt-pi">Recent announcements. The fuller list: ' + link(full.url, full.title) + '.</p>' : '') + '<div class="rt-pqs">' + li + '</div>') : '';
  }
  /* The Transfer Portal page: its own hero, the counts and windows beside the closed groups, then the sources. */
  function portal(D, P) {
    if (!P || !P.meta) return '';
    var rows = {}, total = 0, groups = '', plan = [], head;
    ASOF = P.meta.asOf || ASOF;
    PGROUPS.forEach(function (x) { rows[x[0]] = prows(P, x[0]); total += rows[x[0]].length; });
    PGROUPS.forEach(function (x) {
      if (rows[x[0]].length) groups += pgroup(P, x[0], x[1], rows[x[0]]);
      else {
        plan = plan.concat(pnotes(P, x[0]).filter(function (s) { return s.empty !== true; }));
        if (x[0] === 'coming') groups += fold('rt-p-coming', 3, x[1], 0, PLAYER, '<p class="rt-pi">No incoming transfer is confirmed yet.</p><div class="rt-pqs">' + pnotes(P, 'coming').map(pnote).join('') + '</div>');
      }
      if (x[0] === 'leaving') groups += pback(D);
    });
    if (plan.length) groups += fold('rt-p-plan', 3, 'Portal reports', plan.length, ['report', 'reports'], '<div class="rt-pqs">' + plan.map(pnote).join('') + '</div>');
    if (total) {
      head = '<p class="rt-ps">' + (date(P.meta.asOf) ? 'As of ' + esc(date(P.meta.asOf, 1)) + ': ' : '') + '<b>' + rows.leaving.length + '</b> leaving · <b>' + rows.coming.length + '</b> coming in · <b>' + rows.targets.length + '</b> ' + (rows.targets.length === 1 ? 'target' : 'targets') + '</p>' + pwindow(P);
    } else {
      var ws = (P.meta.windows || []).filter(function (x) { return x && has(x.label) && url(x.sourceUrl) && span(x.start, x.end) && !BANNED.test(JSON.stringify(x)); });
      var fb = ws.filter(function (x) { return x.sport === 'football'; })[0], other = ws.filter(function (x) { return x.sport !== 'football'; });
      var by = ws.length && ws.every(function (x) { return x.sourceUrl === ws[0].sourceUrl; }) ? ws[0] : fb;
      head = '<p class="rt-ps">Football portal window: ' + (fb ? '<span class="rt-nw">' + esc(span(fb.start, fb.end, 1)) + '</span>' : 'dates not yet confirmed') + (!other.length && fb && by ? ', per ' + link(by.sourceUrl, /^NCAA$/.test(by.source || '') ? 'the NCAA' : (by.source || host(by.sourceUrl))) : '') + '. No Florida entry is confirmed yet' + (plan.length ? '; reports are below' : '') + '.</p>' +
        (!other.length ? '' : '<p class="rt-pw">' + other.map(function (x) { return esc(x.label) + ' <span class="rt-nw">' + esc(span(x.start, x.end, 1)) + '</span>'; }).join(' · ') +
        (by ? (other.length ? '. ' : '') + 'Dates per ' + link(by.sourceUrl, /^NCAA$/.test(by.source || '') ? 'the NCAA' : (by.source || host(by.sourceUrl))) + '.' : '') + '</p>');
    }
    return '<div class="rt-w rt-wh"><header class="rt-hero"><h1 id="rt-h">Florida Transfer Portal Tracker</h1><p class="rt-intro">Who is leaving, who is back and who is coming in, with the source for each.</p><p class="rt-asof">As of <b>' + esc(date(P.meta.asOf)) + '</b></p></header></div>' +
      '<div class="rt-w"><div class="rt-in"><div class="rt-side"><section id="portal" class="rt-port" aria-labelledby="rt-ph"><h2 id="rt-ph">Moves and dates</h2>' + head + '</section></div>' +
      '<div class="rt-list"><section class="rt-more" aria-labelledby="rt-mh"><h2 id="rt-mh" class="rt-sr">Portal lists and sources</h2>' + groups +
      fold('rt-g-sources', 3, 'Sources and method', null, PLAYER, '<div class="rt-src">' + pmethod(P) + '<p>Spot an error? <a href="https://www.gatorbaitmedia.com/contact">Tell GatorBait</a>.</p></div>') + '</section></div></div></div>';
  }
  /* What the Sources and method group says about the portal: the verification rule, what was read and what could not be. */
  function pmethod(P) {
    if (!P || !P.meta) return '';
    var M = P.meta, read = [], miss = [];
    (M.sourcesRead || []).forEach(function (s) { if (!s || !has(s.label) || BANNED.test(s.label + ' ' + (s.url || ''))) return; if (s.ok === false) miss.push(esc(s.label)); else read.push(url(s.url) ? link(s.url, s.label) : esc(s.label)); });
    return '<p><b>Transfer portal.</b> A move is listed when the player announced it, the school confirmed it or two named outlets reported it; one outlet\'s report is marked "Single report, unconfirmed." Window dates are shown only from a primary source, the NCAA or the school quoting it.' +
      (read.length ? ' Read ' + esc(date(M.asOf)) + ': ' + read.join(' · ') + '.' : '') + (miss.length ? ' Could not be read: ' + miss.join('; ') + '.' : '') + '</p>';
  }
  /* Basketball (recruits.json `basketball`): one closed group. Per team: class rank by service, the signees and commitments as the
     same cards the football lists use. Each team's portal moves are on the Transfer Portal page. */
  function bball(D) {
    var B = D.basketball, keepA = ASOF, n = 0, body = '';
    if (!B || !Array.isArray(B.teams)) return '';
    ASOF = B.asOf || ASOF;
    B.teams.forEach(function (t) {
      if (!t || t.sport === 'football' || !SPORT[t.sport]) return;
      var rows = (Array.isArray(t.recruits) ? t.recruits : []).filter(function (r) { return r && has(r.name) && !BANNED.test(JSON.stringify(r)) && (r.sources || []).some(url) && (r.status === 'Signed' || r.status === 'Committed'); });
      var ranks = (t.classRanks || []).filter(function (x) { return x && has(x.rank) && has(x.service) && date(x.readDate) && !BANNED.test(x.service) && (!x.secondhand || (has(x.secondhand.by) && date(x.secondhand.date))); })
        .map(function (x) { return x.secondhand ? esc(x.service) + ' No. ' + esc(x.rank) + ', ' + link(x.url, 'reported by ' + x.secondhand.by + ', ' + date(x.secondhand.date, 1)) : link(x.url, x.service) + ' No. ' + esc(x.rank) + readOn(x.readDate, 1).replace(/^Read/, ', read'); });
      n += rows.length;
      body += '<h3 class="rt-sub">' + esc(SPORT[t.sport]) + (has(t.classYear) ? ', ' + esc(t.classYear) + ' class' : '') + ' <span class="rt-gc">' + rows.length + '<span class="rt-sr"> ' + PLAYER[rows.length === 1 ? 0 : 1] + '</span></span></h3>' +
        (ranks.length ? '<p class="rt-pi">Class rank: ' + ranks.join(' · ') + '.</p>' : '') +
        (rows.length ? cards(rows, 4, 'commit') : '<p class="rt-pi">No signee or commitment has been confirmed yet.</p>');
    });
    var out = body ? fold('rt-g-basketball', 2, 'Basketball', n, PLAYER, '<p class="rt-pi">Florida men’s and women’s basketball: high school signees and commitments.' + (date(B.asOf) ? ' As of ' + esc(date(B.asOf)) + '.' : '') + '</p>' + body) : '';
    ASOF = keepA;
    return out;
  }
  function bmethod(D) {
    var B = D.basketball, read = [], miss = [];
    if (!B || !Array.isArray(B.teams)) return '';
    (B.sourcesRead || []).forEach(function (s) { if (!s || !has(s.label) || BANNED.test(s.label + ' ' + (s.url || ''))) return; if (s.ok === false) miss.push(esc(s.label)); else read.push(url(s.url) ? link(s.url, s.label) : esc(s.label)); });
    return '<p><b>Basketball.</b> A player is shown as signed when Florida announced the signing and two named outlets reported it. Men’s heights and weights are 247Sports’ figures; women’s heights are the ones two outlets gave. Where ESPN or another outlet differs, the card says so.' +
      (read.length ? ' Read ' + esc(date(B.asOf)) + ': ' + read.join(' · ') + '.' : '') + (miss.length ? ' Could not be read: ' + miss.join('; ') + '.' : '') + '</p>';
  }
  function scope(D) { return D.basketball && Array.isArray(D.basketball.teams) ? 'The position groups, targets and departures report football. Basketball signees are in the Basketball group.' : 'This page reports football only.'; }

  function html(D, P) {
    var M = D.meta || {}, IN = ['Committed', 'Signed'], OUT = ['Decommitted', 'Flipped'];
    var c27 = pick(D, 2027, IN), c28 = pick(D, 2028, IN), tg = pick(D, 0, ['Target']), gone = pick(D, 0, OUT);
    var ranks = (M.classRanks || []).filter(function (x) { return x && has(x.rank) && has(x.service) && date(x.readDate) && !BANNED.test(x.service); });
    var direct = ranks.filter(function (x) { return !x.secondhand; }), second = ranks.filter(function (x) { return x.secondhand && has(x.secondhand.by) && date(x.secondhand.date); });
    ASOF = M.asOf || ''; STORY = {};
    (M.stories || []).forEach(function (s) { if (s && url(s.url) && date(s.date)) STORY[s.url] = s.date; });
    if (isP()) return portal(D, P);

    /* Summary: class ranks with service (named for what it is) and, if it differs from the page date, the read date; then counts by status. */
    var tiles = direct.map(function (x) { return '<div class="rt-tile"><p class="rt-big"><b>No. ' + esc(x.rank) + '</b> <span>' + (has(x.classYear) ? esc(x.classYear) + ' class' : 'class rank') + '</span></p><p class="rt-svc">' + link(x.url, TILE[x.service] || x.service) + '</p>' + readOn(x.readDate).replace(/^ /, '') + '</div>'; }).join('');
    /* Latest moves: the two newest sourced lines from meta.latestMoves. */
    var moves = (M.latestMoves || []).filter(function (x) { return x && has(x.text) && !ROSTER.test(x.text) && date(x.date) && url(x.url) && !BANNED.test(JSON.stringify(x)); })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }).slice(0, 2)
      .map(function (x) { return esc(x.text) + ', ' + (x.reported ? 'reported ' : '') + esc(date(x.date, 1)) + ' (' + link(x.url, x.source || host(x.url)) + ')'; });
    var years0 = [];
    D.recruits.forEach(function (r) { if (r && Number.isInteger(r.classYear) && years0.indexOf(r.classYear) < 0) years0.push(r.classYear); });
    years0.sort();
    var yl = years0.length > 1 ? years0.slice(0, -1).join(', ') + ' and ' + years0[years0.length - 1] : String(years0[0] || '');
    var years = [];
    D.recruits.forEach(function (r) { if (r && has(r.classYear) && years.indexOf(r.classYear) < 0) years.push(r.classYear); });
    var cnt = years.sort().map(function (y) {
      var s = pick(D, y, ['Signed']).length, c = pick(D, y, ['Committed']).length, t = pick(D, y, ['Target']).length, g = pick(D, y, OUT).length, p = [];
      if (s) p.push(s + ' signed'); if (c) p.push(c + ' committed'); if (t) p.push(count(t, 'target', 'targets')); if (g) p.push(count(g, 'departure', 'departures'));
      return p.length ? '<li><b>' + esc(y) + '</b> ' + p.join(' · ') + '</li>' : '';
    }).join('');
    var sp = M.signingPeriod || {}, confirmed = date(sp.start) && url(sp.sourceUrl);
    /* The hero (the page's one h1) sits above the Signee Board; the summary stays in the left column below it. */
    var hero = '<div class="rt-w rt-wh"><header class="rt-hero"><h1 id="rt-h">Florida Gators Recruiting Tracker</h1><p class="rt-intro">Every Florida football commitment and target' + (yl ? ' for ' + esc(yl) : '') + ', with the source for each.</p><p class="rt-asof">As of <b>' + esc(date(M.asOf)) + '</b></p></header></div>';
    /* A class rank that Florida's own release gives for a service we cannot read (ESPN) reads "ESPN: No. 5, per Florida's release, Dec. 2"; any other second-hand rank says when it was last re-read. */
    var top = '<div class="rt-top">' +
      '<section aria-labelledby="rt-sum"><h2 id="rt-sum" class="rt-sr">Class summary</h2>' +
      (tiles ? '<div class="rt-tiles">' + tiles + '</div>' : '') +
      (cnt ? '<ul class="rt-cnt">' + cnt + '</ul>' : '') +
      (moves.length ? '<p class="rt-lm"><b>Latest moves.</b> ' + moves.join(' · ') + '</p>' : '') +
      second.map(function (x) { return x.secondhand.release ? '<p class="rt-p">' + esc(x.service) + ': No. ' + esc(x.rank) + ', per ' + link(x.url, 'Florida\'s release') + ', ' + esc(date(x.secondhand.date, 1)) + '.</p>' : '<p class="rt-p">' + esc(x.service) + ': not re-read since ' + esc(date(x.secondhand.date, 1)) + ' (' + link(x.url, esc(x.secondhand.by) + ' reported No. ' + esc(x.rank)) + ').</p>'; }).join('') +
      '<p class="rt-sign"><b>Signing period.</b> ' + (confirmed ? 'The early period ' + (date(sp.end) && sp.end !== sp.start ? 'runs ' + esc(date(sp.start)) + ' to ' + esc(date(sp.end)) : (sp.start <= M.asOf ? 'is open now' : 'opens ' + esc(date(sp.start)))) + ', per ' + link(sp.sourceUrl, host(sp.sourceUrl) || 'the published calendar') + '.' : 'Dates are not yet confirmed.') + ' Commitments are verbal until a player signs.</p>' +
      '</section></div>';

    /* 2027 commitments: one closed group per position. Offense and defense are separate stacks, so an open group moves only what is under it. */
    var cols = ['', ''], used = [];
    GROUPS.forEach(function (g) {
      var m = c27.filter(function (r) { return g[1].indexOf(r.position) > -1; });
      if (!m.length) return; used = used.concat(m);
      cols[g[2]] += fold('rt-g-' + g[0].toLowerCase().replace(/[^a-z]+/g, '-'), 3, g[0], m.length, PLAYER, cards(m, 4, 'commit'));
    });
    var rest = c27.filter(function (r) { return used.indexOf(r) < 0; });
    if (rest.length) cols[1] += fold('rt-g-other', 3, 'Other', rest.length, PLAYER, cards(rest, 4, 'commit'));
    var stacks = cols.filter(has);
    var list = c27.length ? '<section class="rt-c27" aria-labelledby="rt-27"><div class="rt-lh"><h2 id="rt-27">Full list with sources <span class="rt-gc">' + c27.length + '<span class="rt-sr"> ' + PLAYER[c27.length === 1 ? 0 : 1] + '</span></span></h2><button type="button" class="rt-all" data-all="0"></button></div>' +
      '<div class="rt-cols' + (stacks.length < 2 ? ' rt-one' : '') + '">' + stacks.map(function (c) { return '<div class="rt-col">' + c + '</div>'; }).join('') + '</div></section>' : '';

    var more = '';
    if (c28.length) more += fold('rt-g-2028', 2, '2028 commitments', c28.length, PLAYER, '<p class="rt-pi">Early verbal commitments for the class after next.</p>' + cards(c28, 3, 'commit'));
    var bub = c28.concat(c27).filter(function (r) { return r.bubble; });
    if (bub.length) more += fold('rt-g-bubble', 2, 'On the bubble', bub.length, PLAYER, '<p class="rt-pi">Still listed as Florida commits by at least one outlet, but one service has dropped them. Nothing is confirmed either way until the player, the school or a second outlet reports it.</p>' + cards(bub, 3, 'commit'));
    if (tg.length) {
      var b = '<p class="rt-pi">Uncommitted high school players whom the outlets read for this page connect to Florida. A player with no badge is listed by two outlets; “Single report, unconfirmed” means one. This is not a ranking of Florida’s interest, and it is not a prediction.</p>', seen = [];
      [2027, 2028].forEach(function (y) { var m = tg.filter(function (r) { return r.classYear === y; }); seen = seen.concat(m); if (m.length) b += '<h3 class="rt-sub">Class of ' + y + ' <span class="rt-gc">' + m.length + '<span class="rt-sr"> ' + PLAYER[m.length === 1 ? 0 : 1] + '</span></span></h3>' + cards(m, 4, ''); });
      var o2 = tg.filter(function (r) { return seen.indexOf(r) < 0; });
      if (o2.length) b += '<h3 class="rt-sub">Other classes</h3>' + cards(o2, 4, '');
      more += fold('rt-g-targets', 2, 'High school targets', tg.length, PLAYER, b);
    }
    if (gone.length) more += fold('rt-g-departures', 2, 'Departures', gone.length, PLAYER, '<p class="rt-pi">Players who were committed to Florida in this cycle and are not now.</p>' + cards(gone, 3, 'left'));

    var st = (M.stories || []).filter(function (s) { return s && has(s.title) && !ROSTER.test(s.title) && /gatorbaitmedia\.com\//.test(url(s.url)); });
    if (st.length || url(M.storiesIndex)) more += fold('rt-g-stories', 2, 'GatorBait recruiting stories', st.length || null, ['story', 'stories'],
      '<ul class="rt-st">' + st.map(function (s) { return '<li>' + link(s.url, s.title) + (date(s.date) ? '<small>Published ' + esc(date(s.date)) + '. Rankings in a story are as of its date.</small>' : '') + '</li>'; }).join('') + '</ul>' +
      (keep() ? '<p class="rt-pi">The latest GatorBait recruiting stories follow this tracker.</p>' : url(M.storiesIndex) ? '<p class="rt-pi">' + link(M.storiesIndex, 'All GatorBait recruiting coverage') + '</p>' : ''));

    /* Basketball: after the football groups and stories, before Sources and method. Its own "as of" date; closed like the rest. */
    more += bball(D);

    var missing = (M.classRanks || []).filter(function (x) { return x && !has(x.rank) && has(x.service) && !BANNED.test(x.service); }).map(function (x) { return x.service; });
    var src = (M.sourcesRead || []).filter(function (s) { return !/gatorbaitmedia\.com/.test(s); }).map(function (s) { return url(s) ? link(s, host(s) + (/commits/.test(s) ? ' commit list' : /targets/.test(s) ? ' target list' : /roster/.test(s) ? ' roster' : '')) : (BANNED.test(s) ? '' : esc(String(s).replace(/\s*\(.*\)\s*$/, ''))); }).filter(has);
    (M.classRanks || []).forEach(function (x) { if (x && has(x.rank) && !x.secondhand && url(x.url)) src.push(link(x.url, x.service + ' team rankings')); });
    var ex = (M.excluded || []).filter(function (x) { return x && has(x.name) && has(x.reason) && !BANNED.test(x.reason); });
    more += fold('rt-g-sources', 2, 'Sources and method', null, PLAYER, '<div class="rt-src">' +
      '<p>Everything on this page was read on ' + esc(date(M.asOf)) + ' unless a line gives another date. A commitment or target with no badge was listed by two or more outlets that day; “Single report, unconfirmed” means one outlet did. No player’s own announcement was read for this update, and Florida does not comment on a recruit before he signs.</p>' +
      '<p>Ratings and rankings are shown exactly as each service listed them, with the service named and the date read. Services disagree, so where two were read, both appear. A star count is that service’s own; the Signing Class board at the top shows the stars Florida’s class bios give, each with its service named. Positions, heights and weights in the lists are the services’ (247Sports’ figures where 247Sports listed the player, ESPN’s otherwise); the board shows Florida’s own, from the same bios. Photos on the board are Florida Athletics’ official signing-day portraits.</p>' +
      second.map(function (x) { return x.secondhand.release ? '<p>' + esc(x.service) + '’s own class ranking could not be read for this page. The No. ' + esc(x.rank) + ' shown is the figure in Florida’s release of ' + esc(date(x.secondhand.date)) + '.</p>' : '<p>' + esc(x.service) + '’s own class ranking could not be read for this page. The last ' + esc(x.service) + ' figure we have is what ' + esc(x.secondhand.by) + ' reported on ' + esc(date(x.secondhand.date)) + '.</p>'; }).join('') +
      (missing.length ? '<p>' + esc(missing.join(' and ')) + ' could not be read on ' + esc(date(M.asOf)) + ', so no ' + esc(missing.join(' or ')) + ' ranking appears here.</p>' : '') +
      (confirmed ? '' : '<p>The dates of the early signing period are not yet confirmed' + (url(sp.sourceUrl) ? ' from ' + link(sp.sourceUrl, 'the NCAA recruiting calendar') : '') + '. This page will carry them once a primary source publishes them.</p>') +
      ex.map(function (x) { return '<p>Not listed: ' + esc(x.name) + '. ' + esc(x.reason) + '</p>'; }).join('') +
      (src.length ? '<p><b>Read for this update:</b> ' + src.join(' · ') + '.</p>' : '') + bmethod(D) +
      '<p>' + esc(scope(D)) + ' Spot an error? <a href="https://www.gatorbaitmedia.com/contact">Tell GatorBait</a>.</p></div>');

    /* The summary and the one link to the portal page share the left column on wide screens. */
    var board = '';
    try { board = window.__GBM_BOARD__ && window.__GBM_BOARD__.html ? window.__GBM_BOARD__.html(RAW) : ''; } catch (err) { board = ''; }
    return hero + board + '<div class="rt-w"><div class="rt-in"><div class="rt-side">' + top +
      '<section id="portal" class="rt-port" aria-labelledby="rt-ph"><h2 id="rt-ph">Transfer Portal</h2><p class="rt-go"><a href="/transfer-portal">See who is leaving, back and coming in</a></p></section></div><div class="rt-list">' + list +
      '<section class="rt-more" aria-labelledby="rt-mh"><h2 id="rt-mh" class="rt-sr">Other classes, targets, departures and sources</h2>' + more + '</section></div></div></div>';
  }

  var CSS = '__CSS__';

  function fonts() { if (document.getElementById('gbm-recruit-fonts')) return; var l = document.createElement('link'); l.id = 'gbm-recruit-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l); }
  function styles() { if (document.getElementById('gbm-recruit-css')) return; var s = document.createElement('style'); s.id = 'gbm-recruit-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* The page title and description are set only when the tracker is the whole page. Above the section's stories, the section keeps its own. */
  function meta(on) {
    var d = document.querySelector('meta[name=description]');
    if (on) { if (T0 == null) T0 = document.title; document.title = 'Florida Gators Recruiting Tracker: Commits, Targets and Class Rank | GatorBait Media'; if (d) { if (D0 == null) D0 = d.content; d.content = 'Florida Gators football recruiting tracker: every 2027 and 2028 commitment, targets, departures and class rankings, plus basketball signees, each with its source and the date it was read.'; } }
    else if (T0 != null) { document.title = T0; if (d && D0 != null) d.content = D0; T0 = D0 = null; }
  }
  function ok(d) { return d && d.meta && d.meta.schema === 1 && /^\d{4}-\d{2}-\d{2}$/.test(d.meta.asOf || '') && Array.isArray(d.recruits) && d.recruits.length > 0 && d.recruits.every(function (r) { return r && has(r.name) && Array.isArray(r.sources) && r.sources.some(url); }); }
  function okP(d) { return d && d.meta && d.meta.schema === 1 && !d.meta.fixture && /^\d{4}-\d{2}-\d{2}$/.test(d.meta.asOf || '') && PGROUPS.every(function (x) { return Array.isArray(d[x[0]]) && d[x[0]].every(function (r) { return r && has(r.name) && Array.isArray(r.sources) && r.sources.some(url); }); }); }
  function allLabel(m) {
    var b = m.querySelector('[data-all]'); if (!b) return;
    var all = m.querySelectorAll('.rt-cols details').length, on = all > 0 && m.querySelectorAll('.rt-cols details[open]').length === all;
    b.setAttribute('data-all', on ? '1' : '0'); b.innerHTML = (on ? 'Close all' : 'Open all') + '<span class="rt-sr"> 2027 position groups</span>';
  }
  function paint(D, P) {
    var m = document.getElementById('gbm-recruit'), cls = (keep() ? 'rt-keep' : 'rt-solo') + (isP() ? ' rt-ptl' : ''), open = [], i, d;
    if (m && shown === D && shownP === P && m.className === cls) return; /* already drawn from this data: leave focus and open groups alone */
    if (!m) {
      m = document.createElement('main'); m.id = 'gbm-recruit'; m.setAttribute('aria-labelledby', 'rt-h');
      m.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-all]') : null; if (!b) return;
        var all = m.querySelectorAll('.rt-cols details'), on = b.getAttribute('data-all') !== '1';
        for (var j = 0; j < all.length; j++) all[j].open = on;
        allLabel(m);
      });
      m.addEventListener('toggle', function () { allLabel(m); }, true);
      var a = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
      if (a && a.parentNode === document.body) document.body.insertBefore(m, a.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    } else { d = m.querySelectorAll('details[open]'); for (i = 0; i < d.length; i++) open.push(d[i].id); }
    m.className = cls;
    m.innerHTML = html(D, P); shown = D; shownP = P;
    try { if (!isP() && window.__GBM_BOARD__ && window.__GBM_BOARD__.mount) window.__GBM_BOARD__.mount(m); } catch (err) { if (window.console) console.warn('[GatorBait] signee board', err); }
    for (i = 0; i < open.length; i++) { d = document.getElementById(open[i]); if (d && m.contains(d)) d.open = true; }
    allLabel(m);
  }
  /* The loader hides the section's stories (html.gbm-rtpre) until the tracker is drawn above them. */
  function done() { document.documentElement.classList.remove('gbm-rtpre'); }
  /* /recruiting#portal (or ?portal) lands on the link to the Transfer Portal page (on that page an old link starts at the top), once per visit: after the tracker is drawn and the fonts are in,
     so the section is already where it will stay. A reader who has started scrolling is left alone, and no group opens. */
  function wants() { return !isP() && (/^#portal$/i.test(location.hash || '') || /[?&]portal(=|&|$)/.test(location.search || '')); }
  /* Calls back once the Barlow stylesheet is in and its faces have loaded, or after 1.5 s, whichever is first. */
  function fontsIn(cb) {
    var l = document.getElementById('gbm-recruit-fonts'), fired = false, t = setTimeout(fin, 1500);
    function fin() { if (fired) return; fired = true; clearTimeout(t); cb(); }
    function ready() { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fin, fin); else fin(); }
    if (l && !l.sheet) { l.addEventListener('load', ready); l.addEventListener('error', fin); } else ready();
  }
  /* Room above the section when it is scrolled to: 8 px, plus a site header that stays fixed at the top. Set as its scroll margin too,
     so the browser's own #portal scroll, when it gets there first, lands in the same place. */
  function room(el) {
    var h = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header'), off = 8, cs;
    if (h) { cs = getComputedStyle(h); if (cs.position === 'fixed' || cs.position === 'sticky') off += Math.max(0, Math.round(h.getBoundingClientRect().bottom)); }
    el.style.scrollMarginTop = off + 'px';
    return off;
  }
  /* The element that actually scrolls. On the live site the body is the scroller (body overflow-y: scroll inside a fixed-height
     html), so window.scrollTo and window.scrollY do nothing there; otherwise it is the document's scrolling element. */
  function scroller() {
    var b = document.body, cs = b && getComputedStyle(b);
    if (b && cs && /(auto|scroll)/.test(cs.overflowY) && b.scrollHeight > b.clientHeight + 1) return b;
    return document.scrollingElement || document.documentElement;
  }
  function jump() {
    var key = location.pathname + location.search + location.hash, el = document.getElementById('portal'), y0 = scroller().scrollTop || 0;
    if (!wants() || jumped === key || !el) return;
    jumped = key; room(el);
    fontsIn(function () {
      var el = document.getElementById('portal'), sc = scroller(), y = sc.scrollTop || 0, to;
      if (!el) return;
      to = Math.max(0, Math.round(el.getBoundingClientRect().top + y - room(el)));
      if (Math.abs(y - y0) > 4 && Math.abs(y - to) > 4) return; /* the reader has scrolled somewhere else: leave them there */
      if (Math.abs(y - to) > 1) sc.scrollTop = to;
    });
  }
  function render() {
    try {
      fonts(); styles();
      try { paint(live || SNAP, livePortal || PSNAP); } catch (err) { if (!live && !livePortal) throw err; live = null; livePortal = null; paint(SNAP, PSNAP); }
      if (!keep()) meta(1);
      window.__GBM_RECRUIT__.ready = true;
    } catch (err) { var m = document.getElementById('gbm-recruit'); if (m) m.remove(); window.__GBM_RECRUIT__.ready = false; if (window.console) console.warn('[GatorBait] recruiting tracker', err); }
    done();
    if (window.__GBM_RECRUIT__.ready) jump();
  }
  /* Fresher data from GitHub Pages replaces a built-in snapshot only if it is valid, not older, and passes the same key filter. */
  function accept(d) { try { if (ok(d) && d.meta.asOf >= SNAP.meta.asOf) { RAW = d; var n = JSON.parse(JSON.stringify(d, slim)); if (JSON.stringify(n) !== JSON.stringify(SNAP)) live = n; } } catch (err) { /* keep the snapshot */ } }
  function acceptP(d) { try { if (okP(d) && (!PSNAP || d.meta.asOf >= PSNAP.meta.asOf)) { var n = JSON.parse(JSON.stringify(d, slim)); if (JSON.stringify(n) !== JSON.stringify(PSNAP)) livePortal = n; } } catch (err) { /* keep the snapshot */ } }
  function feed() {
    if (feedP || CFG.feed === '') return feedP;
    var p = window.__GBM_RECRUIT_FEED__;
    if (!p && window.fetch) p = fetch((CFG.feed || FEED) + '?b=' + Math.floor(Date.now() / 3e5)).then(function (r) { return r.ok ? r.json() : null; });
    if (p) feedP = Promise.resolve(p).then(accept, function () {});
    return feedP;
  }
  function pfeed() {
    if (portalP || CFG.portalFeed === '') return portalP;
    var p = window.__GBM_PORTAL_FEED__;
    if (!p && window.fetch) p = fetch((CFG.portalFeed || PFEED) + '?b=' + Math.floor(Date.now() / 3e5)).then(function (r) { return r.ok ? r.json() : null; });
    if (p) portalP = Promise.resolve(p).then(acceptP, function () {});
    return portalP;
  }
  /* The Signee Board bundle: the loader starts it beside this one and leaves a promise. Resolves when it has loaded or failed; null when it is already here or never asked for. */
  function boardWait() { var p = !isP() && window.__GBM_BOARD_P__; return p && !window.__GBM_BOARD__ ? Promise.resolve(p).then(function () {}, function () {}) : null; }
  /* The first paint waits up to WAIT for both feeds, then draws once. Data that arrives later is used on the next visit, never redrawn under the reader. */
  function load() {
    if (!SNAP) { done(); return; }
    if (pending) return;
    if (!first) { render(); return; }
    first = false; pending = true;
    var bw = boardWait(), ps = [feed(), pfeed(), bw].filter(Boolean), fired = false, t;
    function go() { if (fired) return; fired = true; pending = false; clearTimeout(t); if (onRoute()) render(); else done(); }
    if (!ps.length) { go(); return; }
    t = setTimeout(go, bw ? WAITB : WAIT); Promise.all(ps).then(go, go);
  }
  function sync() { if (onRoute()) { load(); return; } var m = document.getElementById('gbm-recruit'); if (m) m.remove(); shown = null; shownP = null; jumped = null; meta(0); window.__GBM_RECRUIT__.ready = false; done(); }
  /* A board bundle that arrives after the page was drawn fills in once, and only while the reader is still at the top, so nothing moves under them. */
  function late() { try { var m = document.getElementById('gbm-recruit'); if (isP() || !window.__GBM_RECRUIT__.ready || !m || m.querySelector('.sb') || !window.__GBM_BOARD__ || scroller().scrollTop > 40) return; shown = null; paint(live || SNAP, livePortal || PSNAP); } catch (err) { /* the page stays as drawn */ } }
  window.__GBM_RECRUIT__ = { sync: sync, ready: false, build: BUILD, board: late };
  window.addEventListener('popstate', sync); window.addEventListener('gbmroutechange', sync);
  if (document.body) sync(); else document.addEventListener('DOMContentLoaded', sync, { once: true });
})();
/*GBM-NO-OUTBOUND*/
(function () {
  if (window.__GBM_NOOUT__) return; window.__GBM_NOOUT__ = 1;
  var OWN = /^(?:[a-z0-9-]+\.)*(?:gatorbaitmedia\.com|wix\.com|wixapps\.net|wixsite\.com|itemorder\.com|wixforms\.com|paypal\.com)$/i;
  function keep(href) {
    var u;
    try { u = new URL(href, location.href); } catch (e) { return true; }
    if (u.protocol === 'mailto:' || u.protocol === 'tel:' || u.protocol === 'sms:') return true;
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return true;
    var h = u.hostname.toLowerCase(), p = u.pathname.toLowerCase();
    if (OWN.test(h)) return true;
    if (h === 'www.youtube.com' || h === 'youtube.com' || h === 'm.youtube.com' || h === 'youtu.be' || h === 'music.youtube.com') return true;
    if (/^(?:www\.)?(?:facebook|instagram|x|twitter)\.com$/.test(h)) return /^\/(?:gatorbaitmedia|thebuddymartinshow|buddymartinshow|sharer|intent|share|dialog)/.test(p);
    if (h === 'podcasts.apple.com') return p.indexOf('1321645302') > -1 || p.indexOf('buddy-martin') > -1;
    if (h === 'soundcloud.com') return p.indexOf('the_buddy_martin_show') > -1;
    if (h === 'venmo.com') return p.indexOf('/u/buddyshow') === 0;
    return false;
  }
  function fix(root) {
    var a = (root || document).querySelectorAll('a[href]'), i, n, s, k, c;
    for (i = 0; i < a.length; i++) {
      n = a[i];
      if (keep(n.getAttribute('href'))) continue;
      s = document.createElement('span');
      if (n.className) s.className = n.className;
      if (n.id) s.id = n.id;
      if (n.getAttribute('style')) s.setAttribute('style', n.getAttribute('style'));
      if (n.getAttribute('aria-label')) s.setAttribute('aria-label', n.getAttribute('aria-label'));
      s.setAttribute('data-gbm-unlinked', '1');
      while ((c = n.firstChild)) s.appendChild(c);
      if (n.parentNode) n.parentNode.replaceChild(s, n);
    }
  }
  var t = 0;
  function later() { if (t) return; t = setTimeout(function () { t = 0; fix(document); }, 30); }
  fix(document);
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { }
  document.addEventListener('click', function (ev) {
    var n = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (n && !keep(n.getAttribute('href'))) { ev.preventDefault(); ev.stopPropagation(); }
  }, true);
})();
