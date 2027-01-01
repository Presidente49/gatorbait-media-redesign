/* One line of pages. Next, a swipe, or an arrow key moves one page. "Play the story" adds the narrator and turns pages by itself; the reader can still turn any page while it plays. */
{
  const ROOT = window.__GBM_Y1_ROOT__ || document, $ = (s, r = ROOT) => r.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const film = $('#film'), cover = $('#cover'), cv = $('#cv'), snd = $('#snd'), next = $('#next'), back = $('#back');
  const voice = new Audio(), music = new Audio('vid/underscore.mp3'); music.loop = true; music.preload = 'none';
  let at = 0, playing = false, turn = 0; // at 0 is the cover; page n is FILM[n - 1]
  const digits = (n, set, op) => [...String(n)].map((d, i) => `<i data-s="${set}" class="${op && !i ? 'op' : ''}" style="background-position:${d * 100 / 9}% 0"></i>`).join('');
  const html = {
    card: p => p.l.map((t, i) => `<p class="${p.id.includes('act') && !i && t.length < 12 ? 'act' : t.length > 58 ? 'sm' : ''}" style="animation-delay:${.3 + i * 1.5}s">${esc(t)}</p>`).join(''),
    photo: p => `<div class="im"><img src="img/${p.i}.webp" alt="" style="object-position:${p.p}"></div><div class="tx"><p class="w">${p.n ? `Game ${p.n}. ` : ''}${esc(p.w)}</p>${p.s ? `<div class="sc2" role="img" aria-label="Florida ${p.s[0]}, ${esc(p.o)} ${p.s[1]}. Record ${p.r}">${digits(p.s[0], p.s[0] > p.s[1] ? 'o' : 'w')}${digits(p.s[1], 'd', 1)}<b>Record ${p.r}</b></div>` : ''}<h2>${esc(p.t)}</h2><p class="x">${esc(p.x)}</p>${p.read ? '<button class="ghost rd">Read Franz Beard\'s column</button>' : ''}<p class="c">${esc(p.c)}${p.u ? `. <a href="${p.u}" target="_blank" rel="noopener">Our full story</a>` : ''}</p></div>`,
    clip: p => `<div class="tx"><p class="w">${esc(p.who)}. ${esc(p.w)}</p><h2>${esc(p.t)}</h2><p class="c">${esc(p.c)}</p></div>`,
    quotes: p => `<p class="w">${esc(p.w)}</p>` + p.l.map(([q, w], i) => `<blockquote style="animation-delay:${.3 + i * 1.3}s"><b>"${esc(q)}"</b><span>${esc(w)}</span></blockquote>`).join('') + `<p class="z" style="animation-delay:${.5 + p.l.length * 1.3}s">${esc(p.x)}</p>`,
    thanks: p => `<div class="im"><img src="img/${p.i}.webp" alt="" style="object-position:${p.p}"></div><div class="tx"><p class="hi">${p.last ? 'Thank you for' : 'Thank you,'}</p><h2>${esc(p.t)}</h2><p class="w">${esc(p.r)}</p><p class="x">${esc(p.x)}</p>${p.last ? '<p class="sg">Buddy and Brenden Martin</p><a class="go" href="https://www.gatorbaitmedia.com/pricing-plans?utm_source=site&utm_medium=year_one_end&utm_campaign=year_one" target="_blank" rel="noopener">Join All Access</a>' : ''}</div>`
  };
  html.ask = p => `<div class="wrap"><h2>${esc(p.t)}</h2><p>${esc(p.x)}</p><ul>${p.l.map(t => `<li>${esc(t)}</li>`).join('')}</ul><a class="go" href="https://www.gatorbaitmedia.com/pricing-plans?utm_source=site&utm_medium=year_one&utm_campaign=year_one" target="_blank" rel="noopener">See All Access plans</a><p class="fine">Already a member? You're all set. Tap Next.</p></div>`;
  const cls = { ask: 'pg ask', card: 'pg card', photo: 'pg', clip: 'pg clp', quotes: 'pg card quo', thanks: 'pg thx' };
  const name = p => p.k === 'thanks' ? (p.last ? 'Thank you' : 'Thank you, ' + p.t) : p.t;

  function go(n, tap = true) {
    if (n < 0 || n > FILM.length) return; const dir = n < at ? -1 : 1, me = ++turn; at = n; const p = FILM[n - 1];
    voice.pause(); cv.pause(); cv.classList.remove('on'); snd.hidden = true;
    if (p && p.k === 'clip') { cv.src = `vid/${p.v.split('/').pop()}.mp4`; cv.muted = false; cv.classList.add('on'); music.pause(); const q = cv.play(); if (q) q.catch(() => { if (me !== turn) return; cv.muted = true; snd.hidden = false; cv.play().catch(() => { }); }); }
    else if (playing && music.paused) music.play().catch(() => { });
    cover.classList.toggle('on', !n); film.classList.toggle('on', !!n);
    if (p) {
      const d = document.createElement('section'); d.className = cls[p.k]; d.setAttribute('aria-label', p.t); d.innerHTML = html[p.k](p); const old = [...film.children].filter(e => e.classList.contains('pg')); film.insertBefore(d, cv);
      const rd = $('.rd', d); if (rd) rd.onclick = openStory;
      const gone = () => old.forEach(e => e.remove()); const slow = !matchMedia('(prefers-reduced-motion: reduce)').matches && d.animate && old.length;
      if (slow) d.animate(p.k === 'card' || p.k === 'quotes' || p.k === 'clip' ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateX(${dir * 9}%)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = gone; else gone();
    }
    for (const q of FILM.slice(n, n + 2)) if (q.i) new Image().src = `img/${q.i}.webp`;
    $('#line i').style.width = n / FILM.length * 100 + '%'; back.disabled = !n;
    const nx = FILM[n]; $('span', next).innerHTML = nx ? `<small>${!n ? 'Start here' : nx.k === 'clip' ? 'Watch next' : 'Next'}</small>${esc(name(nx))}` : '<small>The end</small>Back to the cover'; next.setAttribute('aria-label', nx ? 'Next: ' + name(nx) : 'Back to the cover');
    $('#live').textContent = p ? p.t : 'Cover'; if (playing) narrate(me); if (GB && p && (p.m || p.k === 'ask')) GB.log('page', p.t);
  }
  const rest = ms => new Promise(r => setTimeout(r, ms));
  const line = id => new Promise(r => { voice.onended = r; voice.onerror = () => setTimeout(r, 6000); voice.muted = false; voice.src = `vid/${id}.mp3`; voice.play().catch(() => setTimeout(r, 6000)); });
  async function narrate(me) {
    const p = FILM[at - 1]; if (!p) { await rest(300); if (me === turn && playing) go(1); return; }
    if (p.k === 'clip') await new Promise(r => { cv.onended = r; cv.onerror = () => setTimeout(r, 2500); });
    else if (p.say) { await rest(p.k === 'card' ? 600 : 900); if (me !== turn || !playing) return; await line(p.id); await rest(p.k === 'card' ? 1300 : 900); }
    else await rest(5200);
    if (me !== turn || !playing) return; if (at < FILM.length) go(at + 1); else play(false);
  }
  function play(on) {
    playing = on; $('#play span').textContent = on ? 'Pause' : 'Play the story'; $('#play path').setAttribute('d', on ? 'M3 2h4v14H3zM11 2h4v14h-4z' : 'M3 1l14 8-14 8z'); $('#cplay').textContent = on ? 'Pause' : 'Play the story';
    if (!on) { turn++; voice.pause(); music.pause(); cv.pause(); return; }
    voice.muted = true; voice.src = 'vid/n-own.mp3'; voice.play().catch(() => { }); music.volume = .55; music.play().catch(() => { }); // inside the tap, or phones refuse sound later
    if (!at || at === FILM.length) { cv.load(); go(1); } else go(at);
  }
  // the gate: an email or a log-in opens the film once; the browser remembers it
  const GB = window.__GBM_Y1__ || null, gate = $('#gate'); let then = null;
  const enter = f => { if (!GB || GB.open()) { f(); return; } then = f; gate.hidden = false; $('h2', gate).focus({ preventScroll: true }); GB.log('gate_shown'); };
  const inside = how => { gate.hidden = true; GB.log(how); const f = then; then = null; if (f) f(); };
  $('.x', gate).onclick = () => { gate.hidden = true; }; $('#glog').onclick = () => GB.login(() => inside('logged_in'));
  $('form', gate).onsubmit = ev => { ev.preventDefault(); const F = ev.target, b = $('.go', F), er = $('.er', gate), x = F.elements.email, m = x.value.trim(); if (b.disabled) return; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { er.textContent = 'Please check your email address.'; x.focus(); return; } er.textContent = ''; b.disabled = true; b.textContent = 'Opening'; x.blur();
    (F.elements.company.value ? Promise.resolve() : GB.join(m)).then(() => inside('email'), () => { er.textContent = 'That did not go through. Please try again.'; GB.log('email_failed'); }).then(() => { b.disabled = false; b.textContent = 'Open Year One'; }); };
  if (GB && GB.resume()) { let n = 0; const t = setInterval(() => { if (GB.open()) { clearInterval(t); go(1); } else if (++n > 40) clearInterval(t); }, 250); }
  const fwd = () => at === FILM.length ? go(0) : go(at + 1);
  next.onclick = () => at ? fwd() : enter(fwd); back.onclick = () => go(at - 1); $('#play').onclick = $('#cplay').onclick = () => playing ? play(false) : enter(() => play(true)); $('#cgo').onclick = () => enter(() => go(1));
  snd.onclick = () => { cv.muted = false; cv.currentTime = 0; cv.play(); snd.hidden = true; }; cv.onclick = () => cv.paused ? cv.play() : cv.pause();
  // sheets: the chapter list, and the column
  const menu = $('#menu'), story = $('#story'), sheets = [menu, story]; const open = () => !gate.hidden || sheets.some(s => !s.hidden);
  function shut() { gate.hidden = true; sheets.forEach(s => { s.hidden = true; }); }
  function openStory() { if (playing) play(false); story.querySelectorAll('[data-src]').forEach(i => { i.src = i.dataset.src; delete i.dataset.src; }); story.hidden = false; story.scrollTop = 0; $('.shut', story).focus(); }
  $('#chap').onclick = () => { if (playing) play(false); $('ol', menu).innerHTML = `<li><button data-n="0">Cover</button></li>` + FILM.map((p, i) => p.m ? `<li><button data-n="${i + 1}"${i + 1 === at ? ' aria-current="page"' : ''}><span>${esc(p.k === 'thanks' ? 'Meet the staff' : p.t)}</span><small>${p.o ? esc(p.o) + (p.s ? ' ' + p.s.join('-') : '') : ''}</small></button></li>` : '').join(''); menu.hidden = false; $('.shut', menu).focus(); };
  menu.onclick = e => { const b = e.target.closest('[data-n]'); if (b) { shut(); const n = +b.dataset.n; n ? enter(() => go(n)) : go(0); } }; ROOT.querySelectorAll('.shut').forEach(b => b.onclick = shut);
  let s = null; const stage = $('#mag');
  stage.addEventListener('touchstart', e => { s = e.touches.length > 1 || open() ? null : [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  stage.addEventListener('touchend', e => { if (!s) return; const x = e.changedTouches[0].clientX - s[0], y = e.changedTouches[0].clientY - s[1]; s = null; if (Math.max(Math.abs(x), Math.abs(y)) < 48) return; const d = Math.abs(x) > Math.abs(y) ? -x : -y; if (d > 0) { if (!at) enter(fwd); else if (at < FILM.length) go(at + 1); } else go(at - 1); }, { passive: true });
  addEventListener('keydown', e => { if (document.documentElement.classList.contains('gbm-y1-login')) return; if (e.key === 'Escape') return shut(); if (open() || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight' || e.key === 'PageDown') at ? fwd() : enter(fwd); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(at - 1); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing) play(false); else cv.pause(); } });
  go(0);
}
