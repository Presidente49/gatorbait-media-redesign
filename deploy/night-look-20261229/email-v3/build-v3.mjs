// Reset rules, ghost tables and the td plus a button follow Cerberus (github.com/emailmonday/Cerberus),
// MIT License, Copyright (c) 2017 Ted Goas. Full text: CERBERUS-LICENSE.txt in this folder.
import fs from 'node:fs';
const DIR='/tmp/claude-0/s/887497477134/scratchpad/email-redesign/';
const SCALES='https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@396e7fd289c34c121ff6e1ddabac01c58252a450/assets/brand/gatorbait-background-gator-scales-1920x1080.jpg';
const FS='https://cdn.jsdelivr.net/npm/@fontsource/';
const S="font-family:Barlow,Arial,sans-serif;", C="font-family:'Barlow Condensed',Barlow,Arial,sans-serif;";
const HOME='https://www.gatorbaitmedia.com/';
const face=(f,p,w)=>`@font-face{font-family:'${f}';font-style:normal;font-weight:${w};font-display:swap;src:url(${FS}${p}@5.3.0/files/${p}-latin-${w}-normal.woff2) format('woff2')}`;
const head=(title,dark)=>`<!doctype html>
<html lang="en" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${title}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><style>td,a,p,h1,h2,span{font-family:Arial,sans-serif!important}</style><![endif]-->
<style>
@media screen{${face('Barlow','barlow',500)}${face('Barlow','barlow',700)}${face('Barlow','barlow',800)}${face('Barlow Condensed','barlow-condensed',800)}}
:root{color-scheme:light dark;supported-color-schemes:light dark}
html,body{margin:0 auto!important;padding:0!important;width:100%!important}
*{-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%}
#MessageViewBody,#MessageWebViewDiv{width:100%!important}
table,td{mso-table-lspace:0pt!important;mso-table-rspace:0pt!important}
table{border-spacing:0!important;border-collapse:collapse!important}
a[x-apple-data-detectors],.aBn{border-bottom:0!important;color:inherit!important;text-decoration:none!important;font:inherit!important}
.a6S{display:none!important;opacity:0.01!important}
.im{color:inherit!important}
img{-ms-interpolation-mode:bicubic}
h1,h2{text-wrap:balance}
p{text-wrap:pretty}
@media (min-width:601px){.px{padding-left:44px!important;padding-right:44px!important}.h1{font-size:46px!important}.h1c{font-size:60px!important}.btn{width:auto!important}.pb{padding-bottom:104px!important}}
${dark||''}
</style>
</head>
`;
const DARK=(()=>{const r=[['.bg','background-color:#08143a!important'],['.ink','color:#ffffff!important'],['.txt','color:#dbe3f5!important'],['.mut','color:#aebbd8!important'],['.rule','border-color:#2a3c70!important']];
return `@media (prefers-color-scheme:dark){${r.map(x=>x.join('{')+'}').join('')}}\n${r.map(x=>'[data-ogsc] '+x.join('{')+'}').join('')}`})();
const wrap=(bg,cls,inner)=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" class="${cls}" style="width:100%;background-color:${bg}"><tr><td align="center" style="padding:0">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
${inner}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
`;
const wm=(size,gator,cls)=>`<a href="${HOME}" style="${S}font-size:${size}px;line-height:1.1;font-weight:800;letter-spacing:-0.01em;color:${gator};text-decoration:none"><span class="${cls}" style="color:${gator}">GATOR</span><span style="color:#fa4616">BAIT</span></a>`;
// Orange button, navy letters (5.3 to 1). Border does the padding so Outlook keeps the shape.
const btn=(href,label)=>`<table role="presentation" class="btn" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%"><tr><td align="center" bgcolor="#fa4616" style="background-color:#fa4616;border-radius:8px;mso-padding-alt:18px 36px"><a href="${href}" style="display:block;padding:18px 36px;${S}font-size:20px;line-height:1.2;font-weight:800;color:#08143a;text-decoration:none"><span style="color:#08143a">${label}</span></a></td></tr></table>`;
const pic=(href,src,alt,ab,ac)=>`<tr><td style="padding:0;background-color:${ab}" bgcolor="${ab}">${href?`<a href="${href}" style="display:block;text-decoration:none">`:''}<img src="${src}" width="600" alt="${alt}" style="display:block;width:100%;max-width:600px;height:auto;border:0;${S}font-size:16px;line-height:1.4;font-weight:700;color:${ac}">${href?'</a>':''}</td></tr>`;
const foot=`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#061e4d" style="width:100%;background-color:#061e4d"><tr><td align="center" background="${SCALES}" bgcolor="#061e4d" style="padding:28px 24px 30px;background-color:#061e4d;background-image:url(${SCALES});background-size:cover;background-position:center">
${wm(24,'#ffffff','')}
<p style="margin:8px 0 0;${S}font-size:15px;line-height:1.45;font-weight:500;color:#dbe3f5">Independent Florida Gators coverage since 1979.<br>Ocala, Florida</p>
</td></tr></table>
`;
const T='${title}',D='${description}',U='${url}';
// ==== v3 ====
const M='https://static.wixstatic.com/media/',P=HOME+'post/';
const A3={clear:M+'d3cfa5_1067f3428d2c45af90799d34ff901a38~mv2.png',mast:M+'d3cfa5_a05e3e23bc2d4edb9e3d5a4db9570ac9~mv2.png',panel:M+'d3cfa5_da5d1ac23d3c41dba4fab5dfaacdd70f~mv2.jpg',top:M+'d3cfa5_3d895c0fe78746c1b3a35051f2756b53~mv2.jpg',shade:M+'d3cfa5_cbb6dd7e664f4ef296a205986ba21103~mv2.png'};
// TILE PICTURES: the only lines to change when the final pictures are approved. 1200 x 675, about 100 KB each.
const TILES={show:'https://tile-picture-to-come.invalid/tile-show.png',portal:'https://tile-picture-to-come.invalid/tile-portal.png',magazine:'https://tile-picture-to-come.invalid/tile-magazine.png'};
const TALL='${coverImageUrl}/v1/fill/w_1080,h_1440,al_t,q_82/cover.jpg',WIDE='${coverImageUrl}/v1/fill/w_1480,h_833,al_t,q_82/cover.jpg',WHOLE='${coverImageUrl}/v1/fit/w_1480,h_1480,q_85/cover.jpg';
const N=740,bgi=(u,c,x)=>`background="${u}" bgcolor="${c}" style="background-color:${c};background-image:url(${u});background-repeat:no-repeat;${x}"`;
const css=`@media (min-width:601px){.px{padding-left:36px!important;padding-right:36px!important}.h1n{font-size:42px!important}.desc{font-size:19px!important}
.phone{display:none!important}.desk{display:table-row!important}.desk img{width:100%!important;height:auto!important}
.hero,.shade,.pn{background-image:none!important;background-color:transparent!important}.shade{padding-top:24px!important}
.t{width:33.33%!important;max-width:none!important}.t1{padding-right:3px!important}.t2{padding-left:2px!important;padding-right:2px!important}.t3{padding-left:3px!important}}
u + .body .gs{background:#000;mix-blend-mode:screen}u + .body .gd{background:#000;mix-blend-mode:difference}`;
const headV=()=>head('${title}','').replace(/@media \(min-width:601px\)\{[^\n]*\n/,()=>css+'\n');
const white=x=>`<div class="gs"><div class="gd">${x}</div></div>`;
const tb=(inner,x='')=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%${x}">${inner}</table>`;
const top3=`<tr><td class="px" ${bgi(A3.top,'#061e4d','background-size:cover;background-position:center;padding:11px 18px')}><a href="${HOME}" style="text-decoration:none"><img src="${A3.mast}" width="132" height="28" alt="GatorBait" style="display:block;width:132px;height:28px;border:0;${S}font-size:23px;line-height:28px;font-weight:800;color:#ffffff"></a></td></tr>`;
const tag=`<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 9px"><tr><td bgcolor="#fa4616" style="background-color:#fa4616;padding:4px 9px;border-radius:3px;${S}font-size:14px;line-height:17px;font-weight:700;color:#08143a">New story</td></tr></table>`;
const h1=`<h1 class="h1n" style="margin:0;${S}font-size:29px;line-height:1.1;font-weight:700;letter-spacing:-0.015em;text-wrap:balance;color:#ffffff"><a href="${U}" style="color:#ffffff;text-decoration:none">${T}</a></h1>`;
const bt=`<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#fa4616" style="background-color:#fa4616;border-radius:6px;mso-padding-alt:14px 28px"><a href="${U}" style="display:block;padding:14px 28px;${S}font-size:17px;line-height:20px;font-weight:700;color:#08143a;text-decoration:none"><span style="color:#08143a">Read the full story</span></a></td></tr></table>`;
const below=`<tr><td class="px" style="padding:0 18px">${white(`<p class="desc" style="margin:0;${S}font-size:17px;line-height:1.4;font-weight:500;color:#ffffff">${D}</p>`)}</td></tr>
<tr><td class="px" style="padding:16px 18px 22px">${bt}</td></tr>`;
const photo=(u,alt,h)=>`<a href="${U}" style="display:block;text-decoration:none"><img src="${u}" width="${N}" alt="${alt}" style="display:block;width:100%;max-width:${N}px;height:auto;border:0;${S}font-size:15px;line-height:2.4;color:#ffffff"></a>`;
const INFO={show:['the-buddy-martin-show','The Buddy Martin Show'],portal:['transfer-portal','Transfer portal'],magazine:['magazine','GatorBait Magazine']};
// Stacked full width on a phone, three across from 601 px and in Outlook.
const tiles=order=>`<tr><td bgcolor="#061e4d" style="padding:0;background-color:#061e4d;font-size:0;line-height:0">
<!--[if mso]><table role="presentation" width="${N}" cellpadding="0" cellspacing="0" border="0"><tr><![endif]-->
${order.map((k,i)=>`<!--[if mso]><td width="${[247,246,247][i]}" valign="top"><![endif]--><div class="t t${i+1}" style="display:inline-block;box-sizing:border-box;width:100%;max-width:${N}px;vertical-align:top;padding:0 0 4px"><a href="${HOME}${INFO[k][0]}" style="display:block;text-decoration:none"><img src="${TILES[k]}" width="246" alt="${INFO[k][1]}" style="display:block;width:100%;height:auto;border:0;background-color:#0021a5;${S}font-size:20px;line-height:64px;font-weight:700;color:#ffffff;text-align:center"></a></div><!--[if mso]></td><![endif]-->`).join('')}
<!--[if mso]></tr></table><![endif]-->
</td></tr>`;
const end=`<!-- MEMBER OFFER: delete this row after Dec. 31 --><tr><td class="px" bgcolor="#0021a5" style="background-color:#0021a5;padding:14px 18px"><p style="margin:0;${S}font-size:16px;line-height:1.4;font-weight:700;color:#ffffff"><a href="${HOME}pricing-plans/subscribe" style="color:#ffffff;text-decoration:underline">All Access</a> is $49 a year with code MEMBER49 through Dec. 31.</p></td></tr><!-- END MEMBER OFFER -->
<tr><td class="px" style="padding:14px 18px 20px"><p style="margin:0;${S}font-size:14px;line-height:1.4;font-weight:500;color:#dbe3f5">Photo credit is with the full story.</p></td></tr>`;
const shell=rows=>`<body class="body" bgcolor="#061e4d" style="margin:0;padding:0;background-color:#061e4d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#061e4d" style="width:100%;background-color:#061e4d"><tr><td align="center" ${bgi(A3.panel,'#061e4d','background-size:cover;background-position:center top;padding:0')}>
<!--[if mso]><table role="presentation" width="${N}" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
${tb(rows,`;max-width:${N}px`)}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
const panel=rows=>`<tr><td class="pn" ${bgi(A3.panel,'#061e4d','background-size:cover;background-position:right top;padding:0')}>${tb(rows)}</td></tr>`;
const STORY=headV()+shell(top3+`
<!--[if !mso]><!--><tr class="desk" style="display:none;mso-hide:all"><td style="padding:0">${photo(WIDE,'')}</td></tr><!--<![endif]-->
<tr><td class="hero" ${bgi(TALL,'#0b2a66','background-size:cover;background-position:center top;padding:0')}>
<!--[if mso]><img src="${WIDE}" width="${N}" alt="Photo with this story"><![endif]-->
<!--[if !mso]><!--><div class="phone"><a href="${U}" style="display:block;text-decoration:none"><img src="${A3.clear}" width="600" alt="&nbsp;Photo with this story" style="display:block;width:100%;max-width:600px;height:auto;border:0;${S}font-size:15px;line-height:2.4;color:#ffffff"><img src="${A3.clear}" width="306" alt="" style="display:block;width:51%;max-width:306px;height:auto;border:0"></a></div><!--<![endif]-->
${tb(`<tr><td class="px shade" background="${A3.shade}" style="background-image:url(${A3.shade});background-size:100% 100%;background-repeat:no-repeat;padding:56px 18px 12px">${tag}${white(h1)}</td></tr>`)}</td></tr>
`+panel(below)+tiles(['show','portal','magazine'])+end);
const SHOW=headV()+shell(top3+`
<tr><td bgcolor="#0b2a66" style="padding:0;background-color:#0b2a66">${photo(WHOLE,'&nbsp;Cover picture for this story')}</td></tr>
`+panel(`<tr><td class="px" style="padding:22px 18px 12px">${tag}${white(h1)}</td></tr>`+below)+tiles(['portal','magazine','show'])+end);
const story={title:"The portal stays open longer. Gainesville's class deadline doesn't move",description:"The NCAA moved football's transfer portal deadline to Feb. 8. UF's spring add/drop ends Jan. 15, which squeezes the Gators' search for help.",url:HOME+'post/florida-gators-transfer-portal-window-feb-8',coverImageUrl:'https://static.wixstatic.com/media/16b519_137d59b9ec03483f801ab9d51d8c8378~mv2.jpg','contact.name.first':'Sam'};
const f1='font-family:Helvetica,Ubuntu,Arial,sans-serif!important;font-size:12px!important;line-height:20px!important;';
const wix=`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%!important;background-color:#ffffff!important"><tr><td align="center" style="padding:18px 0!important"><div style="${f1}color:#757575!important;text-align:center!important">This email was sent from <u style="color:#222222!important">this site</u>.</div><div style="${f1}color:#757575!important;text-align:center!important">If you no longer wish to receive this email, change your email preferences <u style="color:#222222!important">here</u>.</div></td></tr></table>`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const fill=(h,v)=>h.replace(/\$\{([\w.]+)\}/g,(m,k)=>{if(!(k in v))throw Error(k);return esc(v[k])}).replace('</body>',wix+'</body>');

const S3={wbb:{title:"Me'Arah O'Neal returns in Kentucky blue",description:"Me'Arah O'Neal returns to Gainesville with unbeaten No. 5 Kentucky. Florida women's basketball opens SEC play Thursday at 3 p.m. ET.",url:P+'florida-womens-basketball-kentucky-mearah-oneal-return',coverImageUrl:M+'d3cfa5_40dfeae6843a483ea5ff8bb829df5a92~mv2.jpg'},portal:story,
baugh:{title:'To be, or not to be',description:'Franz Beard on the question hanging over ReliaQuest Bowl week: Will Jadan Baugh and Myles Graham play Nebraska or turn to the NFL Draft?',url:P+'to-be-or-not-to-be',coverImageUrl:M+'ae876a_1a3bb5af331944afb9066c9c346063d6~mv2.jpg'},
craddock:{title:'Florida quarterbacks coach Joe Craddock named Wake Forest offensive coordinator',description:'Craddock spent the 2026 season on Jon Sumrall’s Florida staff and will run the offense under Wake Forest coach Matt Entz.',url:P+'joe-craddock-named-wake-forest-offensive-coordinator',coverImageUrl:M+'ae876a_53b6a6ef103b4a0f9bea12b725214c29~mv2.jpeg'}};
const showPost={title:'The Buddy Martin Show with Steve Spurrier, Shane Matthews, John Brantley III, Steve Russell and Franz Beard',description:'The Buddy Martin Show is live with Steve Spurrier, Shane Matthews, John Brantley III, Steve Russell and Franz Beard as we say so long to Coach John Brantley III. Watch on YouTube.',url:P+'buddy-martin-show-so-long-john-brantley',coverImageUrl:M+'d3cfa5_27e0216cab5b4df0ad042430bce32e96~mv2.jpg'};
const loc=h=>h.replaceAll('https://tile-picture-to-come.invalid/','art/v3/');
fs.writeFileSync(DIR+'new-post-v3.template.html',STORY);fs.writeFileSync(DIR+'new-post-v3-show.template.html',SHOW);
for(const k in S3)fs.writeFileSync(DIR+`new-post-v3-${k}.preview.html`,loc(fill(STORY,S3[k])));
fs.writeFileSync(DIR+'new-post-v3-show.preview.html',loc(fill(SHOW,showPost)));
console.log(Buffer.byteLength(STORY),Buffer.byteLength(SHOW));
