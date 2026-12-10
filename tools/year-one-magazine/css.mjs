// House CSS for GatorBait: Year One. Units are inches (print). OFL fonts only (see install.sh).
export const FONT_DIR = 'node_modules';
const ff = (family, weight, style, file, extra = '') =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url("__ROOT__/node_modules/${file}") format("woff2");${extra}}`;
export const fontCss = [
  ff('Playfair Display', 400, 'normal', '@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff2'),
  ff('Playfair Display', 400, 'italic', '@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff2'),
  ff('Playfair Display', 700, 'normal', '@fontsource/playfair-display/files/playfair-display-latin-700-normal.woff2'),
  ff('Playfair Display', 700, 'italic', '@fontsource/playfair-display/files/playfair-display-latin-700-italic.woff2'),
  ff('Playfair Display', 900, 'normal', '@fontsource/playfair-display/files/playfair-display-latin-900-normal.woff2'),
  ff('Playfair Display', 900, 'italic', '@fontsource/playfair-display/files/playfair-display-latin-900-italic.woff2'),
  ff('Source Serif 4', 400, 'normal', '@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff2'),
  ff('Source Serif 4', 400, 'italic', '@fontsource/source-serif-4/files/source-serif-4-latin-400-italic.woff2'),
  ff('Source Serif 4', 600, 'normal', '@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff2'),
  ff('Source Serif 4', 700, 'normal', '@fontsource/source-serif-4/files/source-serif-4-latin-700-normal.woff2'),
  ff('Bebas Neue', 400, 'normal', '@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2'),
  ff('Oswald', 400, 'normal', '@fontsource/oswald/files/oswald-latin-400-normal.woff2'),
  ff('Oswald', 500, 'normal', '@fontsource/oswald/files/oswald-latin-500-normal.woff2'),
  ff('Oswald', 600, 'normal', '@fontsource/oswald/files/oswald-latin-600-normal.woff2'),
  ff('Oswald', 700, 'normal', '@fontsource/oswald/files/oswald-latin-700-normal.woff2'),
  ff('Alfa Slab One', 400, 'normal', '@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2'),
].join('\n');

export const css = `
:root{--blue:#0021A5;--navy:#00124f;--ink:#0a0b10;--orange:#FA4616;--paper:#f6f1e4;--paper2:#ece5d2;--rule:#cfc6ad;--grey:#5b5f6e;--w:#0021A5;--l:#16171d}
*{box-sizing:border-box;margin:0;padding:0}
@page{size:8.5in 11in;margin:0}
html,body{background:#888;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Source Serif 4",Georgia,serif;color:var(--ink);font-size:8.9pt;line-height:11.4pt}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;page-break-after:always;break-after:page;background:var(--paper);margin:0 auto}
.page.recto{--bl:0in;--br:.25in}.page.verso{--bl:.25in;--br:0in}
.trim{position:absolute;top:.125in;width:8.25in;height:10.75in}
.recto .trim{left:0}.verso .trim{left:.25in}
.bg{position:absolute;left:calc(var(--bl)*-1);right:calc(var(--br)*-1);top:-.125in;bottom:-.125in;overflow:hidden}
.bg>img,.abs>img{width:100%;height:100%;object-fit:cover;display:block}
.abs{position:absolute;overflow:hidden}
.fill{position:absolute;inset:0}
img{display:block}
img.cov{width:100%;height:100%;object-fit:cover}
.disp,.pq,.cond,.lab,.byline,.tag{font-variant-numeric:lining-nums}
body{font-variant-numeric:lining-nums}
/* type system */
.disp{font-family:"Playfair Display",serif;font-weight:900;letter-spacing:-.012em;line-height:.96}
.cond{font-family:"Bebas Neue",Impact,sans-serif;letter-spacing:.01em;font-weight:400;line-height:.88}
.lab{font-family:"Oswald",sans-serif;text-transform:uppercase;letter-spacing:.14em;font-weight:600;font-size:6.6pt;line-height:1.15}
.slab{font-family:"Alfa Slab One",serif;line-height:1}
.it{font-style:italic}
.orange{color:var(--orange)}.blue{color:var(--blue)}.paper{color:var(--paper)}.white{color:#fff}
/* brand mark */
.mark{display:inline-flex;align-items:baseline;gap:.05in;font-family:"Bebas Neue";letter-spacing:.06em;line-height:.9;text-transform:uppercase}
.mark b{font-weight:400;color:var(--orange)}
.mark i{font-style:normal;display:inline-block;width:.13in;height:.04in;background:var(--orange);transform:skewX(-30deg);margin:0 .03in;align-self:center}
/* running head + folio */
.rh{position:absolute;left:.42in;right:.42in;top:.3in;display:flex;justify-content:space-between;align-items:center;height:.2in;z-index:20}
.rh .lab{font-size:6pt}
.rh.dark{color:#fff}
.fol{position:absolute;bottom:.28in;z-index:20;font-family:"Bebas Neue";font-size:15pt;line-height:1;letter-spacing:.04em;display:flex;align-items:center;gap:.08in}
.recto .fol{right:.42in}.verso .fol{left:.42in;flex-direction:row-reverse}
.fol s{display:block;width:.3in;height:.028in;background:var(--orange);text-decoration:none}
.fol.dark{color:#fff}
/* body copy */
.cols{column-count:3;column-gap:.2in;column-fill:balance;text-align:justify;hyphens:auto;-webkit-hyphens:auto}
.cols.c2{column-count:2;column-gap:.24in}
.cols.c1{column-count:1}
.txt p{margin:0 0 .09in;text-indent:0;orphans:2;widows:2;hanging-punctuation:first}
.txt p+p{text-indent:.14in;margin-top:-.09in;margin-bottom:.09in;padding-top:.0in}
.txt p.sub{font-family:"Oswald";text-transform:uppercase;letter-spacing:.1em;font-size:7.2pt;font-weight:600;color:var(--blue);text-indent:0;margin:.1in 0 .05in;break-after:avoid;text-align:left}
.txt p.q{font-style:italic;text-indent:0}
.dc::first-letter{font-family:"Playfair Display";font-weight:900;float:left;font-size:41pt;line-height:.78;padding:.03in .06in 0 0;color:var(--orange)}
.byline{font-family:"Oswald";font-weight:500;text-transform:uppercase;letter-spacing:.12em;font-size:6.8pt}
.cap{font-family:"Source Serif 4";font-style:italic;font-size:6.8pt;line-height:8.4pt;color:var(--grey)}
.cap b{font-family:"Oswald";font-style:normal;text-transform:uppercase;letter-spacing:.1em;font-size:5.6pt;font-weight:500;color:var(--ink)}
.credit{font-family:"Oswald";font-weight:400;text-transform:uppercase;letter-spacing:.12em;font-size:5.2pt;line-height:1.2}
.vcredit{position:absolute;writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;opacity:.92;z-index:15}
.tag{display:inline-block;background:var(--orange);color:#fff;padding:.03in .09in .02in;font-family:"Oswald";font-weight:600;font-size:6.6pt;letter-spacing:.16em;text-transform:uppercase}
.tag.b{background:var(--blue)}.tag.k{background:var(--ink)}
.pq{font-family:"Playfair Display";font-weight:700;font-style:italic;line-height:1.08;letter-spacing:-.005em}
.pq:before{content:"\\201C";color:var(--orange);font-style:normal;font-weight:900}
.statbox{background:var(--navy);color:#fff;padding:.14in .18in}
.statbox[data-grow]{flex:1}
.statbox h4{font-family:"Bebas Neue";font-weight:400;font-size:15pt;letter-spacing:.05em;color:var(--orange);margin-bottom:.05in;line-height:1}
.statbox li{list-style:none;font-size:7.6pt;line-height:9.4pt;border-top:1px solid rgba(255,255,255,.22);padding:.03in 0;font-family:"Source Serif 4"}
.statbox li b{font-family:"Oswald";font-weight:500;letter-spacing:.06em;text-transform:uppercase;font-size:6.2pt;color:#ffd7c9;margin-right:.05em}
.scales{background-image:url("__REPO__/assets/brand/gatorbait-background-gator-scales-1920x1080.jpg");background-size:cover;background-position:center}
.glass{background:rgba(0,10,50,.55);backdrop-filter:none;border:1px solid rgba(255,255,255,.25)}
.qr{background:#fff;padding:.08in;display:block}
.ph{border:.02in dashed var(--orange);background:repeating-linear-gradient(45deg,rgba(250,70,22,.09) 0 .12in,rgba(250,70,22,.02) .12in .24in);display:flex;align-items:center;justify-content:center;text-align:center;color:var(--orange);font-family:"Oswald";text-transform:uppercase;letter-spacing:.14em;font-weight:600;font-size:7pt}
`;
