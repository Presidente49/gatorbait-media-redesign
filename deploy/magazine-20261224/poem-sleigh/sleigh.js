// Santa's orange sleigh and eight reindeer over The Swamp.
// Everything is laid out in the photo's own pixels (3000x969) and scaled per output.
const OUT = {
  // k = output px per photo px, ox = left edge of the crop in photo px
  banner: { W: 2400, H: 775, k: 0.8, ox: 0,
            arc: [[575, 268], [1500, 104], [2400, 168]], s: 0.8, sleigh: 1.0, t0: 0.2, gs: 0.76 },
  post:   { W: 1920, H: 1080, k: 1080 / 969, ox: 800,
            arc: [[1040, 268], [1700, 110], [2400, 160]], s: 0.7, sleigh: 0.8, t0: 0.21, gs: 0.6 },
};
const Q = new URLSearchParams(location.search), v = OUT[Q.get('v')] || OUT.banner;
const GATORS = Q.get('team') === 'gators';   // variant B: eight tiny alligators instead of reindeer
const cv = document.getElementById('c'); cv.width = v.W; cv.height = v.H;
const ctx = cv.getContext('2d');
const ORANGE = '#FA4616', BLUE = '#0021A5', CREAM = '#FFF1DE';

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const [P0, P1, P2] = v.arc;
const pt = t => [(1 - t) ** 2 * P0[0] + 2 * t * (1 - t) * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * t * (1 - t) * P1[1] + t * t * P2[1]];
const ang = t => Math.atan2(2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]), 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]));
const photoSpace = c => c.setTransform(v.k, 0, 0, v.k, -v.ox * v.k, 0);

