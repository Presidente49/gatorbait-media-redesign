// Builds ../year-one-page.js: one script that opens the whole film over a page on gatorbaitmedia.com, in its own shadow root so site styles cannot reach it. Run: node sports-live/year-one/build.js
const fs = require('fs'), path = require('path'), D = __dirname, r = f => fs.readFileSync(path.join(D, f), 'utf8');
const M = JSON.parse(r('media.json'));
const url = k => { const id = M[k]; if (!id) throw Error('No media for ' + k); return /\.mp4$/.test(k) ? `https://video.wixstatic.com/video/${id}/file` : /\.mp3$/.test(k) ? `https://static.wixstatic.com/mp3/${id}` : `https://static.wixstatic.com/media/${id}`; };
const swap = s => s.replace(/(?:img|vid)\/[\w.-]+?\.(?:webp|png|mp4|mp3)/g, url);
const css = swap(r('year-one.css') + r('film.css') + r('gate.css') + r('look.css')).replace(/url\(fonts\//g, 'url(__BASE__year-one/fonts/');
let js = r('film.js').replace(/`img\/\$\{([^}]+)\}\.webp`/g, 'MEDIA("img/"+$1+".webp")').replace(/"img\/\$\{([^}]+)\}\.webp"/g, '"${MEDIA("img/"+$1+".webp")}"').replace('`vid/${id}.mp3`', 'MEDIA("vid/"+id+".mp3")').replace("`vid/${p.v.split('/').pop()}.mp4`", 'MEDIA("vid/"+p.v.split("/").pop()+".mp4")');
js = swap(js); if (/\$\{[^}]*\}\.(webp|mp3|mp4)/.test(js)) throw Error('An unswapped media path is left in film.js');
const code = `const MEDIA=k=>({${Object.keys(M).map(k => `${JSON.stringify(k)}:${JSON.stringify(url(k))}`).join()}})[k];\n${r('film-data.js')}\n${js}`;
const fonts = css.match(/@font-face\{[^}]*\}/g).join('');
const sheet = css.replace(/@font-face\{[^}]*\}/g, '').replace(/:root\{/g, ':host{').replace(/html,body\{[^}]*\}/, '').replace(/(^|[\s}])body\{/g, '$1:host{');
if (/(^|[\s,}])(html|body)[\s,{.#]/.test(sheet)) throw Error('A page-level rule is left in the styles');
const html = swap(r('index.html')).replace(/^[\s\S]*<body>/, '').replace(/<script[\s\S]*$/, '');
if (html.length < 5000) throw Error('The page body was not found');
fs.writeFileSync(path.join(D, '../year-one-page.js'), r('loader.js').replace('__HTML__', () => JSON.stringify(html)).replace('__FONTS__', () => JSON.stringify(fonts)).replace('__CSS__', () => JSON.stringify(sheet)).replace('__FILM__', () => code));
console.log('built', fs.statSync(path.join(D, '../year-one-page.js')).size);
