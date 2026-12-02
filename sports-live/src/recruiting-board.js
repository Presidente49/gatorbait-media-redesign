/* GatorBait Signee Board: Florida's 2027 signing class as photo cards with stars. A second bundle the Recruiting tracker draws inside its own
   page (window.__GBM_BOARD__.html returns the section, .mount wires it), built from the rows of recruiting/recruits.json whose status is Signed.
   Every row carries its portrait (`photo`: Florida Athletics' official signing-day picture, copied to our Wix Media Manager, credited
   "Photo: Florida Athletics") and Florida's class bio (`bio`: size, school, hometown, stars and ranks with the service named, up to three
   football facts). Rules: skills/gatorbait-writer/references/RECRUITING-DESK.md. A ranking always names its service; stars are the bio's own,
   with the service that gave them; nothing private, football facts only. The page draws from its built-in copy first and from the live
   feed when the tracker has fresher rows, and falls back to the built-in copy if the live rows lack a portrait or a bio. */
(function () {
  'use strict';
  var BUILD = '__BUILD__';
  var SNAP = /*BOARD*/null/*BOARD-END*/;
  var CREDIT = 'Photo: Florida Athletics', SRC = 'Florida Athletics class bios';
  var BANNED = /gator\s*country|gatorcountry/i;
  var MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var ST = { AL: 'Ala.', AK: 'Alaska', AZ: 'Ariz.', AR: 'Ark.', CA: 'Calif.', CO: 'Colo.', CT: 'Conn.', DE: 'Del.', DC: 'D.C.', FL: 'Fla.', GA: 'Ga.', HI: 'Hawaii', ID: 'Idaho', IL: 'Ill.', IN: 'Ind.', IA: 'Iowa', KS: 'Kan.', KY: 'Ky.', LA: 'La.', ME: 'Maine', MD: 'Md.', MA: 'Mass.', MI: 'Mich.', MN: 'Minn.', MS: 'Miss.', MO: 'Mo.', MT: 'Mont.', NE: 'Neb.', NV: 'Nev.', NH: 'N.H.', NJ: 'N.J.', NM: 'N.M.', NY: 'N.Y.', NC: 'N.C.', ND: 'N.D.', OH: 'Ohio', OK: 'Okla.', OR: 'Ore.', PA: 'Pa.', RI: 'R.I.', SC: 'S.C.', SD: 'S.D.', TN: 'Tenn.', TX: 'Texas', UT: 'Utah', VT: 'Vt.', VA: 'Va.', WA: 'Wash.', WV: 'W.Va.', WI: 'Wis.', WY: 'Wyo.' };
  var NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  /* Filter chips: the side of the ball first, then the position groups. K, P and LS are the Specialists. */
  var FILTERS = [['all', 'All'], ['offense', 'Offense'], ['defense', 'Defense'], ['specialist', 'Specialists'], ['QB', 'QB'], ['RB', 'RB'], ['WR', 'WR'], ['TE', 'TE'], ['OL', 'OL'], ['DL', 'DL'], ['LB', 'LB'], ['DB', 'DB']];
  var SHORT = { 'Rubio Long Snapping': 'Rubio' };
  var SIZES = '(min-width:1600px) 275px,(min-width:1366px) 252px,(min-width:1024px) 236px,(min-width:768px) 245px,46vw';
  var active = 'all', openIds = [], lastKey = '';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function has(v) { return v !== null && v !== undefined && v !== ''; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : null; }
  function date(iso, noYear) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? MONTHS[+m[2] - 1] + ' ' + (+m[3]) + (noYear ? '' : ', ' + m[1]) : ''; }
  function weekday(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? DAYS[new Date(+m[1], +m[2] - 1, +m[3]).getDay()] : ''; }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function town(b) { var s = ST[b.state] || b.state; return has(b.city) ? b.city + (s ? ', ' + s : '') : s || ''; }
  function split(n) {
    var t = String(n).trim().split(/\s+/), sfx = '';
    if (t.length > 2 && /^(Jr\.?|Sr\.?|II|III|IV)$/.test(t[t.length - 1])) sfx = t.pop();
    var last = t.pop();
    return { first: t.join(' '), last: last, sfx: sfx };
  }
  function img(r, w) { return r.photo + '/v1/fill/w_' + w + ',h_' + Math.round(w * 1.25) + ',al_c,q_65,enc_auto/' + r.slug + '.jpg'; }
  function srcset(r) { return img(r, 240) + ' 240w,' + img(r, 360) + ' 360w,' + img(r, 512) + ' 512w'; }

  /* A rank line: "No. 21 TE", "No. 3 overall", "No. 19 in Ohio". */
  function rank(x) { return 'No. ' + x.n + ' ' + (x.scope === 'national' ? 'overall' : x.scope === 'position' ? x.pos : 'in ' + x.state); }
  /* The one rank chip on a card: the best national rank, else the best position rank, else the best state rank. Only ranks with a service. */
  function bestRank(ranks) {
    var scopes = ['national', 'position', 'state'], i, c;
    for (i = 0; i < scopes.length; i++) {
      c = ranks.filter(function (x) { return x.scope === scopes[i]; }).sort(function (a, b) { return a.n - b.n || (/ESPN/.test(b.service) ? 1 : 0) - (/ESPN/.test(a.service) ? 1 : 0); });
      if (c.length) return c[0];
    }
    return null;
  }
  function chipText(x) { return rank(x) + ', ' + (SHORT[x.service] || x.service); }
  /* The panel's rank list: one line per service, in the order the bio gave them. */
  function rankLines(ranks) {
    var order = [], by = {};
    ranks.forEach(function (x) { if (!by[x.service]) { by[x.service] = []; order.push(x.service); } by[x.service].push(rank(x)); });
    return order.map(function (s) { return '<li><b>' + esc(s.charAt(0).toUpperCase() + s.slice(1)) + '</b> ' + esc(by[s].join(' · ')) + '</li>'; }).join('');
  }

  /* One signee, or null when the row lacks what a card needs (a credited portrait on our Wix media, a bio with at least one fact). */
  function build(r) {
    var b = obj(r.bio), p = obj(r.photo);
    if (!b || !p || !has(r.name) || !has(b.position) || BANNED.test(JSON.stringify(r))) return null;
    if (p.credit !== CREDIT || !/^https:\/\/static\.wixstatic\.com\/media\/[^\s"'<>?#]+$/.test(p.url || '')) return null;
    var facts = (Array.isArray(b.facts) ? b.facts : []).filter(function (f) { return typeof f === 'string' && f.length > 9; }).slice(0, 3);
    if (!facts.length) return null;
    var name = has(r.display) ? r.display : r.name, np = split(name), s = obj(b.stars) || {}, sp = obj(s.specialty);
    var n = s.value === 3 || s.value === 4 || s.value === 5 ? s.value : 0;
    var ranks = (Array.isArray(b.ranks) ? b.ranks : []).filter(function (x) { return x && has(x.service) && !BANNED.test(x.service) && x.n > 0 && (x.scope === 'national' || (x.scope === 'position' && has(x.pos)) || (x.scope === 'state' && has(x.state))); });
    var espn = null;
    ranks.forEach(function (x) { if (x.scope === 'national' && /ESPN/.test(x.service) && (espn === null || x.n < espn)) espn = x.n; });
    (Array.isArray(r.ratings) ? r.ratings : []).forEach(function (x) { if (espn === null && x && x.service === 'ESPN' && x.nationalRank > 0) espn = x.nationalRank; });
    return {
      slug: slug(name) + '-florida-signee', id: slug(name), name: name, first: np.first, last: np.last, sfx: np.sfx, photo: p.url,
      pos: b.position, posName: String(b.positionName || b.position).toLowerCase(), side: b.side, group: b.side === 'specialist' ? 'specialist' : b.position,
      ht: b.height, wt: b.weight, hs: b.highSchool, town: town(b), state: b.state,
      stars: n, by: n ? String(s.by || '') : '', note: n && s.note ? String(s.note) : '', spec: sp && sp.value && sp.label ? { v: sp.value, label: String(sp.label), by: String(sp.by || '') } : null,
      ranks: ranks, chip: bestRank(ranks), facts: facts, espn: espn, signed: r.signedDate || ''
    };
  }
  function order(a, b) {
    return (b.stars - a.stars) || ((a.espn || 99999) - (b.espn || 99999)) || (a.last < b.last ? -1 : a.last > b.last ? 1 : a.first < b.first ? -1 : 1);
  }
  /* The class as the page shows it, or null. skipped counts Signed 2027 rows that lacked a portrait or bio (the page then falls back to its built-in copy). */
  function model(raw) {
    var M = obj(raw && raw.meta), R = raw && raw.recruits, rows = [], skipped = 0;
    if (!M || !Array.isArray(R)) return null;
    R.forEach(function (r) {
      if (!r || r.classYear !== 2027 || r.status !== 'Signed') return;
      var x = build(r);
      if (x) rows.push(x); else skipped++;
    });
    if (!rows.length) return null;
    rows.sort(order);
    var ranks = {};
    (Array.isArray(M.classRanks) ? M.classRanks : []).forEach(function (c) {
      if (c && c.classYear === 2027 && c.rank > 0 && has(c.service) && !BANNED.test(c.service)) ranks[c.service] = c;
    });
    var dates = {};
    rows.forEach(function (r) { if (r.signed) dates[r.signed] = 1; });
    var d = Object.keys(dates);
    return { asOf: M.asOf, rows: rows, skipped: skipped, ranks: ranks, signed: d.length === 1 ? d[0] : '' };
  }

  function stars(n) {
    var u = '', i;
    for (i = 0; i < 5; i++) u += '<use href="#sb-st" x="' + (i * 22) + '" width="20" height="20" class="' + (i < n ? 'on' : 'off') + '"/>';
    return '<svg class="sb-stars" viewBox="0 0 108 20" role="img" aria-label="' + n + '-star prospect" focusable="false">' + u + '</svg>';
  }
  /* The rating tab on the photo (stars out of five, gold when filled) and its words under the photo, with the service that gave them. */
  function tab(r) { return r.stars ? '<span class="sb-rt' + (r.stars === 5 ? ' sb-five' : '') + '">' + stars(r.stars) + '</span>' : ''; }
  function starsLabel(r) {
    if (r.stars) return r.stars + '-star, ' + (r.by === 'consensus' ? 'consensus' : r.by.replace(/ and /g, ' + '));
    return r.spec ? r.spec.label + ', ' + r.spec.by : 'No star rating in the bios';
  }
  function card(r) {
    var id = 'sb-' + r.id;
    return '<article class="sb-card" id="' + id + '" data-name="' + esc(r.name) + '" data-side="' + r.side + '" data-group="' + esc(r.group) + '" data-stars="' + r.stars + '">' +
      '<div class="sb-ph" data-in="' + esc(r.first.charAt(0) + r.last.charAt(0)) + '"><img src="' + esc(img(r, 360)) + '" srcset="' + esc(srcset(r)) + '" sizes="' + SIZES + '" width="360" height="450" alt="' + esc(r.name + ', ' + r.posName + ', Florida signee') + '" loading="lazy" decoding="async">' +
      '<span class="sb-pos">' + esc(r.pos) + '</span>' + tab(r) +
      '<div class="sb-plate"><h3 class="sb-nm"><button type="button" class="sb-open" aria-expanded="false" aria-controls="' + id + '-p"><span class="sb-fn">' + esc(r.first) + '</span> <span class="sb-ln">' + esc(r.last) + (r.sfx ? ' <i>' + esc(r.sfx) + '</i>' : '') + '</span></button></h3></div></div>' +
      '<div class="sb-info"><p class="sb-sl' + (r.stars ? '' : ' sb-nos') + '">' + esc(starsLabel(r)) + '</p>' + (r.chip ? '<p class="sb-chip">' + esc(chipText(r.chip)) + '</p>' : '') +
      '<p class="sb-hw"><span aria-hidden="true">' + esc(r.ht) + ' · ' + esc(r.wt) + '</span><span class="rt-sr">' + esc(r.ht.replace(/^(\d)-(\d+)$/, '$1-foot-$2') + ', ' + r.wt + ' pounds') + '</span></p><p class="sb-hs">' + esc(r.hs) + '</p><p class="sb-ct">' + esc(r.town) + '</p></div></article>';
  }
  /* The facts panel, drawn when a card opens: up to three football facts in our words, the stars and the service named on each rank, the sources. */
  function drawer(r, m) {
    var id = 'sb-' + r.id, starTxt = r.stars ? r.stars + '-star, ' + (r.by === 'consensus' ? 'consensus' : r.by) : r.spec ? r.spec.label + ', ' + r.spec.by : 'none listed in the class bios',
      read = r.note ? '<li class="sb-nt">' + esc(r.note) + '</li>' : '';
    return '<div class="sb-drawer" id="' + id + '-p" role="region" aria-labelledby="' + id + '-n" tabindex="-1" data-for="' + id + '">' +
      '<div class="sb-dh"><span class="sb-pos sb-dpos">' + esc(r.pos) + '</span><h4 class="sb-dnm" id="' + id + '-n"><span class="sb-fn">' + esc(r.first) + '</span> <span class="sb-ln">' + esc(r.last) + (r.sfx ? ' <i>' + esc(r.sfx) + '</i>' : '') + '</span></h4>' +
      (r.stars ? stars(r.stars) : '') + '<button type="button" class="sb-x" aria-label="Close ' + esc(r.name) + '"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 3l10 10M13 3L3 13"/></svg><span>Close</span></button></div>' +
      '<div class="sb-db"><div class="sb-dph"><img src="' + esc(img(r, 360)) + '" srcset="' + esc(srcset(r)) + '" sizes="240px" width="360" height="450" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="sb-dc"><div class="sb-c1"><p class="sb-sh">Football facts</p><ul class="sb-facts">' + r.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="sb-c2"><p class="sb-sh">Stars and rankings</p><ul class="sb-rk"><li><b>Stars</b> ' + esc(starTxt) + '</li>' + read + rankLines(r.ranks) + '</ul></div>' +
      '<p class="sb-src">Source: ' + SRC + ', ' + esc(date(m.asOf, 1)) + '. ' + esc(CREDIT) + '. Each ranking names the service that issued it.</p></div></div></div>';
  }
  function chips(m) {
    var out = [], five = m.rows.filter(function (r) { return r.stars === 5; }).length, o = 0, d = 0, s = 0, E = m.ranks.ESPN, C = m.ranks['247Sports Composite'];
    m.rows.forEach(function (r) { if (r.side === 'offense') o++; else if (r.side === 'defense') d++; else s++; });
    if (E) { var sh = obj(E.secondhand); out.push('ESPN: No. ' + E.rank + ' (' + (sh && sh.release ? 'per Florida\'s release, ' + date(sh.date, 1) : sh ? 'reported by ' + sh.by + ', ' + date(sh.date, 1) : 'read ' + date(E.readDate, 1)) + ')'); }
    if (C) out.push('247Sports Composite: No. ' + C.rank + ', read ' + date(C.readDate, 1));
    if (five) out.push((NUM[five] || five) + ' five-star' + (five === 1 ? '' : 's'));
    out.push(o + ' offense, ' + d + ' defense, ' + s + ' specialist' + (s === 1 ? '' : 's'));
    if (m.signed) out.push('Signed ' + date(m.signed, 1));
    return out;
  }
  function counts(m) {
    var c = { all: m.rows.length };
    m.rows.forEach(function (r) { c[r.side] = (c[r.side] || 0) + 1; if (r.side !== 'specialist') c[r.group] = (c[r.group] || 0) + 1; });
    return c;
  }
  function section(m) {
    var c = counts(m), F = FILTERS.filter(function (f) { return c[f[0]]; });
    function chip(f, cls) { return '<button type="button" class="sb-fc' + cls + '" data-f="' + f[0] + '" aria-pressed="' + (f[0] === active ? 'true' : 'false') + '"><span>' + esc(f[1]) + '</span><b>' + c[f[0]] + '</b></button>'; }
    var wk = weekday(m.signed || m.asOf), n = m.rows.length;
    return '<section class="sb" id="signing-class" aria-labelledby="sb-h" data-key="' + esc(n + '-' + m.asOf) + '">' +
      '<svg class="sb-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="sb-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#ffb23d"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient>' +
      '<symbol id="sb-st" viewBox="0 0 20 20"><polygon points="10,1 12.6,7.2 19.3,7.6 14.2,11.9 15.8,18.4 10,14.9 4.2,18.4 5.8,11.9 0.7,7.6 7.4,7.2"/></symbol></defs></svg>' +
      '<div class="sb-in"><div class="sb-top"><header class="sb-head"><p class="sb-kick"><b>Signing Day</b><span>' + esc((wk ? wk + ', ' : '') + date(m.signed || m.asOf, 1) + ', ' + (m.signed || m.asOf).slice(0, 4)) + '</span></p>' +
      '<h2 id="sb-h"><span class="sb-wg">Florida\'s</span> <span class="sb-wb">2027</span> <span class="sb-wg">class</span></h2>' +
      '<p class="sb-big"><b>' + n + '</b><span>signed</span></p>' +
      '<ul class="sb-sum">' + chips(m).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></header>' +
      '<div class="sb-bar"><div class="sb-fl" role="group" aria-label="Filter the signing class">' + F.slice(0, 4).map(function (f) { return chip(f, ' sb-side'); }).join('') + '</div>' +
      '<div class="sb-fl sb-pl" role="group" aria-label="Filter by position group">' + F.slice(4).map(function (f) { return chip(f, ' sb-posf'); }).join('') + '</div>' +
      '<p class="sb-count" role="status" aria-live="polite" aria-atomic="true">Showing <b data-sb="n">' + n + '</b> of <span data-sb="t">' + n + '</span></p>' +
      '<p class="sb-cr">' + esc(CREDIT) + '. Stars, ranks and facts: ' + SRC + ', ' + esc(date(m.asOf, 1)) + '. Tap a card for the facts.</p></div></div>' +
      '<div class="sb-grid">' + m.rows.map(card).join('') + '</div>' +
      '<div class="sb-foot"><p>Stars and rankings are the ones Florida\'s class bios give, each with its service named; "consensus" is the bios\' word. Kicker and long snapper ratings come from specialist services, shown on their cards and not counted in the star totals. Heights, weights, schools and hometowns are Florida\'s. ' + esc(CREDIT) + '. <a href="#rt-27">Full list with sources</a></p></div></div></section>';
  }

  var CSS = '__CSS__';
  function styles() { if (document.getElementById('gbm-board-css') || !document.head) return; var t = document.createElement('style'); t.id = 'gbm-board-css'; t.textContent = CSS; document.head.appendChild(t); }
  var live = null;
  function pick(raw) {
    var a = null, b = null;
    try { a = model(raw); } catch (e) { a = null; }
    if (a && !a.skipped) return a;
    try { b = model(SNAP); } catch (e2) { b = null; }
    return b || a;
  }
  function html(raw) {
    var m = pick(raw);
    if (!m) { live = null; return ''; }
    live = m; styles();
    return section(m);
  }

  /* ---- behavior: one set of listeners on the section, set up once per drawing ---- */
  function cols(grid) { var t = getComputedStyle(grid).gridTemplateColumns; return t && t !== 'none' ? t.split(' ').length : 1; }
  function byId(id) { return document.getElementById(id); }
  function place(sb) {
    var grid = sb.querySelector('.sb-grid'), n = cols(grid), cards = [].filter.call(grid.querySelectorAll('.sb-card'), function (c) { return !c.hidden; }), last = {}, i, d, c, a, k;
    [].forEach.call(grid.querySelectorAll('.sb-drawer'), function (x) { x.parentNode.removeChild(x); });
    for (i = 0; i < cards.length; i++) {
      c = cards[i];
      if (c.getAttribute('data-open') !== '1') continue;
      d = c.__drawer; if (!d) continue;
      k = Math.min(cards.length - 1, (Math.floor(i / n) + 1) * n - 1);
      a = last[k] || cards[k];
      a.parentNode.insertBefore(d, a.nextSibling);
      last[k] = d;
    }
  }
  function setOpen(sb, card, on, focus) {
    var btn = card.querySelector('.sb-open'), id = card.id, i;
    if (on) {
      var r = null, m = live;
      for (i = 0; m && i < m.rows.length; i++) if ('sb-' + m.rows[i].id === id) r = m.rows[i];
      if (!r) return;
      var t = document.createElement('div'); t.innerHTML = drawer(r, m); card.__drawer = t.firstChild;
      card.setAttribute('data-open', '1'); btn.setAttribute('aria-expanded', 'true');
      if (openIds.indexOf(id) < 0) openIds.push(id);
    } else {
      card.removeAttribute('data-open'); btn.setAttribute('aria-expanded', 'false');
      if (card.__drawer && card.__drawer.parentNode) card.__drawer.parentNode.removeChild(card.__drawer);
      card.__drawer = null;
      openIds = openIds.filter(function (x) { return x !== id; });
    }
    place(sb);
    if (on && focus && card.__drawer) {
      try { card.__drawer.focus({ preventScroll: true }); } catch (e) { card.__drawer.focus(); }
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (card.__drawer.scrollIntoView) card.__drawer.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  function filter(sb, f) {
    var cards = sb.querySelectorAll('.sb-card'), shown = 0, i, c, show;
    active = f;
    for (i = 0; i < cards.length; i++) {
      c = cards[i]; show = f === 'all' || c.getAttribute('data-side') === f || c.getAttribute('data-group') === f;
      c.hidden = !show; if (show) shown++;
      if (!show && c.getAttribute('data-open') === '1') setOpen(sb, c, false);
    }
    [].forEach.call(sb.querySelectorAll('.sb-fc'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
    sb.querySelector('[data-sb="n"]').textContent = shown;
    place(sb);
  }
  function mount(root) {
    var sb = root && root.querySelector ? root.querySelector('.sb') : null;
    if (!sb || sb.__sb) return;
    sb.__sb = 1;
    sb.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : null, fc = t && t.closest('.sb-fc'), op = t && t.closest('.sb-open'), x = t && t.closest('.sb-x'), card, d;
      if (fc) { filter(sb, fc.getAttribute('data-f')); return; }
      if (op) { card = op.closest('.sb-card'); setOpen(sb, card, card.getAttribute('data-open') !== '1', true); return; }
      if (x) { d = x.closest('.sb-drawer'); card = byId(d.getAttribute('data-for')); setOpen(sb, card, false); card.querySelector('.sb-open').focus(); }
    });
    sb.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' && e.key !== 'Esc') return;
      var d = e.target.closest && e.target.closest('.sb-drawer'), card = d ? byId(d.getAttribute('data-for')) : e.target.closest && e.target.closest('.sb-card');
      if (card && card.getAttribute('data-open') === '1') { setOpen(sb, card, false); card.querySelector('.sb-open').focus(); }
    });
    /* A portrait that fails to load leaves its dark frame with the player's initials, never a broken-image icon. */
    sb.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.closest('.sb-ph')) t.closest('.sb-ph').className += ' sb-broken'; }, true);
    var grid = sb.querySelector('.sb-grid'), key = sb.getAttribute('data-key'), tick = 0, was = cols(grid);
    if (key !== lastKey) { lastKey = key; openIds = []; active = 'all'; }
    if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(tick); tick = setTimeout(function () { var n = cols(grid); if (n !== was) { was = n; place(sb); } }, 60); }).observe(grid);
    if (active !== 'all') filter(sb, active);
    openIds.slice().forEach(function (id) { var c = byId(id); if (c && !c.hidden) setOpen(sb, c, true); });
  }

  window.__GBM_BOARD__ = { html: html, mount: mount, model: model, build: BUILD, ready: true };
  /* If the tracker was already drawn when this bundle arrived (a slow first visit), it may fill the board in once, at the top of the page. */
  if (window.__GBM_RECRUIT__ && window.__GBM_RECRUIT__.board) window.__GBM_RECRUIT__.board();
})();
