import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const CACHE = process.env.YO_CACHE || path.join(HERE, 'cache');
export const REPO = path.resolve(HERE, '../..');
export const photos = JSON.parse(fs.readFileSync(path.join(HERE, 'photos.json'), 'utf8')).photos;
export const season = JSON.parse(fs.readFileSync(path.join(HERE, 'data/season.json'), 'utf8'));
export const posts = JSON.parse(fs.readFileSync(path.join(HERE, 'content/posts.json'), 'utf8')).posts;
export const edit = JSON.parse(fs.readFileSync(path.join(HERE, 'edit.json'), 'utf8'));
export const config = JSON.parse(fs.readFileSync(path.join(HERE, 'config.json'), 'utf8'));
export const bowl = JSON.parse(fs.readFileSync(path.join(HERE, 'content/bowl.json'), 'utf8'));
export const used = new Set();            // photo keys placed (for the manifest report)

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Smart quotes for print (sources use straight quotes).
export function sq(s) {
  s = esc(s);
  s = s.replace(/(^|[\s(\[—–-])"/g, '$1“').replace(/"/g, '”');
  s = s.replace(/(^|[\s(\[—–“-])'/g, '$1‘').replace(/'/g, '’');
  s = s.replace(/\s--\s/g, ' — ');
  return s;
}
export const url = f => 'file://' + f;
export function photoSrc(key) {
  const p = photos[key];
  if (!p) throw new Error('photo not in manifest: ' + key);
  if (p.hold) throw new Error('photo is on HOLD: ' + key + ' (' + (p.note || '') + ')');
  used.add(key);
  return url(path.join(CACHE, 'web', key + '.jpg'));
}
export function img(key, style = '', cls = '') {
  return `<img data-key="${key}" class="cov ${cls}" src="${photoSrc(key)}" style="${style}" alt="">`;
}
export function cutSrc(key) { used.add(key); return url(path.join(CACHE, 'cut', key + '.png')); }
export function cutProfile(key) { return JSON.parse(fs.readFileSync(path.join(CACHE, 'cut', key + '.json'), 'utf8')); }
// CSS shape-outside polygon from the cutout's per-row extents. side='right' => float on right: text wraps to its left edge.
export function shapePoly(key, side, margin = 0.04) {
  const pr = cutProfile(key); const rows = pr.rows; const n = rows.length; const pts = [];
  if (side === 'right') {
    pts.push('100% 0%'); rows.forEach((r, i) => { const y0 = (i / n * 100).toFixed(1), y1 = ((i + 1) / n * 100).toFixed(1); const x = Math.max(0, (r[0] - margin) * 100).toFixed(1); pts.push(`${x}% ${y0}%`, `${x}% ${y1}%`); });
    pts.push('100% 100%');
  } else {
    pts.push('0% 0%'); rows.forEach((r, i) => { const y0 = (i / n * 100).toFixed(1), y1 = ((i + 1) / n * 100).toFixed(1); const x = Math.min(100, (r[1] + margin) * 100).toFixed(1); pts.push(`${x}% ${y0}%`, `${x}% ${y1}%`); });
    pts.push('0% 100%');
  }
  return `polygon(${pts.join(',')})`;
}
// Cut paragraphs by index from a post (whole paragraphs, writers' words).
export function postText(key, idx) {
  const P = posts[key].paras;
  return idx.map(i => { const p = P[String(i)]; if (!p) throw new Error(`${key} para ${i} missing`); return p; });
}
export function assertQuote(key, q) {
  const all = Object.values(posts[key].paras).map(p => p.x).join(' ');
  const norm = t => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ');
  if (!norm(all).includes(norm(q))) throw new Error(`pull quote not found in ${key}: ${q}`);
  return q;
}
export function paras(key, idx, { dropcap = true, stats = false } = {}) {
  const arr = postText(key, idx);
  let first = true;
  return arr.map(({ t, x }) => {
    const short = x.split(/\s+/).length <= 7 && !/[.?!"]$/.test(x);
    if (t === 'h2' || t === 'h3' || short) return `<p class="sub">${sq(x)}</p>`;
    const cls = first && dropcap ? ' class="dc"' : ''; first = false;
    return `<p${cls}>${sq(x)}</p>`;
  }).join('');
}
export const wordsOf = (key, idx) => postText(key, idx).reduce((n, p) => n + p.x.split(/\s+/).length, 0);
export function qrSvg(QRCode, text) {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'M' }); const n = qr.modules.size; let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.modules.get(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}"><path d="${d}" fill="#000"/></svg>`;
}
export const mk = (small = false) => `<span class="mark" style="font-size:${small ? '11' : '20'}pt">Gator<i></i><b>Bait</b></span>`;
export const record = season.games.map(g => g.fl > g.op ? 'W' : 'L');
