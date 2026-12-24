// Local stand-in for every host /magazine uses. One loopback address per host so the browser cannot share connections between hosts.
// Own files come from this checkout; Wix photos and fonts come from a local cache filled once (never gatorbaitmedia.com).
import http2 from 'node:http2'; import net from 'node:net'; import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process'; import { brotliCompressSync, constants } from 'node:zlib'; import { createHash } from 'node:crypto';
export const HOSTS = ['www.gatorbaitmedia.com', 'cdn.jsdelivr.net', 'fastly.jsdelivr.net', 'static.wixstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'static.parastorage.com', 'siteassets.parastorage.com'];
const TYPES = { js: 'application/javascript', css: 'text/css', webp: 'image/webp', avif: 'image/avif', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2', html: 'text/html; charset=utf-8', svg: 'image/svg+xml' };
export async function start({ cache, page, feed, setupMs = 300, port = 443 }) {
  mkdirSync(cache, { recursive: true });
  if (!process.env.SEALED) throw new Error('Run through tools/magazine-speed/sealed.sh');
  if (!existsSync(cache + '/k.pem')) execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '30', '-subj', '/CN=local', '-keyout', cache + '/k.pem', '-out', cache + '/c.pem'], { stdio: 'ignore' });
  const log = [], missing = []; const br = new Map();
  function remote(url, accept, ua) {
    const k = cache + '/' + createHash('sha1').update(url + '|' + (/wixstatic/.test(url) ? /avif/.test(accept) : '')).digest('hex');
    if (!existsSync(k)) { missing.push([k, url, accept, ua]); return null; } // filled outside the seal by fill.sh
    return [readFileSync(k), readFileSync(k + '.t', 'utf8')];
  }
  const srv = http2.createSecureServer({ key: readFileSync(cache + '/k.pem'), cert: readFileSync(cache + '/c.pem'), allowHTTP1: true }, (q, s) => {
    const host = q.headers[':authority'] || q.headers.host, path = q.url, url = 'https://' + host + path; let body, type, enc;
    const own = /^\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/([^?]+)$/.exec(path);
    if (host === 'www.gatorbaitmedia.com') { if (/^\/magazine/.test(path)) [body, type] = [Buffer.from(page()), TYPES.html]; else if (/^\/blog-feed/.test(path)) [body, type] = [Buffer.from(feed), 'text/xml']; }
    else if (own) { let f = own[1]; if (!existsSync(f)) { const r = remote(url, '*/*', 'curl'); if (r) [body, type] = r; } else [body, type] = [readFileSync(f), TYPES[f.split('.').pop()]]; }
    else if (HOSTS.includes(host)) { const r = remote(url, q.headers.accept || '*/*', q.headers['user-agent']); if (r) [body, type] = r; }
    if (!body) { s.writeHead(404); return s.end(); }
    if (/text|javascript|svg/.test(type)) { const k = createHash('sha1').update(body).digest('hex'); if (!br.has(k)) br.set(k, brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })); body = br.get(k); enc = 'br'; }
    log.push([url, body.length]); s.writeHead(200, { 'content-type': type, 'content-length': body.length, 'access-control-allow-origin': q.headers.origin || '*', 'cache-control': 'public,max-age=31536000', 'timing-allow-origin': '*', ...(enc ? { 'content-encoding': enc } : {}) }); s.end(body);
  });
  { const body = Buffer.from(page()); br.set(createHash('sha1').update(body).digest('hex'), brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })); } // compress the page before timing starts
  await new Promise((r) => srv.listen(8444, '127.0.0.1', r));
  // Each new connection waits two round trips (TCP + TLS), which browser throttling does not add by itself.
  const doors = await Promise.all(HOSTS.map((_, i) => new Promise((r) => { const d = net.createServer((c) => { c.pause(); c.on('error', () => {}); setTimeout(() => { const u = net.connect(8444, '127.0.0.1'); u.setNoDelay(true); c.setNoDelay(true); u.on('error', () => c.destroy()); c.on('close', () => u.destroy()); u.on('close', () => c.destroy()); c.pipe(u); u.pipe(c); }, setupMs); }); d.listen(port, '127.0.0.' + (i + 2), () => r(d)); })));
  return { log, missing, stop: () => { doors.forEach((d) => d.close()); srv.close(); } };
}
