/* Year One digital magazine: scenes, page turns, depth, the season dial. No library: Web Animations API and one rAF loop that stops when nothing needs it. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const calm = () => still.matches;
  const scenes = $$('.sc'), slab = $('#slab'), black = $('#black');
  let at = 0, busy = false, au = null;
  const vid = $('#vid'), play = $('#play');

  /* ---------- season data: one entry per game. Scores: ESPN. Facts: the GatorBait story for that game. ---------- */
  const CS = 'Photo: Chris Spears, GatorBait Media';
  const uaa = n => 'Photo courtesy UAA' + (n ? ' and ' + n : '') + ', FloridaGators.com';
  const G = [
    ['Florida Atlantic', 'FAU', 'Saturday, Sept. 5. The Swamp', 66, 21, 'Ten scores in 11 possessions and 624 yards on opening night.', '01', CS],
    ['Campbell', 'CAM', 'Saturday, Sept. 12. The Swamp', 52, 3, 'Vernell Brown III took back-to-back punts to the house, 64 yards and then 70.', '02', uaa('Ethan Caruso')],
    ['Auburn', 'AUB', 'Saturday, Sept. 19. Jordan-Hare Stadium', 44, 39, 'Fourth-and-1, fourth quarter: Jadan Baugh went 53 yards. Florida outlasted 16 penalties.', '03', CS, 1],
    ['Ole Miss', 'MISS', 'Saturday, Sept. 26. The Swamp', 52, 28, 'Baugh carried 29 times for 142 yards against the No. 4 team in the country.', '', ''],
    ['Missouri', 'MIZ', 'Saturday, Oct. 3. Faurot Field', 17, 45, 'It was 10-10 late in the first half. Missouri scored the next 35.', '', ''],
    ['South Carolina', 'SC', 'Saturday, Oct. 10. The Swamp', 19, 38, 'Homecoming, and the 500th game in The Swamp. LaNorris Sellers threw four touchdown passes.', '06', CS],
    ['Texas', 'TEX', 'Saturday, Oct. 17. Austin', 27, 24, 'Five sacks of Arch Manning and the first road win over a top-10 team since 2012.', '07', uaa('Hannah White')],
    ['Georgia', 'UGA', 'Saturday, Oct. 31. Atlanta', 8, 27, 'Four turnovers. Georgia led 24-0 at the half.', '08', CS],
    ['Oklahoma', 'OU', 'Saturday, Nov. 7. The Swamp', 7, 23, 'Florida\'s fewest points at home since 2015.', '09', uaa('Emma Brugna')],
    ['Kentucky', 'UK', 'Saturday, Nov. 14. Lexington', 21, 14, 'Back in the lineup, Aaron Philo ran for the go-ahead score.', '10', uaa()],
    ['Vanderbilt', 'VAN', 'Saturday, Nov. 21. The Swamp', 34, 27, 'Down seven at the half on Senior Day. Baugh won it with 2:18 left.', '11', CS],
    ['Florida State', 'FSU', 'Friday, Nov. 27. Tallahassee', 26, 10, 'Six sacks, two J\'Vari Flowers interceptions and a third straight win over the Seminoles.', '12', CS]
  ];

  /* ---------- digits ---------- */
  const digit = (n, set) => { const i = document.createElement('i'); i.dataset.s = set; i.style.backgroundPosition = n * 100 / 9 + '% 0'; return i; };
  $$('.dg i').forEach(i => { i.style.backgroundPosition = i.dataset.d * 100 / 9 + '% 0'; });

  /* ---------- depth: layers drift with a slow sway and follow the finger ---------- */
  let drag = 0, dragT = 0, raf = 0, t0 = performance.now();
  const layers = scenes.map(s => $$('.ly', s).map(e => [e, +e.dataset.z]));
  const canvas = $('.dust'), cx = canvas.getContext('2d'); let motes = [];
  function size() { const r = Math.min(devicePixelRatio || 1, 2); canvas.width = innerWidth * r; canvas.height = innerHeight * r; motes = Array.from({ length: innerWidth < 900 ? 34 : 70 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() ** 3 * 2.4, s: Math.random() * 6.3 })); }
  function dust(t) {
    const W = canvas.width, H = canvas.height, k = W / innerWidth; cx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.y -= .00016 * m.z; m.x += Math.sin(t / 2600 + m.s) * .00016 * m.z; if (m.y < -.03) { m.y = 1.03; m.x = Math.random(); }
      cx.globalAlpha = (.28 + .3 * Math.sin(t / 900 + m.s)) * Math.min(1, 1.5 - m.z * .3); cx.fillStyle = m.s > 4.4 ? '#ff8a4a' : '#dfe8ff';
      cx.beginPath(); cx.arc((m.x * W) - drag * 30 * m.z * k, m.y * H, m.z * k, 0, 7); cx.fill();
    }
  }
  function tick(t) {
    raf = 0; if (calm() || document.hidden) return;
    drag += (dragT - drag) * .16; const a = (t - t0) / 1000, sx = Math.sin(a / 3.1) * .32, sy = Math.cos(a / 4.3) * .22;
    for (const [e, z] of layers[at]) e.style.transform = `translate3d(${((sx + drag) * z).toFixed(2)}px,${(sy * z).toFixed(2)}px,0)`;
    if (at === 0) dust(t);
    if (at < 2 || (at === 2 && scenes[2].scrollTop < innerHeight) || Math.abs(drag) > .01) run();
  }
  const run = () => { if (!raf && !calm()) raf = requestAnimationFrame(tick); };
  addEventListener('resize', () => { size(); run(); }); document.addEventListener('visibilitychange', run);
  still.addEventListener('change', () => { layers.flat().forEach(([e]) => { e.style.transform = ''; }); run(); });

  /* ---------- entrances ---------- */
  const an = (e, k, o) => e && !calm() ? e.animate(k, { fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)', ...o }) : null;
  function enter(i) {
    const s = scenes[i];
    if (i === 0) {
      const flick = [{ opacity: 0 }, { opacity: .9, offset: .12 }, { opacity: .15, offset: .2 }, { opacity: 1, offset: .42 }, { opacity: .7, offset: .5 }, { opacity: 1 }];
      an($('.rig.l', s), flick, { duration: 900, delay: 120, easing: 'linear' }); an($('.rig.r', s), flick, { duration: 900, delay: 420, easing: 'linear' });
      an($('.cbg', s), [{ opacity: 0 }, { opacity: 1 }], { duration: 1100, delay: 350 });
      an($('.man', s), [{ opacity: 0, filter: 'brightness(0)' }, { opacity: 1, filter: 'brightness(0)', offset: .3 }, { opacity: 1, filter: 'brightness(1)' }], { duration: 1300, delay: 350, easing: 'ease-out' });
      an($('.year', s), [{ opacity: 0, translate: '0 -60px', scale: 1.25 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 650, delay: 900 });
      an($('.one', s), [{ opacity: 0, scale: 2.1 }, { opacity: 1, scale: .97, offset: .7 }, { opacity: 1, scale: 1 }], { duration: 560, delay: 1350, easing: 'cubic-bezier(.5,0,.3,1)' });
      an($('.clines', s), [{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 1700 });
    }
    if (i === 1) {
      $$('.push', s).forEach(e => an(e, [{ scale: 1.16 }, { scale: 1 }], { duration: 7000, easing: 'cubic-bezier(.1,.6,.3,1)' }));
      $$('.n26 i', s).forEach((e, n) => an(e, [{ translate: '0 -110%' }, { translate: '0 0' }], { duration: 760, delay: 330 + n * 130 }));
      an($('.gtxt', s), [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 700 });
    }
    if (i === 2 && s.scrollTop < 10) {
      an($('.smen', s), [{ scale: 1.12, transformOrigin: '50% 30%' }, { scale: 1, transformOrigin: '50% 30%' }], { duration: 2600 });
      an($('.shead h2', s), [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 700, delay: 380 });
    }
    if (i === 3) $$('#bars b').forEach((b, n) => an(b, [{ scale: '1 0', transformOrigin: b.parentNode.className.includes('w') ? '50% 100%' : '50% 0' }, { scale: '1 1', transformOrigin: b.parentNode.className.includes('w') ? '50% 100%' : '50% 0' }], { duration: 520, delay: 520 + n * 45 }));
  }

  /* ---------- page turns. Each one belongs to the page it leaves. ---------- */
  const oct = (x, y, w, h) => `polygon(${[[-.5, -1], [.5, -1], [1, -.6], [1, .6], [.5, 1], [-.5, 1], [-1, .6], [-1, -.6]].map(([a, b]) => `${x + a * w}px ${y + b * h}px`).join(',')})`;
  async function throughO(a, b) { // fly through the counter of the O in ONE
    const r = $('.one').getBoundingClientRect(), x = r.left + r.width * .172, y = r.top + r.height * .5, D = Math.hypot(innerWidth, innerHeight) * 1.5;
    b.style.zIndex = 3; const e = 'cubic-bezier(.7,0,.25,1)', o = { duration: 900, easing: e, fill: 'both' };
    const m = [a.animate([{ transform: 'scale(1)', transformOrigin: `${x}px ${y}px` }, { transform: 'scale(7)', transformOrigin: `${x}px ${y}px` }], o),
      b.animate([{ clipPath: oct(x, y, r.width * .036, r.height * .27) }, { clipPath: oct(x, y, D, D) }], o)];
    await Promise.all(m.map(q => q.finished)); m.forEach(q => q.cancel());
  }
  async function stroke(a, b, dir) { // one orange brush stroke wipes the page
    const W = innerWidth, S = slab.offsetWidth || 500, tilt = innerHeight * .14; b.style.zIndex = 3; slab.style.visibility = 'visible';
    const sh = Math.atan(tilt * 2 / innerHeight) * 57.3, o = { duration: 780, easing: 'cubic-bezier(.6,.05,.3,1)', fill: 'both' }, E = S * .5;
    const x0 = dir > 0 ? W + S : -S * 1.6, x1 = dir > 0 ? -S * 1.6 : W + S;
    const cl = x => dir > 0 ? `polygon(${x + E + tilt}px 0,${W * 3}px 0,${W * 3}px 100%,${x + E - tilt}px 100%)` : `polygon(${-W * 2}px 0,${x + E + tilt}px 0,${x + E - tilt}px 100%,${-W * 2}px 100%)`;
    const m = [slab.animate([{ transform: `translateX(${x0}px) skewX(${-sh}deg)` }, { transform: `translateX(${x1}px) skewX(${-sh}deg)` }], o), b.animate([{ clipPath: cl(x0) }, { clipPath: cl(x1) }], o),
      a.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-dir * 14}%)` }], o)];
    await Promise.all(m.map(q => q.finished)); m.forEach(q => q.cancel()); slab.style.visibility = 'hidden';
  }
  async function lights(a, b) { // the stadium goes dark, then the banks come up one at a time
    black.style.visibility = 'visible'; await black.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'both' }).finished;
    a.classList.remove('mv'); b.style.zIndex = 3; const k = [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: .2, offset: .3 }, { opacity: 1 }];
    $('.l', black).animate(k, { duration: 420, fill: 'both' }); await $('.r', black).animate(k, { duration: 420, delay: 200, fill: 'both' }).finished;
    enter(3); await black.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, fill: 'both', easing: 'ease-out' }).finished;
    black.getAnimations({ subtree: true }).forEach(q => q.cancel()); black.style.visibility = 'hidden';
  }
  async function go(n, push = true) {
    if (busy || n === at || n < 0 || n >= scenes.length) return; busy = true;
    const from = at, a = scenes[from], b = scenes[n]; quiet(); a.classList.add('mv'); b.classList.add('mv'); a.style.zIndex = 1;
    layers[n].forEach(([e]) => { e.style.transform = ''; }); if (n === 2 || n === 3) b.scrollTop = 0;
    warm(n); const pic = $$('img', b).filter(i => i.getAttribute('src') && !i.closest('[hidden]')).slice(0, 6); await Promise.race([Promise.all(pic.map(i => i.decode().catch(() => { }))), new Promise(r => setTimeout(r, 700))]);
    dragT = 0; const fwd = n > from, big = Math.abs(n - from) > 1;
    try {
      if (calm()) { /* straight cut */ }
      else if (fwd && from === 0 && n === 1) { setTimeout(() => enter(1), 120); await throughO(a, b); }
      else if (fwd && n === 3) await lights(a, b);
      else { if (n !== 0 || big) setTimeout(() => enter(n), 60); await stroke(a, b, fwd ? 1 : -1); }
    } finally {
      at = n; scenes.forEach((s, i) => { s.classList.toggle('on', i === n); s.classList.remove('mv'); s.style.zIndex = ''; s.inert = i !== n; });
      drag = 0; busy = false; mark(); run(); if (push) try { history.replaceState(null, '', '#' + b.id); } catch (e) { }
      if (n > 1) b.focus({ preventScroll: true }); $('#live').textContent = b.getAttribute('aria-label'); warm(n + 1);
    }
  }
  const mark = () => { $$('#tabs button').forEach((b, i) => i === at ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); $('.prog').hidden = at !== 2; $('#prev').disabled = !at; $('#next').disabled = at === scenes.length - 1; };
  // a scene's pictures load when the reader is one page away, so the cover opens on its own weight
  const warm = n => {
    const s = scenes[n]; if (!s || !s.classList.contains('cold')) return; s.classList.remove('cold');
    $$('[data-src]', s).forEach(i => { i.src = i.dataset.src; delete i.dataset.src; }); $$('[data-poster]', s).forEach(v => { v.poster = v.dataset.poster; });
    if (n === 3) pick(11);
  };

  /* ---------- input: swipe, keys, wheel, buttons ---------- */
  $('#tabs').innerHTML = scenes.map(s => `<li><button>${s.dataset.name}</button></li>`).join('');
  $$('#tabs button').forEach((b, i) => b.onclick = () => go(i)); $('#prev').onclick = () => go(at - 1); $('#next').onclick = () => go(at + 1);
  $$('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
  let p = null;
  $('#mag').addEventListener('touchstart', e => { p = e.touches.length > 1 || e.target.closest('#bars,video') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, a: '' }; }, { passive: true });
  $('#mag').addEventListener('touchmove', e => { if (!p) return; const x = e.touches[0].clientX - p.x, y = e.touches[0].clientY - p.y; if (!p.a && Math.hypot(x, y) > 9) p.a = Math.abs(x) > Math.abs(y) * 1.2 ? 'x' : 'y'; p.dx = x; p.dy = y; if (p.a === 'x') { dragT = Math.max(-1.6, Math.min(1.6, x / 90)); run(); } }, { passive: true });
  $('#mag').addEventListener('touchend', () => { if (!p) return; const q = p; p = null; dragT = 0; run(); if (q.a === 'x' && Math.abs(q.dx) > 52) go(at + (q.dx < 0 ? 1 : -1)); else if (q.a === 'y' && at < 2 && Math.abs(q.dy) > 64) go(at + (q.dy < 0 ? 1 : -1)); }, { passive: true });
  $('#mag').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && at < 3) { dragT = .5 - e.clientX / innerWidth; run(); } });
  let wt = 0; $('#mag').addEventListener('wheel', e => { if (at > 1 || Math.abs(e.deltaY) < 12 || Date.now() - wt < 1200) return; wt = Date.now(); go(at + Math.sign(e.deltaY)); }, { passive: true });
  addEventListener('keydown', e => { if (e.target.id === 'bars' || e.target.tagName === 'VIDEO' || e.altKey || e.metaKey || e.ctrlKey) return; if (e.key === 'ArrowRight' || e.key === 'PageDown' && at < 2) go(at + 1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp' && at < 2) go(at - 1); });

  /* ---------- game: the untouched photograph ---------- */
  $('#rawb').onclick = e => { const r = $('.raw'), on = r.hidden; if (!r.src) r.src = 'img/game-raw.webp'; r.hidden = !on; $('#game').classList.toggle('rawon', on); e.target.textContent = on ? 'Back to the page' : 'See the photo as shot'; e.target.setAttribute('aria-pressed', on); };

  /* ---------- story progress ---------- */
  scenes[2].addEventListener('scroll', () => { const s = scenes[2]; $('.prog i').style.transform = `scaleX(${s.scrollTop / (s.scrollHeight - s.clientHeight || 1)})`; run(); }, { passive: true });

  /* ---------- season dial ---------- */
  const bars = $('#bars'), shots = $('.shots'); let cur = -1;
  bars.innerHTML = G.map(g => { const m = g[3] - g[4]; return `<span class="${m > 0 ? 'w' : 'l'}"><b style="height:${(8 + Math.abs(m) / 49 * 40).toFixed(1)}%"></b><em>${g[1]}</em></span>`; }).join('');
  function pick(n) {
    n = Math.max(0, Math.min(11, n)); if (n === cur) return; const dir = n > cur ? 1 : -1, first = cur < 0; cur = n; const [opp, , when, f, o, fact, ph, cr, au] = G[n], win = f > o;
    $$('span', bars).forEach((s, i) => s.classList.toggle('on', i === n));
    const done = G.slice(0, n + 1), w = done.filter(g => g[3] > g[4]).length; $('#rec').textContent = `Record: ${w}-${n + 1 - w}`;
    $('#when').textContent = when; $('#opp').textContent = (win ? 'Florida beats ' : 'Florida loses to ') + opp; $('#fact').textContent = fact; $('#scr').textContent = cr;
    bars.setAttribute('aria-valuenow', n + 1); bars.setAttribute('aria-valuetext', `Game ${n + 1}: Florida ${f}, ${opp} ${o}`);
    const sc = $('#score'); sc.setAttribute('role', 'img'); sc.setAttribute('aria-label', `Florida ${f}, ${opp} ${o}`);
    const ds = [...String(f)].map(c => digit(c, win ? 'o' : 'w')).concat([...String(o)].map(c => digit(c, 'd'))); ds[String(f).length].classList.add('op'); sc.replaceChildren(...ds);
    if (!first) ds.forEach((d, i) => an(d, [{ translate: `0 ${dir * 105}%` }, { translate: '0 0' }], { duration: 340, delay: i * 35 }));
    const quietPick = !au; $('#pick').hidden = quietPick; if (quietPick) quiet();
    const old = [...shots.children]; const img = document.createElement(ph ? 'img' : 'div'); if (ph) { img.src = `img/s-${ph}.webp`; img.alt = ''; }
    $('.paint').classList.toggle('loss', !win);
    if (!ph) { old.forEach(x => { const q = an(x, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); q ? q.onfinish = () => x.remove() : x.remove(); }); return; }
    shots.append(img); const wipe = dir > 0 ? ['polygon(120% 0,120% 0,100% 100%,100% 100%)', 'polygon(-20% 0,120% 0,100% 100%,-40% 100%)'] : ['polygon(0 0,0 0,-20% 100%,-20% 100%)', 'polygon(0 0,140% 0,120% 100%,-20% 100%)'];
    const show = () => { const q = first ? null : an(img, [{ clipPath: wipe[0], scale: 1.12 }, { clipPath: wipe[1], scale: 1 }], { duration: 480 }); const end = () => old.forEach(x => x.remove()); q ? q.onfinish = end : end(); };
    img.style.visibility = 'hidden'; img.decode().catch(() => { }).then(() => { img.style.visibility = ''; if (img.isConnected) show(); });
  }
  const fromX = e => { const r = bars.getBoundingClientRect(); pick(Math.floor((e.clientX - r.left) / r.width * 12)); };
  bars.addEventListener('pointerdown', e => { bars.setPointerCapture(e.pointerId); fromX(e); }); bars.addEventListener('pointermove', e => { if (bars.hasPointerCapture(e.pointerId)) fromX(e); });
  bars.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); pick(cur + d); } else if (e.key === 'Home') pick(0); else if (e.key === 'End') pick(11); });

  /* ---------- sound and video: only ever on a tap ---------- */
  function quiet() { vid.pause(); if (au) { au.pause(); au.currentTime = 0; } $('#pick').textContent = 'Hear the pick from our show'; }
  play.onclick = () => { quiet(); vid.controls = true; vid.play().catch(() => { }); }; vid.onplay = () => { play.hidden = true; play.style.display = 'none'; }; vid.onended = () => { play.hidden = false; play.style.display = ''; vid.controls = false; vid.load(); };
  $('#pick').onclick = () => { if (au && !au.paused) return quiet(); vid.pause(); if (!au) { au = new Audio('vid/auburn-pick.mp3'); au.onended = quiet; } au.play().then(() => { $('#pick').textContent = 'Stop. Ryan Urquhart, 28-27'; }).catch(() => { $('#pick').textContent = 'Sound did not load. Try again'; }); };
  $('#todown').onclick = () => scenes[3].scrollTo({ top: $('#thea').offsetTop, behavior: calm() ? 'auto' : 'smooth' });

  /* ---------- open ---------- */
  size(); const h = scenes.findIndex(s => '#' + s.id === location.hash); if (h > 0) at = h;
  scenes.forEach((s, i) => { s.classList.toggle('on', i === at); s.inert = i !== at; }); warm(at); mark(); enter(at); run();
  const later = () => setTimeout(() => warm(at + 1), 400); document.readyState === 'complete' ? later() : addEventListener('load', later);
  addEventListener('hashchange', () => { const i = scenes.findIndex(s => '#' + s.id === location.hash); if (i >= 0) go(i, false); });
})();