// ---------- drawn pieces (local units, facing right) ----------
function reindeer(c, warm) {
  const g = c.createLinearGradient(0, -165, 0, 70);
  if (warm) { g.addColorStop(0, '#FFF6E8'); g.addColorStop(.5, '#FFC08A'); g.addColorStop(1, '#FA5A1E'); }
  else { g.addColorStop(0, '#F1F4FF'); g.addColorStop(.5, '#A9BBFF'); g.addColorStop(1, '#4A66F0'); }
  c.fillStyle = g; c.strokeStyle = g; c.lineCap = 'round'; c.lineJoin = 'round';
  // far-side legs first, a touch thinner
  c.lineWidth = 9;
  c.beginPath(); c.moveTo(30, 14); c.lineTo(60, 54); c.lineTo(96, 60);
  c.moveTo(-34, 14); c.lineTo(-58, 52); c.lineTo(-96, 62); c.stroke();
  // near legs, stretched in a gallop
  c.lineWidth = 12;
  c.beginPath(); c.moveTo(42, 10); c.lineTo(82, 40); c.lineTo(120, 30);
  c.moveTo(-44, 8); c.lineTo(-78, 38); c.lineTo(-116, 30); c.stroke();
  // body, neck, head
  c.beginPath(); c.ellipse(0, 0, 64, 27, -0.08, 0, 7); c.fill();
  c.beginPath(); c.moveTo(26, -22); c.quadraticCurveTo(60, -40, 76, -84); c.lineTo(104, -70); c.quadraticCurveTo(88, -18, 56, 16); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(98, -82, 27, 13.5, -0.22, 0, 7); c.fill();
  c.beginPath(); c.ellipse(119, -76, 12, 9.5, -0.1, 0, 7); c.fill();
  c.beginPath(); c.moveTo(82, -90); c.lineTo(62, -110); c.lineTo(92, -96); c.closePath(); c.fill();            // ear
  c.beginPath(); c.moveTo(-56, -14); c.quadraticCurveTo(-84, -34, -76, -4); c.closePath(); c.fill();            // tail
  // antlers: a swept main beam with three tines, and the far antler behind it
  const antler = (dx, dy, w) => { c.lineWidth = w; c.beginPath();
    c.moveTo(86 + dx, -94 + dy); c.bezierCurveTo(66 + dx, -122 + dy, 70 + dx, -146 + dy, 100 + dx, -160 + dy);
    c.moveTo(74 + dx, -124 + dy); c.lineTo(52 + dx, -140 + dy);
    c.moveTo(77 + dx, -148 + dy); c.lineTo(58 + dx, -162 + dy);
    c.moveTo(88 + dx, -98 + dy); c.quadraticCurveTo(108 + dx, -118 + dy, 126 + dx, -112 + dy); c.stroke(); };
  antler(14, 6, 5); antler(0, 0, 7);
  // collar in the other school colour
  c.strokeStyle = warm ? BLUE : ORANGE; c.lineWidth = 9; c.beginPath(); c.moveTo(52, -42); c.lineTo(80, -22); c.stroke();
  c.fillStyle = CREAM; c.beginPath(); c.arc(70, -22, 5, 0, 7); c.fill();
}
// Variant B: one small cartoon alligator, ink outline like a newspaper cartoon.
// o = { i, open (jaw, radians), phase (leg paddle), wag (tail), lead (hat + red nose), dark }
function gator(c, o) {
  const INK = '#06103F', G1 = o.dark ? '#3E9A3C' : '#5DBB4A', G2 = o.dark ? '#236B2C' : '#2F8A36', BELLY = '#FFE9B8';
  c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 4.5;
  const ink = p => { p ? (c.fill(p), c.stroke(p)) : (c.fill(), c.stroke()); };
  const g = c.createLinearGradient(0, -50, 0, 40); g.addColorStop(0, G1); g.addColorStop(1, G2);
  const leg = (x, y, a, far) => { c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = far ? G2 : g; c.beginPath(); c.moveTo(-10, -6); c.lineTo(-9, 24); c.quadraticCurveTo(-12, 36, 2, 37); c.lineTo(24, 36); c.quadraticCurveTo(30, 28, 16, 25); c.lineTo(11, 24); c.lineTo(11, -6); c.closePath(); ink();
    c.fillStyle = BELLY; for (const tx of [8, 15, 22]) { c.beginPath(); c.arc(tx, 36, 2.6, 0, 7); c.fill(); } c.restore(); };
  // far legs, paddling out of step
  leg(-30, 18, .9 * Math.sin(o.phase + 2.2) + .2, true); leg(34, 18, .9 * Math.sin(o.phase + .9) - .5, true);
  // tail, straight out the back with a flick
  c.fillStyle = g; c.beginPath(); c.moveTo(-44, -26); c.quadraticCurveTo(-92, -32 - o.wag * .4, -134, -52 - o.wag); c.quadraticCurveTo(-98, 4 - o.wag * .3, -44, 26); c.closePath(); ink();
  c.fillStyle = G2; for (let k = 0; k < 4; k++) { const u = .18 + k * .2, x = -44 - u * 90, y = -27 - u * (25 + o.wag) - 2; c.beginPath(); c.moveTo(x + 9, y + 2); c.lineTo(x - 3, y - 13); c.lineTo(x - 11, y + 5); c.closePath(); ink(); }
  // round body and pale belly
  const body = new Path2D(); body.ellipse(0, 0, 62, 35, 0, 0, 7); c.fillStyle = g; c.fill(body);
  c.save(); c.clip(body); c.fillStyle = BELLY; c.beginPath(); c.ellipse(4, 30, 60, 22, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(6,16,63,.28)'; c.lineWidth = 2.5; for (const bx of [-30, -10, 10, 30]) { c.beginPath(); c.moveTo(bx, 12); c.lineTo(bx + 3, 36); c.stroke(); } c.restore();
  c.strokeStyle = INK; c.lineWidth = 4.5; c.stroke(body);
  c.fillStyle = G2; for (const sx of [-34, -14, 6]) { c.beginPath(); c.moveTo(sx - 9, -32 + Math.abs(sx) * .08); c.lineTo(sx, -48 + Math.abs(sx) * .1); c.lineTo(sx + 9, -32 + Math.abs(sx) * .08); c.closePath(); ink(); }
  // harness band
  c.strokeStyle = o.i % 2 ? ORANGE : '#2B4BE0'; c.lineWidth = 10; c.beginPath(); c.moveTo(30, -31); c.quadraticCurveTo(40, 0, 30, 31); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 4.5; c.fillStyle = '#FFD25A'; c.beginPath(); c.arc(36, 30, 6, 0, 7); ink();
  // near legs
  leg(-34, 22, .9 * Math.sin(o.phase) + .2, false); leg(26, 22, .9 * Math.sin(o.phase + 3.1) - .5, false);
  // head: lower jaw, mouth, upper jaw, hinged at the cheek
  const hx = 44, hy = -6;
  c.save(); c.translate(hx, hy);
  if (o.open > .12) { c.fillStyle = '#C22A2A'; c.beginPath(); c.moveTo(0, 0); c.lineTo(96 * Math.cos(-o.open), 96 * Math.sin(-o.open) + 4); c.lineTo(90 * Math.cos(o.open * .7), 90 * Math.sin(o.open * .7) + 6); c.closePath(); ink(); }
  const teeth = (y, dir, n) => { c.fillStyle = '#FFFFFF'; c.lineWidth = 2.5; for (let k = 0; k < n; k++) { const x = 30 + k * 13; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x, y + dir * 10); c.lineTo(x + 5, y); c.closePath(); ink(); } c.lineWidth = 4.5; };
  c.save(); c.rotate(o.open * .7); if (o.open > .12) teeth(4, -1, 5);
  c.fillStyle = BELLY; c.beginPath(); c.moveTo(-10, 2); c.lineTo(92, 4); c.quadraticCurveTo(104, 8, 96, 16); c.quadraticCurveTo(40, 30, -8, 26); c.closePath(); ink(); c.restore();
  c.save(); c.rotate(-o.open); teeth(0, 1, 6);
  c.fillStyle = g; c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(-16, -30, 6, -40); c.quadraticCurveTo(22, -52, 34, -34); c.quadraticCurveTo(60, -22, 82, -24); c.quadraticCurveTo(94, -36, 104, -22); c.quadraticCurveTo(112, -6, 100, 0); c.closePath(); ink();
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(20, -37, 12, 0, 7); ink(); c.fillStyle = INK; c.beginPath(); c.arc(24, -36, 5, 0, 7); c.fill();
  c.beginPath(); c.arc(88, -22, 2.6, 0, 7); c.fill();
  if (o.lead) {
    c.fillStyle = ORANGE; c.beginPath(); c.moveTo(-10, -34); c.quadraticCurveTo(6, -84, 34, -44); c.quadraticCurveTo(0, -96, -44, -70); c.quadraticCurveTo(-22, -62, -10, -34); c.closePath(); ink();
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(-14, -30); c.quadraticCurveTo(10, -52, 38, -40); c.lineTo(34, -52); c.quadraticCurveTo(10, -64, -12, -42); c.closePath(); ink();
    c.beginPath(); c.arc(-46, -70, 10, 0, 7); ink();
    c.fillStyle = '#FF2B1C'; c.beginPath(); c.arc(104, -24, 12, 0, 7); ink(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(100, -29, 3.5, 0, 7); c.fill();
  }
  c.restore(); c.restore();
}
function sleigh(c) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  // runners
  c.strokeStyle = '#FFE3B5'; c.lineWidth = 9; c.beginPath();
  c.moveTo(-178, 80); c.lineTo(118, 80); c.quadraticCurveTo(190, 80, 194, 28); c.quadraticCurveTo(194, 6, 172, 12);
  c.moveTo(-96, 40); c.lineTo(-96, 80); c.moveTo(62, 40); c.lineTo(62, 80); c.stroke();
  // sack of presents
  let g = c.createLinearGradient(0, -150, 0, -30); g.addColorStop(0, '#FFF1DE'); g.addColorStop(1, '#E9B77A');
  c.fillStyle = g; c.beginPath(); c.ellipse(-78, -82, 52, 54, 0.15, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-92, -128); c.lineTo(-104, -158); c.lineTo(-64, -150); c.lineTo(-66, -128); c.closePath(); c.fill();
  c.strokeStyle = BLUE; c.lineWidth = 6; c.beginPath(); c.moveTo(-96, -130); c.lineTo(-62, -130); c.stroke();
  // Santa: blue coat, white trim
  g = c.createLinearGradient(0, -130, 0, -30); g.addColorStop(0, '#2B4BE0'); g.addColorStop(1, BLUE);
  c.fillStyle = g; c.beginPath(); c.ellipse(22, -74, 40, 48, 0, 0, 7); c.fill();
  c.strokeStyle = '#1E3ED0'; c.lineWidth = 20; c.beginPath(); c.moveTo(30, -88); c.lineTo(84, -70); c.stroke();          // arm
  c.fillStyle = CREAM; c.beginPath(); c.arc(90, -69, 11, 0, 7); c.fill();                                                 // mitten
  c.strokeStyle = CREAM; c.lineWidth = 9; c.beginPath(); c.moveTo(-12, -58); c.lineTo(58, -56); c.stroke();               // belt
  c.fillStyle = '#F3C9A4'; c.beginPath(); c.arc(36, -138, 22, 0, 7); c.fill();                                           // face
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(18, -134); c.quadraticCurveTo(24, -96, 50, -100); c.quadraticCurveTo(68, -110, 60, -136); c.quadraticCurveTo(40, -122, 18, -134); c.fill(); // beard
  c.fillStyle = '#2B4BE0'; c.beginPath(); c.moveTo(14, -150); c.quadraticCurveTo(30, -186, 60, -152); c.quadraticCurveTo(20, -200, -22, -176); c.quadraticCurveTo(0, -172, 14, -150); c.fill(); // hat
  c.strokeStyle = '#FFFFFF'; c.lineWidth = 10; c.beginPath(); c.moveTo(14, -150); c.lineTo(60, -152); c.stroke();
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(-24, -176, 10, 0, 7); c.fill();
  // sleigh body
  g = c.createLinearGradient(0, -120, 0, 44); g.addColorStop(0, '#FF8A4C'); g.addColorStop(.45, ORANGE); g.addColorStop(1, '#C8340A');
  const body = new Path2D();
  body.moveTo(-170, -98); body.quadraticCurveTo(-122, -104, -112, -40); body.lineTo(40, -40);
  body.quadraticCurveTo(96, -46, 110, -98); body.quadraticCurveTo(120, -130, 154, -120); body.quadraticCurveTo(176, -104, 162, -70);
  body.quadraticCurveTo(142, 22, 70, 42); body.lineTo(-112, 42); body.quadraticCurveTo(-182, 30, -170, -98); body.closePath();
  c.fillStyle = g; c.fill(body);
  c.save(); c.clip(body);
  c.strokeStyle = BLUE; c.lineWidth = 15; c.beginPath(); c.moveTo(-190, 8); c.quadraticCurveTo(20, 26, 170, -44); c.stroke();
  c.strokeStyle = CREAM; c.lineWidth = 4; c.beginPath(); c.moveTo(-190, -5); c.quadraticCurveTo(20, 13, 170, -57); c.stroke();
  c.restore();
  c.strokeStyle = '#FFD9B8'; c.lineWidth = 5; c.stroke(body);
}
function sparkle(c, x, y, r, col, a) {
  c.globalAlpha = a; c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 8; i++) { const R = i % 2 ? r * .22 : r, th = i * Math.PI / 4 - Math.PI / 2; c[i ? 'lineTo' : 'moveTo'](x + R * Math.cos(th), y + R * Math.sin(th)); }
  c.closePath(); c.fill(); c.globalAlpha = 1;
}

