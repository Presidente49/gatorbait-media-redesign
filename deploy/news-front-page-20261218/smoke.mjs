// Offline smoke test: runs the bundle against a stub DOM and the real feed XML; prints the generated HTML and JSON-LD.
// node deploy/news-front-page-20261218/smoke.mjs <feed.xml> <out-dir>
import fs from 'node:fs'; import vm from 'node:vm';
const [feedFile, outDir] = process.argv.slice(2);
const xml = fs.readFileSync(feedFile, 'utf8');
const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => m[1]);
const un = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
function itemNode(h) {
  const tag = n => [...h.matchAll(new RegExp('<' + n + '(?: [^>]*)?>([\\s\\S]*?)</' + n + '>', 'g'))].map(m => ({ textContent: un(m[1]), getAttribute: () => '' }));
  return { getElementsByTagName: n => n === 'enclosure' ? [{ getAttribute: () => (h.match(/enclosure url="([^"]+)"/) || [])[1] }] : tag(n), getElementsByTagNameNS: (ns, n) => tag('dc:' + n) };
}
function el(tag) { return { tag, style: {}, children: [], attrs: {}, id: '', className: '', classList: { add() {}, remove() {} }, setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute() {}, hasAttribute() { return false; }, appendChild(c) { this.children.push(c); c.parentNode = this; }, insertBefore(c) { c.parentNode = this; this.inserted = c; }, querySelector() { return null; }, querySelectorAll() { return []; }, contains() { return false; }, insertAdjacentHTML() {}, set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h; } }; }
const fr = el('div'); fr.parentNode = el('div');
const head = el('head'); const created = [];
const doc = { head, createElement: t => { const e = el(t); created.push(e); return e; }, getElementById: () => null, querySelector: s => /feed-page-root/.test(s) ? fr : null, querySelectorAll: () => [], fonts: null };
const win = { __GBM_NP_RSS__: Promise.resolve(xml), addEventListener() {}, location: { pathname: '/gatorbait-media-blogs/categories/gatorbait-news', origin: 'https://www.gatorbaitmedia.com' } };
const ctx = { document: doc, window: win, location: win.location, navigator: {}, console, setTimeout: (f) => 0, DOMParser: class { parseFromString() { return { getElementsByTagName: () => items.map(itemNode) }; } }, fetch: () => Promise.reject(new Error('no net')), Promise, Date, Intl, JSON, URL, String, Array, Object, Math };
ctx.document.documentElement = { classList: { add() {}, remove() {} }, style: { setProperty() {} }, clientWidth: 390 };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../../sports-live/news-front-widget.js', import.meta.url), 'utf8').replace('var D = document, H = document.documentElement', 'var D = document, H = document.documentElement'), ctx);
setTimeout(() => {
  const r = fr.parentNode.inserted;
  if (!r) { console.log('NO ROOT', win.__GBM_NF_FAIL__); process.exit(1); }
  const ld = created.find(e => e.id === 'gbm-nf-ld');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outDir + '/front.html', r.innerHTML); fs.writeFileSync(outDir + '/ld.json', ld.textContent);
  console.log('root html', r.innerHTML.length, 'ld', ld.textContent.length);
}, 200);
