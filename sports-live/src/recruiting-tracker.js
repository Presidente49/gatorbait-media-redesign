/* GatorBait Florida football recruiting tracker. Data: recruiting/recruits.json. Rules: skills/gatorbait-writer/references/RECRUITING-DESK.md.
   Every ranking names its service and the date it was read. A verbal commitment is not a signing. No stars, no photos, no empty values. */
(function () {
  'use strict';
  var BUILD = '__BUILD__', FEED = 'https://presidente49.github.io/gatorbait-media-redesign/recruiting/recruits.json';
  var SNAP = /*RECRUITS*/null/*RECRUITS-END*/;
  var CFG = window.__GBM_RECRUIT_CFG__ || {};
  var ROUTE = CFG.route ? new RegExp(CFG.route) : /^\/(recruiting|gatorbait-media-blogs\/categories\/gator-recruiting)\/?$/;
  var BANNED = /gator\s*country|gatorcountry/i;
  var MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var ST = { AL: 'Ala.', AK: 'Alaska', AZ: 'Ariz.', AR: 'Ark.', CA: 'Calif.', CO: 'Colo.', CT: 'Conn.', DE: 'Del.', DC: 'D.C.', FL: 'Fla.', GA: 'Ga.', HI: 'Hawaii', ID: 'Idaho', IL: 'Ill.', IN: 'Ind.', IA: 'Iowa', KS: 'Kan.', KY: 'Ky.', LA: 'La.', ME: 'Maine', MD: 'Md.', MA: 'Mass.', MI: 'Mich.', MN: 'Minn.', MS: 'Miss.', MO: 'Mo.', MT: 'Mont.', NE: 'Neb.', NV: 'Nev.', NH: 'N.H.', NJ: 'N.J.', NM: 'N.M.', NY: 'N.Y.', NC: 'N.C.', ND: 'N.D.', OH: 'Ohio', OK: 'Okla.', OR: 'Ore.', PA: 'Pa.', RI: 'R.I.', SC: 'S.C.', SD: 'S.D.', TN: 'Tenn.', TX: 'Texas', UT: 'Utah', VT: 'Vt.', VA: 'Va.', WA: 'Wash.', WV: 'W.Va.', WI: 'Wis.', WY: 'Wyo.' };
  var GROUPS = [['Quarterback', ['QB']], ['Running back', ['RB']], ['Wide receiver', ['WR']], ['Tight end', ['TE']], ['Offensive line', ['OT', 'IOL', 'OL', 'OG', 'C']], ['Defensive line', ['DL', 'DT', 'DE']], ['Edge', ['Edge', 'EDGE']], ['Linebacker', ['LB', 'ILB', 'OLB']], ['Cornerback', ['CB']], ['Safety', ['S', 'DB']], ['Athlete', ['ATH']], ['Specialists', ['K', 'P', 'LS']]];
  var HOSTS = [[/(^|\.)247sports\.com$/, '247Sports'], [/(^|\.)espn\.com$/, 'ESPN'], [/(^|\.)wruf\.com$/, 'WRUF'], [/(^|\.)si\.com$/, 'SI'], [/(^|\.)gatorbaitmedia\.com$/, 'GatorBait'], [/(^|\.)floridagators\.com$/, 'FloridaGators.com'], [/(^|\.)saturdaydownsouth\.com$/, 'Saturday Down South'], [/(^|\.)on3\.com$/, 'On3'], [/(^|\.)rivals\.com$/, 'Rivals'], [/ncaa/, 'NCAA']];
  var T0 = null, D0 = null, live = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function has(v) { return v !== null && v !== undefined && v !== ''; }
  function url(u) { return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) && !BANNED.test(u) ? u : ''; }
  function date(iso, noYear) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); if (!m) return ''; return MONTHS[+m[2] - 1] + ' ' + (+m[3]) + (noYear ? '' : ', ' + m[1]); }
  function height(h) { var m = /^(\d)-(\d{1,2})(\.5)?$/.exec(h || ''); return m ? m[1] + '-' + m[2] + (m[3] ? ' 1/2' : '') : ''; }
  function size(r) { var h = height(r.height), w = has(r.weight) ? String(r.weight) : ''; return h && w ? h + ', ' + w : h || (w ? w + ' pounds' : ''); }
  function town(r) { var s = has(r.state) ? (ST[r.state] || r.state) : ''; return has(r.city) ? r.city + (s ? ', ' + s : '') : s; }
  function host(u) { try { var h = new URL(u).hostname.replace(/^www\./, ''); for (var i = 0; i < HOSTS.length; i++) if (HOSTS[i][0].test(h)) return HOSTS[i][1]; return h; } catch (e) { return ''; } }
  function link(u, label, cls) { u = url(u); return u ? '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(u) + '"' + (/gatorbaitmedia\.com/.test(u) ? '' : ' target="_blank" rel="noopener"') + '>' + esc(label) + '</a>' : esc(label); }
  function onRoute() { return !!CFG.force || ROUTE.test(location.pathname || ''); }
  function keep() { return CFG.keep != null ? !!CFG.keep : /\/categories\//.test(location.pathname || ''); }

  /* A rating is shown only with a service, a read date and at least one number. */
  function ratings(r) {
    return (r.ratings || []).filter(function (x) { return x && has(x.service) && /^\d{4}-\d{2}-\d{2}/.test(x.readDate || '') && !BANNED.test(x.service) && (has(x.rating) || has(x.nationalRank) || has(x.positionRank) || has(x.stateRank)); });
  }
  function ratingHtml(x) {
    var p = [];
    if (has(x.rating)) p.push('Rating ' + esc(x.rating));
    if (has(x.nationalRank)) p.push('No. ' + esc(x.nationalRank) + ' overall');
    if (has(x.positionRank)) p.push('No. ' + esc(x.positionRank) + ' at position');
    if (has(x.stateRank)) p.push('No. ' + esc(x.stateRank) + ' in state');
    return '<li><b>' + link(x.url, x.service) + '</b> ' + p.join(' · ') + ' <small>Read ' + esc(date(x.readDate)) + '</small></li>';
  }
  function sources(r) {
    var seen = {}, out = [];
    (r.sources || []).forEach(function (u) { if (!url(u)) return; var h = host(u); seen[h] = (seen[h] || 0) + 1; out.push([u, h, seen[h]]); });
    return out.map(function (s) { return link(s[0], s[1] + (seen[s[1]] > 1 ? ' ' + s[2] : '')); }).join(' · ');
  }
  function badge(r) { return r.verified === true ? '<span class="rt-b ok" title="Listed by two outlets read on the date shown">Verified</span>' : '<span class="rt-b un">Reported, unconfirmed</span>'; }
  function when(r, mode) {
    if (mode === 'left') {
      var a = r.status === 'Flipped' ? 'Flipped' + (has(r.flippedTo) ? ' to ' + r.flippedTo : '') : 'Decommitted';
      return esc(a + (date(r.statusDate) ? ' ' + date(r.statusDate) : '')) + (date(r.commitDate) ? '<small>Had committed ' + esc(date(r.commitDate)) + '</small>' : '');
    }
    return esc(date(r.commitDate));
  }
  function cell(label, html, cls) { return html ? '<td data-l="' + esc(label) + '"' + (cls ? ' class="' + cls + '"' : '') + '><div>' + html + '</div></td>' : '<td class="rt-e"></td>'; }
  function row(r, cols) {
    var rs = ratings(r), meta = [r.position, size(r)].filter(has).join(' · ');
    var h = '<tr><th scope="row"><span class="rt-nm">' + esc(r.name) + '</span> ' + badge(r) + (meta ? '<span class="rt-mm">' + esc(meta) + '</span>' : '') + (has(r.publicNote) && !BANNED.test(r.publicNote) ? '<p class="rt-nt">' + esc(r.publicNote) + '</p>' : '') + '</th>';
    h += cell('Position', esc(r.position || ''), 'rt-d');
    h += cell('High school', has(r.highSchool) ? esc(r.highSchool) + (town(r) ? '<small>' + esc(town(r)) + '</small>' : '') : esc(town(r)));
    h += cell('Size', esc(size(r)), 'rt-d');
    if (cols.when) h += cell(cols.when === 'left' ? 'Status' : 'Committed', when(r, cols.when));
    h += cell('Ratings', rs.length ? '<ul class="rt-r">' + rs.map(ratingHtml).join('') + '</ul>' : '');
    h += cell('Sources', sources(r), 'rt-s');
    return h + '</tr>';
  }
  function table(rows, caption, cols) {
    if (cols.when === 'commit' && !rows.some(function (r) { return date(r.commitDate); })) cols = { when: '' };
    var head = ['Player', 'Pos.', 'High school', 'Ht., Wt.'].concat(cols.when ? [cols.when === 'left' ? 'Status' : 'Committed'] : [], ['Ratings', 'Sources']);
    return '<div class="rt-x"><table><caption class="rt-sr">' + esc(caption) + '</caption><thead><tr>' + head.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return row(r, cols); }).join('') + '</tbody></table></div>';
  }
  function grouped(rows, label, cols) {
    var used = [], out = '';
    GROUPS.forEach(function (g) {
      var m = rows.filter(function (r) { return g[1].indexOf(r.position) > -1; });
      if (!m.length) return; used = used.concat(m);
      out += '<h3>' + g[0] + ' <span>' + m.length + '</span></h3>' + table(m, label + ': ' + g[0], cols);
    });
    var rest = rows.filter(function (r) { return used.indexOf(r) < 0; });
    if (rest.length) out += '<h3>Other <span>' + rest.length + '</span></h3>' + table(rest, label + ': other', cols);
    return out;
  }
  function pick(D, year, status) { return D.recruits.filter(function (r) { return r && has(r.name) && !BANNED.test(JSON.stringify(r)) && (!year || r.classYear === year) && status.indexOf(r.status) > -1; }); }

  function html(D) {
    var M = D.meta || {}, c27 = pick(D, 2027, ['Committed']), c28 = pick(D, 2028, ['Committed']), tg = pick(D, 0, ['Target']), gone = pick(D, 0, ['Decommitted', 'Flipped']);
    var ranks = (M.classRanks || []).filter(function (x) { return x && has(x.rank) && has(x.service) && date(x.readDate) && !BANNED.test(x.service); });
    var direct = ranks.filter(function (x) { return !x.secondhand; }), second = ranks.filter(function (x) { return x.secondhand && has(x.secondhand.by) && date(x.secondhand.date); });
    var o = [], nav = [];
    o.push('<header class="rt-hero"><p class="rt-k">Florida football recruiting</p><h1 id="rt-h">Florida Gators Recruiting Tracker</h1><p class="rt-asof">As of <b>' + esc(date(M.asOf)) + '</b>. Every ranking below names the service and the date it was read. Commitments are verbal until a player signs.</p></header>');

    var tiles = '<div class="rt-tile"><b>' + c27.length + '</b><span>2027 commitments</span><small>Verbal. None has signed.</small></div>';
    direct.forEach(function (x) { tiles += '<div class="rt-tile"><b>No. ' + esc(x.rank) + '</b><span>' + link(x.url, x.service) + ' class rank</span><small>Read ' + esc(date(x.readDate)) + '</small></div>'; });
    if (c28.length) tiles += '<div class="rt-tile"><b>' + c28.length + '</b><span>2028 commitments</span><small>Verbal.</small></div>';
    var by = GROUPS.map(function (g) { var n = c27.filter(function (r) { return g[1].indexOf(r.position) > -1; }).length; return n ? g[0] + ' ' + n : ''; }).filter(has).join(' · ');
    o.push('<section aria-labelledby="rt-sum"><h2 id="rt-sum">2027 class at a glance</h2><div class="rt-tiles">' + tiles + '</div>' +
      (direct.length > 1 ? '<p class="rt-p">The services rank classes differently, so both figures are shown.</p>' : '') +
      second.map(function (x) { return '<p class="rt-p">' + esc(x.service) + ': No. ' + esc(x.rank) + ', ' + link(x.url, 'reported by ' + x.secondhand.by + ', ' + date(x.secondhand.date, 1)) + '. ' + esc(x.service) + '’s own ranking was not read for this page.</p>'; }).join('') +
      (by ? '<p class="rt-p"><b>By position:</b> ' + esc(by) + '</p>' : '') + '</section>');

    var sp = M.signingPeriod || {}, confirmed = date(sp.start) && url(sp.sourceUrl);
    o.push('<p class="rt-sign"><b>Signing period.</b> ' + (confirmed ? 'The early signing period ' + (date(sp.end) && sp.end !== sp.start ? 'runs ' + esc(date(sp.start)) + ' to ' + esc(date(sp.end)) : 'opens ' + esc(date(sp.start))) + ', per ' + link(sp.sourceUrl, host(sp.sourceUrl) || 'the published calendar') + '.' : 'The dates of the early signing period are not yet confirmed' + (url(sp.sourceUrl) ? ' from ' + link(sp.sourceUrl, 'the NCAA recruiting calendar') : '') + '. This page will carry them once a primary source publishes them.') + ' Until a player signs, his commitment is verbal and not binding.</p>');

    function sec(id, title, intro, body, short) { nav.push([id, short || title]); o.push('<section aria-labelledby="' + id + '"><h2 id="' + id + '">' + title + '</h2>' + (intro ? '<p class="rt-p">' + intro + '</p>' : '') + body + '</section>'); }
    var V = '“Verified” means two outlets listed the player that way on the read date. “Reported, unconfirmed” means one outlet did.';
    if (c27.length) sec('rt-27', '2027 commitments', c27.length + ' players, grouped by position. ' + V, grouped(c27, '2027 commitments', { when: 'commit' }));
    if (c28.length) sec('rt-28', '2028 commitments', 'Early verbal commitments for the class after next.', table(c28, '2028 commitments', { when: 'commit' }));
    if (tg.length) {
      var b = '';
      [2027, 2028].forEach(function (y) { var m = tg.filter(function (r) { return r.classYear === y; }); if (m.length) b += '<h3>Class of ' + y + ' <span>' + m.length + '</span></h3>' + table(m, y + ' targets', { when: '' }); });
      var o2 = tg.filter(function (r) { return r.classYear !== 2027 && r.classYear !== 2028; }); if (o2.length) b += table(o2, 'Other targets', { when: '' });
      sec('rt-tg', 'Targets', 'Uncommitted players whom the outlets read for this page connect to Florida. For a target, “Verified” means two outlets list him as uncommitted with Florida involved. This is not a ranking of Florida’s interest, and it is not a prediction.', b);
    }
    if (gone.length) sec('rt-out', 'Departures', 'Players who were committed to Florida in this cycle and are not now.', table(gone, 'Decommitments and flips away from Florida', { when: 'left' }));

    var st = (M.stories || []).filter(function (s) { return s && has(s.title) && /gatorbaitmedia\.com\//.test(url(s.url)); });
    if (st.length || url(M.storiesIndex)) sec('rt-st', 'GatorBait recruiting stories', '', '<ul class="rt-st">' + st.map(function (s) { return '<li>' + link(s.url, s.title) + (date(s.date) ? '<small>Published ' + esc(date(s.date)) + '. Rankings in a story are as of its date.</small>' : '') + '</li>'; }).join('') + '</ul>' + (keep() ? '<p class="rt-p">The latest GatorBait recruiting stories follow below.</p>' : url(M.storiesIndex) ? '<p class="rt-p">' + link(M.storiesIndex, 'All GatorBait recruiting coverage', 'rt-more') + '</p>' : ''), 'Stories');

    var missing = (M.classRanks || []).filter(function (x) { return x && !has(x.rank) && has(x.service) && !BANNED.test(x.service); }).map(function (x) { return x.service; });
    var src = (M.sourcesRead || []).filter(function (s) { return !/gatorbaitmedia\.com/.test(s); }).map(function (s) { return url(s) ? link(s, host(s) + (/commits/.test(s) ? ' commit list' : /targets/.test(s) ? ' target list' : /roster/.test(s) ? ' roster' : '')) : (BANNED.test(s) ? '' : esc(String(s).replace(/\s*\(.*\)\s*$/, ''))); }).filter(has);
    (M.classRanks || []).forEach(function (x) { if (x && has(x.rank) && !x.secondhand && url(x.url)) src.push(link(x.url, x.service + ' team rankings')); });
    var ex = (M.excluded || []).filter(function (x) { return x && has(x.name) && has(x.reason) && !BANNED.test(x.reason); });
    nav.push(['rt-src', 'Sources']);
    o.push('<section class="rt-src" aria-labelledby="rt-src"><h2 id="rt-src">Sources and method</h2>' +
      '<p>Everything on this page was read on ' + esc(date(M.asOf)) + ' unless a line gives another date. A commitment is marked verified when two outlets listed the player as a Florida commitment that day. No player’s own announcement was read for this update, and Florida does not comment on a recruit before he signs.</p>' +
      '<p>Ratings and rankings are shown exactly as each service listed them, with the service named and the date read. Services disagree, so where two were read, both appear. No star ratings are shown because none could be read. Heights and weights are 247Sports’ figures where 247Sports listed the player and ESPN’s otherwise.</p>' +
      (missing.length ? '<p>' + esc(missing.join(' and ')) + ' could not be read on ' + esc(date(M.asOf)) + ', so no ' + esc(missing.join(' or ')) + ' ranking appears here.</p>' : '') +
      ex.map(function (x) { return '<p>Not listed: ' + esc(x.name) + '. ' + esc(x.reason) + '</p>'; }).join('') +
      (src.length ? '<p><b>Read for this update:</b> ' + src.join(' · ') + '.</p>' : '') +
      '<p>This page reports football only. Spot an error? <a href="https://www.gatorbaitmedia.com/contact">Tell GatorBait</a>.</p></section>');

    var jump = '<nav class="rt-nav" aria-label="On this page">' + nav.map(function (n) { return '<button type="button" data-go="' + n[0] + '">' + n[1] + '</button>'; }).join('') + '</nav>';
    return '<div class="rt-w">' + o[0] + jump + o.slice(1).join('') + '</div>';
  }

  var CSS = '__CSS__';

  function fonts() { if (document.getElementById('gbm-recruit-fonts')) return; var l = document.createElement('link'); l.id = 'gbm-recruit-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l); }
  function styles() { if (document.getElementById('gbm-recruit-css')) return; var s = document.createElement('style'); s.id = 'gbm-recruit-css'; s.textContent = CSS; document.head.appendChild(s); }
  function meta(on) {
    var d = document.querySelector('meta[name=description]');
    if (on) { if (T0 == null) T0 = document.title; document.title = 'Florida Gators Recruiting Tracker: Commits, Targets and Class Rank | GatorBait Media'; if (d) { if (D0 == null) D0 = d.content; d.content = 'Florida Gators football recruiting tracker: every 2027 and 2028 commitment, targets, departures and class rankings, each with its source and the date it was read.'; } }
    else if (T0 != null) { document.title = T0; if (d && D0 != null) d.content = D0; T0 = D0 = null; }
  }
  function ok(d) { return d && d.meta && d.meta.schema === 1 && /^\d{4}-\d{2}-\d{2}$/.test(d.meta.asOf || '') && Array.isArray(d.recruits) && d.recruits.length > 0 && d.recruits.every(function (r) { return r && has(r.name) && Array.isArray(r.sources) && r.sources.some(url); }); }
  function paint(D) {
    var m = document.getElementById('gbm-recruit');
    if (!m) {
      m = document.createElement('main'); m.id = 'gbm-recruit'; m.setAttribute('aria-labelledby', 'rt-h');
      m.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-go]') : null, t = b && document.getElementById(b.getAttribute('data-go')); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } });
      var a = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
      if (a && a.parentNode === document.body) document.body.insertBefore(m, a.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    }
    m.className = keep() ? 'rt-keep' : 'rt-solo';
    m.innerHTML = html(D);
  }
  function load() {
    if (!SNAP) return;
    try { fonts(); styles(); paint(live || SNAP); meta(1); window.__GBM_RECRUIT__.ready = true; }
    catch (err) { var m = document.getElementById('gbm-recruit'); if (m) m.remove(); window.__GBM_RECRUIT__.ready = false; if (window.console) console.warn('[GatorBait] recruiting tracker', err); return; }
    if (live || CFG.feed === '' || !window.fetch) return;
    fetch((CFG.feed || FEED) + '?b=' + Math.floor(Date.now() / 3e5)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!ok(d) || d.meta.asOf < SNAP.meta.asOf) return; live = d;
      if (onRoute() && document.getElementById('gbm-recruit')) { try { paint(d); } catch (err) { live = null; paint(SNAP); } }
    }).catch(function () {});
  }
  function sync() { if (onRoute()) { load(); return; } var m = document.getElementById('gbm-recruit'); if (m) m.remove(); meta(0); window.__GBM_RECRUIT__.ready = false; }
  window.__GBM_RECRUIT__ = { sync: sync, ready: false, build: BUILD };
  window.addEventListener('popstate', sync); window.addEventListener('gbmroutechange', sync);
  if (document.body) sync(); else document.addEventListener('DOMContentLoaded', sync, { once: true });
})();