// ---------- compose ----------
const off = document.createElement('canvas'); off.width = v.W; off.height = v.H; const oc = off.getContext('2d');
// draw a piece on its own layer, then stamp it with coloured glows
function layer(draw, glows) {
  oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, v.W, v.H); photoSpace(oc); draw(oc);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const [col, blur, a] of glows) { ctx.shadowColor = col; ctx.shadowBlur = blur * v.k; ctx.globalAlpha = a; ctx.drawImage(off, 0, 0); }
  ctx.restore();
}
const img = new Image(); img.src = 'swamp-dusk.jpg';
img.onload = () => {
  // 1. the real photo, with one overall dusk-to-night grade (no retouching of the stadium)
  photoSpace(ctx);
  ctx.filter = 'brightness(.80) contrast(1.14) saturate(1.12)'; ctx.drawImage(img, 0, 0); ctx.filter = 'none';
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(118,132,214)'; ctx.fillRect(0, 0, 3000, 969);
  let g = ctx.createLinearGradient(0, 0, 0, 969); g.addColorStop(0, 'rgb(46,58,140)'); g.addColorStop(.3, 'rgb(150,160,222)'); g.addColorStop(.5, 'rgb(255,255,255)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 3000, 969);
  ctx.globalCompositeOperation = 'source-over';

  // 2. a few stars, only in open sky
  const sky = new Path2D('M600 0L1085 145L1095 290L1150 255L1560 255L1560 180L1730 180L1730 255L2140 258L2165 340L2240 325L2470 270L2540 262L2540 0Z');
  ctx.save(); ctx.clip(sky); let r = rng(1224);
  for (let i = 0; i < 150; i++) { const x = 600 + r() * 1940, y = r() * 300, s = r();
    if (s > .93) sparkle(ctx, x, y, 7 + r() * 5, '#FFFFFF', .75); else { ctx.globalAlpha = .25 + s * .55; ctx.fillStyle = s > .6 ? '#DCE4FF' : '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, .9 + s * 1.6, 0, 7); ctx.fill(); } }
  ctx.restore(); ctx.globalAlpha = 1;

  // 3. the trail: a soft ribbon and sparkles behind the sleigh
  const S = v.sleigh, a0 = ang(0) * .75;
  ctx.save(); ctx.lineCap = 'round'; ctx.globalCompositeOperation = 'screen';
  for (const [w, col] of [[120, 'rgba(250,70,22,.05)'], [64, 'rgba(250,70,22,.08)'], [26, 'rgba(255,190,130,.12)'], [8, 'rgba(255,241,222,.22)']]) {
    ctx.filter = `blur(${w * .22 * v.k}px)`; ctx.strokeStyle = col; ctx.lineWidth = w * S; ctx.beginPath();
    for (let t = -.42; t <= .0; t += .02) { const [x, y] = pt(t); ctx[t === -.42 ? 'moveTo' : 'lineTo'](x - 60 * S, y + 50 * S); } ctx.stroke(); }
  ctx.restore(); ctx.filter = 'none';
  layer(c => { const r = rng(8);
    for (let i = 0; i < 170; i++) { const d = r() ** 1.5, t = -.03 - d * .42, [x, y] = pt(t), spread = (18 + d * 120) * S;
      const px = x - 90 * S + (r() - .5) * spread * 1.4, py = y + 46 * S + (r() - .5) * spread, k = r();
      sparkle(c, px, py, (3 + r() * 15 * (1 - d * .5)) * S, k < .45 ? CREAM : k < .78 ? '#FF9A5C' : '#9DB2FF', (1 - d) * .9 + .1); }
    for (let i = 0; i < 60; i++) { const t = .12 + r() * .9, [x, y] = pt(t); sparkle(c, x + (r() - .5) * 60, y + (70 + r() * 50) * v.s, (2 + r() * 5) * v.s, r() < .5 ? CREAM : '#FFB27A', .35 + r() * .4); }
  }, [['rgba(255,150,80,.9)', 10, 1]]);

  // 4. the harness, then the team of eight (count them: i = 0..7)
  const hand = [P0[0] + 92 * S, P0[1] - 68 * S];
  layer(c => { c.strokeStyle = 'rgba(255,241,222,.9)'; c.lineWidth = 3.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(hand[0], hand[1]);
    for (let t = v.t0 - .05; t <= .995; t += .01) { const [x, y] = pt(t); c.lineTo(x, y - 20 * v.s); } c.stroke(); }, [['rgba(250,70,22,.8)', 8, 1]]);
  const team = [];
  for (let i = 0; i < 8; i++) team.push({ i, t: v.t0 + i * (0.985 - v.t0) / 7, warm: i % 2 === 0 });
  if (GATORS) {
    // eight tiny alligators: two mid-chomp, the leader in a Santa hat with a red nose
    const open = [.1, .16, .62, .1, .2, .7, .12, .3], wob = [.1, -.12, .16, -.06, .12, -.16, .08, -.1];
    for (const d of team) { const [x, y] = pt(d.t), th = ang(d.t) * .8 + wob[d.i], lift = d.warm ? 14 : -20;
      layer(c => { c.translate(x, y - 30 + lift * v.gs); c.rotate(th); c.scale(v.gs, v.gs);
        gator(c, { i: d.i, open: open[d.i], phase: d.i * 1.7, wag: 18 * Math.sin(d.i * 2.1), lead: d.i === 7, dark: !d.warm }); },
        d.warm ? [['rgba(250,70,22,.95)', 24, 1], ['rgba(255,190,120,.9)', 6, 1]] : [['rgba(60,100,255,.95)', 24, 1], ['rgba(170,190,255,.9)', 6, 1]]); }
  } else for (const pass of [false, true]) for (const d of team) { if (d.warm !== pass) continue;
    const [x, y] = pt(d.t), th = ang(d.t) * .8, lift = d.warm ? 10 : -16;
    layer(c => { c.translate(x, y + lift * v.s); c.rotate(th); c.scale(v.s * (d.warm ? 1 : .93), v.s * (d.warm ? 1 : .93)); reindeer(c, d.warm); },
      d.warm ? [['rgba(250,70,22,.95)', 26, 1], ['rgba(255,170,90,.9)', 7, 1]] : [['rgba(40,80,255,.95)', 26, 1], ['rgba(150,175,255,.9)', 7, 1]]); }

  // 5. the bright orange sleigh and Santa
  layer(c => { c.translate(P0[0], P0[1]); c.rotate(a0); c.scale(S, S); sleigh(c); }, [['rgba(250,70,22,.95)', 44, 1], ['rgba(255,150,70,.9)', 12, 1]]);
  document.title = 'ready:' + team.length;
};
