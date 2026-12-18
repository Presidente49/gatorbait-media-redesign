/* GatorBait Magazine 2026: the weekly web issue on /magazine. Issue 2026-12-17-gators-basketball, build c49ae00e.
 * BUILT, MINIFIED FILE: edit sports-live/src/magazine.{css,js} or sports-live/magazine-issue.json, then run:
 * NODE_PATH=<dir with esbuild> node sports-live/build-magazine.mjs
 */
(function () {
  'use strict';
  var CSS = "html:has(#gbm-magazine-page.mz26) #SITE_PAGES,html.gbm-magazine-live #SITE_PAGES,html.gbm-magazine-live #pageBackground_nh0hy{display:none!important}\nhtml.gbm-magazine-live #SITE_CONTAINER,html.gbm-magazine-live #masterPage,html.gbm-magazine-live #PAGES_CONTAINER,html.gbm-magazine-live #SITE_PAGES_TRANSITION_GROUP{height:auto!important;min-height:0!important;padding-bottom:0!important;margin-bottom:0!important}\n#gbm-magazine-page.mz26{\n--mz-paper:#f3efe5;--mz-cream:#fffaf0;--mz-ink:#10264b;--mz-ink-2:#42506a;--mz-mute:#526075;--mz-rule:#b5b7b8;--mz-rule-soft:#d9d4c7;\n--mz-blue:#123dc9;--mz-orange:#f15a24;--mz-orange-ink:#a83511;--mz-orange-soft:#ff864d;--mz-shadow:#c9c3b5;\n--mz-cond:\"Barlow Condensed\",\"Barlow\",sans-serif;--mz-sans:\"Barlow\",sans-serif;--mz-mast:\"Bebas Neue\",\"Barlow Condensed\",\"Barlow\",sans-serif;--mz-pad:16px;\ndisplay:block;position:relative;z-index:3;width:100%;min-width:0;overflow-x:clip;\nbackground:var(--mz-paper);color:var(--mz-ink);font:16px/1.5 var(--mz-sans);\npadding:0 0 40px;text-size-adjust:100%;-webkit-text-size-adjust:100%\n}\n~*,~*::before,~*::after{box-sizing:border-box}\n~h1,~h2,~h3,~h4,~p,~ul,~ol,~figure,~table{margin:0;padding:0}\n~ul,~ol{list-style:none}\n~a{color:inherit;text-decoration:none}\n~a:focus-visible{outline:3px solid var(--mz-orange);outline-offset:4px}\n~img{display:block;max-width:100%;height:auto}\n~h1,~h2,~h3,~h4{font-family:var(--mz-cond);font-weight:800;color:var(--mz-ink);overflow-wrap:anywhere;text-wrap:balance}\n~.mz-wrap{width:100%;max-width:1184px;margin:0 auto;padding-inline:var(--mz-pad)}\n~.mz-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n~.mz-kick{display:block;font:700 11px/1.4 var(--mz-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--mz-orange-ink)}\n~.mz-by{font:600 13px/1.4 var(--mz-sans);color:var(--mz-mute)}\n~.mz-cr{display:block;font:500 11px/1.4 var(--mz-sans);color:var(--mz-mute);padding-top:6px}\n~.mz-cover-fig>a,~.mz-feat-fig>a{display:block}\n~.mz-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;background:var(--mz-orange);color:var(--mz-ink);font:800 14px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;box-shadow:3px 3px 0 var(--mz-ink)}\n~.mz-more{display:inline-flex;align-items:center;min-height:44px;font:800 14px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;color:var(--mz-blue);border-bottom:3px solid var(--mz-orange)}\n~.mz-frame{display:block;position:relative;width:100%;background:var(--mz-ink);overflow:hidden}\n~.mz-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}\n~.mz-src{display:inline-block;margin-left:6px;font:600 11px/1.3 var(--mz-sans);letter-spacing:.04em;text-transform:uppercase;color:var(--mz-mute);white-space:nowrap}\n~.mz-num{font-variant-numeric:tabular-nums}\n~.mz-head{border-bottom:3px solid var(--mz-ink);padding:18px 0 12px}\n~.mz-head-top{display:flex;justify-content:space-between;align-items:center;gap:12px;font:700 10px/1.3 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mz-mute);padding-bottom:10px;border-bottom:1px solid var(--mz-rule-soft)}\n~.mz-head-top span:last-child{text-align:right}\n~.mz-mast{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 20px;padding-top:14px}\n~.mz-mast img{width:min(300px,62%);height:auto;aspect-ratio:900/241;object-fit:contain;object-position:left bottom}\n~.mz-mast b{flex:0 1 auto;min-width:0;font:800 clamp(28px,8vw,56px)/.9 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase;color:var(--mz-blue)}\n~.mz-issue{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:12px;padding-top:10px;border-top:2px solid var(--mz-ink);font:700 12px/1.4 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase}\n~.mz-issue span+span::before{content:\"\";display:inline-block;width:6px;height:6px;margin:0 10px 1px 0;background:var(--mz-orange);transform:rotate(45deg)}\n~.mz-issue .mz-week{color:var(--mz-blue)}\n~.mz-cover{display:grid;gap:0;margin-top:22px;border:6px solid var(--mz-ink);background:var(--mz-ink);box-shadow:8px 8px 0 var(--mz-shadow)}\n~.mz-cover-fig{display:block;min-width:0}\n~.mz-cover-fig .mz-frame{background:var(--mz-blue)}\n~.mz-cover-fig .mz-cr{color:#d3dbe9;padding:8px 12px 10px;background:var(--mz-ink)}\n~.mz-cover-type{position:relative;padding:16px 14px 20px;background:var(--mz-blue);color:var(--mz-cream);overflow:hidden}\n~.mz-cover-type::after{content:\"\";position:absolute;right:-12px;top:0;width:76px;height:100%;background:repeating-linear-gradient(135deg,transparent 0 8px,#ffffff14 8px 10px);pointer-events:none}\n~.mz-cover-type>*{position:relative;z-index:1}\n~.mz-cover-type .mz-kick{color:#ffb08f;margin-bottom:8px}\n~.mz-cover h1{font:800 clamp(32px,9.2vw,72px)/.92 var(--mz-cond);letter-spacing:-.02em;color:var(--mz-cream);text-transform:uppercase}\n~.mz-cover h1 a{display:block;min-height:44px}\n~.mz-cover .mz-dek{font:500 15px/1.4 var(--mz-sans);color:#e9eefc;margin-top:12px;max-width:60ch}\n~.mz-cover .mz-by{color:#c9d3ff;margin-top:10px}\n~.mz-cover .mz-btn{margin-top:16px}\n~.mz-toc{margin-top:26px;border-top:3px solid var(--mz-ink)}\n~.mz-toc .mz-kick{padding:10px 0 2px}\n~.mz-toc ol{display:grid}\n~.mz-toc li{border-bottom:1px solid var(--mz-rule)}\n~.mz-toc a{display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;align-items:start;min-height:56px;padding:12px 0}\n~.mz-toc b{font:800 28px/1 var(--mz-cond);color:var(--mz-blue);letter-spacing:-.04em}\n~.mz-toc small{display:block;font:700 10px/1.3 var(--mz-sans);letter-spacing:.1em;text-transform:uppercase;color:var(--mz-orange-ink);margin-bottom:3px}\n~.mz-toc span{display:block;font:700 17px/1.2 var(--mz-cond);color:var(--mz-ink)}\n~.mz-sec{margin-top:40px}\n~.mz-sec-h{display:flex;flex-direction:column;gap:6px;border-top:3px solid var(--mz-ink);padding-top:14px;margin-bottom:18px}\n~.mz-sec-h h2{font:800 clamp(30px,8vw,44px)/1 var(--mz-cond);letter-spacing:-.02em;text-transform:uppercase}\n~.mz-sec-h p{font:500 14px/1.4 var(--mz-sans);color:var(--mz-mute);max-width:52ch}\n~.mz-sub{display:flex;align-items:baseline;gap:10px;border-bottom:2px solid var(--mz-ink);padding-bottom:6px;margin-bottom:12px}\n~.mz-sub h3{font:800 22px/1 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase}\n~.mz-sub small{font:600 12px/1.3 var(--mz-sans);color:var(--mz-mute)}\n~.mz-cols{display:grid;gap:18px}\n~.mz-col{display:grid;gap:10px;align-content:start;padding:0 0 18px;border-bottom:1px solid var(--mz-rule)}\n~.mz-col .mz-frame{box-shadow:5px 5px 0 var(--mz-shadow)}\n~.mz-col .mz-who{font:700 11px/1.4 var(--mz-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--mz-orange-ink)}\n~.mz-col h3{font:700 24px/1.1 var(--mz-cond);letter-spacing:-.01em}\n~.mz-col p{font:400 15px/1.5 var(--mz-sans);color:var(--mz-ink-2)}\n~.mz-col .mz-more{margin-top:2px}\n~.mz-feat{display:grid;gap:0;border:4px solid var(--mz-ink);background:var(--mz-cream);box-shadow:6px 6px 0 var(--mz-shadow)}\n~.mz-feat-type{padding:16px 14px 20px}\n~.mz-feat h3{font:800 clamp(26px,7vw,40px)/1 var(--mz-cond);letter-spacing:-.02em;margin-top:8px}\n~.mz-feat h3 a{display:block;min-height:44px}\n~.mz-feat .mz-dek{font:500 15px/1.45 var(--mz-sans);color:var(--mz-ink-2);margin-top:10px}\n~.mz-feat .mz-by{margin-top:8px}\n~.mz-feat .mz-btn{margin-top:14px}\n~.mz-feat .mz-cr{padding:6px 12px 8px;background:var(--mz-ink);color:#d3dbe9}\n~.mz-pre{background:var(--mz-ink);color:var(--mz-cream);padding:18px 14px 22px;border-top:6px solid var(--mz-orange)}\n~.mz-pre .mz-kick{color:#ffb08f}\n~.mz-pre-match{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;margin-top:10px;padding:12px 0;border-top:1px solid #ffffff2e;border-bottom:1px solid #ffffff2e}\n~.mz-pre-team{min-width:0}\n~.mz-pre-team:last-child{text-align:right}\n~.mz-pre-team b{display:block;font:800 clamp(22px,6.4vw,40px)/1 var(--mz-cond);letter-spacing:-.01em;text-transform:uppercase;color:var(--mz-cream);overflow-wrap:anywhere}\n~.mz-pre-team small{display:block;font:600 12px/1.3 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;color:#c9d3ff;margin-top:4px}\n~.mz-pre-at{font:800 14px/1 var(--mz-cond);letter-spacing:.1em;color:var(--mz-orange-soft);padding:6px 8px;border:1px solid var(--mz-orange-soft)}\n~.mz-pre-when{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:12px;font:700 13px/1.4 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase}\n~.mz-pre-when span+span::before{content:\"\";display:inline-block;width:5px;height:5px;margin:0 9px 2px 0;background:var(--mz-orange);transform:rotate(45deg)}\n~.mz-pre-series{font:500 15px/1.45 var(--mz-sans);color:#dfe6f7;margin-top:12px}\n~.mz-pre-keys{display:grid;gap:8px;margin-top:10px;counter-reset:mzk}\n~.mz-pre-keys li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:start;font:500 15px/1.45 var(--mz-sans);color:#e9eefc;counter-increment:mzk}\n~.mz-pre-keys li::before{content:counter(mzk,decimal-leading-zero);font:800 24px/1 var(--mz-cond);color:var(--mz-orange-soft);letter-spacing:-.04em}\n~.mz-pre h4{font:800 13px/1.3 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;color:#ffb08f;margin-top:16px}\n~.mz-pre-link{display:grid;gap:4px;margin-top:18px;padding:14px;background:#ffffff12;border-left:4px solid var(--mz-orange)}\n~.mz-pre-link small{font:700 10px/1.3 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:#ffb08f}\n~.mz-pre-link b{font:700 20px/1.15 var(--mz-cond);color:var(--mz-cream)}\n~.mz-pre-link p{font:400 14px/1.45 var(--mz-sans);color:#d3dbe9}\n~.mz-pre-link .mz-by{color:#c9d3ff}\n~.mz-dept{display:grid;gap:28px}\n~.mz-dep{min-width:0}\n~.mz-sched{width:100%;border-collapse:collapse;table-layout:fixed;font:600 14px/1.3 var(--mz-sans)}\n~.mz-sched th,~.mz-sched td{padding:9px 6px 9px 0;text-align:left;border-bottom:1px solid var(--mz-rule);vertical-align:top;overflow-wrap:anywhere}\n~.mz-sched th{font:700 10px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--mz-mute);border-bottom:2px solid var(--mz-ink)}\n~.mz-sched .mz-d{width:62px;color:var(--mz-mute);font-weight:600}\n~.mz-sched .mz-r{width:38%;text-align:right;padding-right:0;font-family:var(--mz-cond);font-weight:800;font-size:16px;letter-spacing:.02em}\n~.mz-sched .mz-r small{display:block;font:600 11px/1.3 var(--mz-sans);letter-spacing:.04em;color:var(--mz-mute)}\n~.mz-sched td.mz-o{font-family:var(--mz-cond);font-weight:700;font-size:16px}\n~.mz-sched td.mz-o small{font:500 12px/1.3 var(--mz-sans);color:var(--mz-mute);margin-left:4px}\n~.mz-sched .mz-w{color:var(--mz-blue)}\n~.mz-sched .mz-l{color:var(--mz-orange-ink)}\n~.mz-sched tr.mz-next td{background:var(--mz-cream);box-shadow:inset 4px 0 0 var(--mz-orange)}\n~.mz-sched tr.mz-next td:first-child{padding-left:10px}\n~.mz-inj{display:grid;gap:16px}\n~.mz-inj h4{font:800 15px/1.2 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;color:var(--mz-blue);padding-bottom:6px;border-bottom:1px solid var(--mz-ink)}\n~.mz-inj li{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;padding:8px 0;border-bottom:1px solid var(--mz-rule);font:500 14px/1.4 var(--mz-sans)}\n~.mz-inj li b{font:700 14px/1.4 var(--mz-sans)}\n~.mz-inj li b i{font:700 11px/1 var(--mz-cond);font-style:normal;letter-spacing:.08em;color:var(--mz-mute);margin-right:5px}\n~.mz-inj .mz-st{font:800 11px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;padding:4px 6px;color:var(--mz-cream);background:var(--mz-ink)}\n~.mz-inj .mz-st[data-s=out]{background:var(--mz-orange-ink)}\n~.mz-inj .mz-st[data-s=questionable],~.mz-inj .mz-st[data-s=doubtful]{background:var(--mz-blue)}\n~.mz-inj .mz-src{margin-left:auto}\n~.mz-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n~.mz-stat{display:grid;gap:2px;align-content:start;padding:12px 12px 10px;background:var(--mz-cream);border:2px solid var(--mz-ink);box-shadow:4px 4px 0 var(--mz-shadow);min-width:0}\n~.mz-stat b{font:800 clamp(30px,9vw,44px)/1 var(--mz-cond);letter-spacing:-.03em;color:var(--mz-blue);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\n~.mz-stat span{font:700 13px/1.3 var(--mz-sans);color:var(--mz-ink)}\n~.mz-stat small{font:600 10px/1.3 var(--mz-sans);letter-spacing:.08em;text-transform:uppercase;color:var(--mz-mute)}\n~.mz-notes li{padding:8px 0 8px 18px;border-bottom:1px solid var(--mz-rule);font:500 14px/1.45 var(--mz-sans);position:relative}\n~.mz-notes li::before{content:\"\";position:absolute;left:0;top:14px;width:8px;height:8px;background:var(--mz-orange);transform:rotate(45deg)}\n~.mz-shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n~.mz-shot{display:grid;gap:6px;align-content:start;min-width:0}\n~.mz-shot .mz-frame{box-shadow:4px 4px 0 var(--mz-shadow)}\n~.mz-shot span{display:block;min-height:20px;font:700 13px/1.3 var(--mz-cond);letter-spacing:.02em;color:var(--mz-ink)}\n~.mz-shots-cr{margin-top:12px}\n~.mz-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 20px;margin-top:40px;border-top:3px solid var(--mz-ink);padding-top:12px}\n~.mz-foot .mz-more{font-size:15px}\n~.mz-foot small{font:600 12px/1.4 var(--mz-sans);color:var(--mz-mute)}\n@media(hover:hover) and (pointer:fine){\n~.mz-col:hover h3,~.mz-toc a:hover span,~.mz-shot:hover span,~.mz-pre-link:hover b{text-decoration:underline;text-decoration-color:var(--mz-orange);text-decoration-thickness:2px;text-underline-offset:4px}\n~.mz-more:hover{color:var(--mz-orange-ink)}\n}\n@media(max-width:359px){\n~.mz-cover h1{font-size:32px}\n~.mz-head-top{font-size:9px;letter-spacing:.08em}\n~.mz-mast{gap:12px}\n~.mz-mast img{width:52%}\n~.mz-mast b{font-size:22px;letter-spacing:.03em}\n~.mz-shots{grid-template-columns:1fr}\n~.mz-sched .mz-d{width:54px}\n}\n@media(min-width:600px){\n~.mz-cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}\n~.mz-feat{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}\n~.mz-feat-type{padding:22px 22px 26px}\n~.mz-toc ol{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px}\n~.mz-shots{grid-template-columns:repeat(3,minmax(0,1fr))}\n~.mz-inj{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}\n~.mz-pre{padding:24px 22px 28px}\n}\n@media(min-width:821px){\n#gbm-magazine-page.mz26{--mz-pad:24px;padding-bottom:56px}\n~.mz-head{padding-top:26px}\n~.mz-mast img{width:min(360px,40%)}\n~.mz-cover{grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);border-width:8px;box-shadow:10px 10px 0 var(--mz-shadow);margin-top:28px}\n~.mz-cover-type{padding:26px 26px 30px;display:flex;flex-direction:column;justify-content:flex-end}\n~.mz-cover h1{font-size:clamp(44px,4.6vw,66px)}\n~.mz-toc ol{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:32px}\n~.mz-sec{margin-top:54px}\n~.mz-sec-h{flex-direction:row;justify-content:space-between;align-items:flex-end;gap:20px}\n~.mz-sec-h p{text-align:right;max-width:340px}\n~.mz-dept{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);column-gap:40px;row-gap:32px}\n~.mz-dep-sched{grid-row:span 2}\n~.mz-shots{grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px}\n}\n@media(min-width:1100px){\n~.mz-cols{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}\n~.mz-col h3{font-size:22px}\n}\n@media(prefers-reduced-motion:reduce){~*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}\n~.mz-staff{display:flex;flex-wrap:wrap;gap:8px 24px;padding:16px 0;border-bottom:1px solid var(--mz-rule);font:13px/1.5 var(--mz-sans)}\n~.mz-staff p{margin:0}\n~.mz-tools{display:flex;align-items:center;flex-wrap:wrap;gap:16px;padding:22px 0;font-size:14px}\n~button{font:700 15px var(--mz-sans);padding:13px 18px;border:2px solid var(--mz-blue);background:white;color:var(--mz-blue);cursor:pointer;min-height:44px}\n~.mz-full-story{max-width:760px;margin:70px auto 0;padding-top:34px;border-top:4px solid var(--mz-orange);scroll-margin-top:100px;overflow-wrap:anywhere}\n~.mz-full-story h2{font:800 clamp(29px,4.2vw,48px)/1.08 var(--mz-sans);margin:12px 0;color:var(--mz-blue)}\n~.mz-full-story .mz-story-meta{font-size:14px;margin:14px 0 0}\n~.mz-site{display:inline-block;margin:6px 0 24px;font-size:14px;min-height:30px}\n~.mz-reading{font:19px/1.75 Georgia,serif;color:#17253b}\n~.mz-reading p{margin:0 0 1.1em}\n~.mz-reading h3{font:700 26px/1.25 var(--mz-sans);margin:30px 0 14px}\n~.mz-reading a,~.mz-utilities a{text-decoration:underline;text-underline-offset:3px}\n~.mz-body-photo{margin:22px 0}\n~.mz-body-photo img{display:block;max-width:100%;width:100%;height:auto;max-height:560px;object-fit:contain}\n~figcaption{font:13px/1.5 var(--mz-sans);padding-top:8px;color:var(--mz-mute)}\n~.mz-story-nav{display:flex;flex-wrap:wrap;gap:10px 24px;padding:20px 0;border-top:1px solid var(--mz-rule);font-size:14px}\n~.mz-story-nav a{display:inline-flex;align-items:center;min-height:44px}\n~.mz-utilities{max-width:760px;margin:60px auto;padding:28px;background:var(--mz-cream);border-top:4px solid var(--mz-blue)}\n~.mz-utilities p{margin:14px 0}\n~#mz-contents{scroll-margin-top:100px}\n@media(max-width:600px){~.mz-reading{font-size:18px;line-height:1.65}~.mz-full-story{margin-top:42px}~.mz-staff{display:grid;grid-template-columns:1fr}~.mz-utilities{padding:18px}}\n@media print{\n@page{size:A4;margin:17mm 16mm}\nbody>*:not(#gbm-magazine-page){display:none!important}\nhtml,body{background:white!important;color:black!important}\n#gbm-magazine-page.mz26{padding:0;background:white;overflow:visible;font-size:11pt}\n~.mz-wrap{max-width:none;padding:0}\n~.mz-tools,~.mz-story-nav,~.mz-foot{display:none}\n~.mz-full-story{break-before:page;max-width:none;margin:0;padding-top:12pt;border-top:2pt solid #0021a5}\n~.mz-reading{font-size:11pt;line-height:1.5}\n~.mz-reading p{orphans:3;widows:3}\n~.mz-body-photo{break-inside:avoid}\n~.mz-body-photo img{max-height:80mm;width:auto;max-width:100%;margin:auto}\n~h2,~h3{break-after:avoid}\n~.mz-full-story h2{font-size:23pt}\n~.mz-cover{break-inside:avoid}\n~.mz-toc{break-before:page;break-after:page}\n}\n~.mz-writer-promo{max-width:760px;margin:32px auto;padding:24px;border-block:2px solid #163d8c;background:#f2f5fa;color:#14264a}\n~.mz-writer-promo h3{font-size:26px;line-height:1.2;margin:8px 0}\n~.mz-writer-promo>div{display:flex;flex-wrap:wrap;gap:12px 24px}\n~.mz-writer-promo a{display:inline-flex;align-items:center;min-height:44px;text-decoration:underline}\n@media print{~.mz-writer-promo{break-inside:avoid;padding:8pt;margin:12pt auto;background:none}~.mz-writer-promo h3{font-size:13pt}}\n@media screen {\n#gbm-magazine-page.mz26{--mz-paper:#07122e;--mz-cream:#f7f9ff;--mz-ink:#f7f9ff;--mz-ink-2:#c5cee1;--mz-mute:#b5c2db;--mz-rule:#354563;--mz-rule-soft:#293956;--mz-blue:#dce7ff;--mz-orange:#fa4616;--mz-orange-ink:#ff9877;--mz-shadow:transparent;background:#07122e;color:#f7f9ff}\n~.mz-head{border-bottom:1px solid #354563;padding:16px 0 14px}\n~.mz-head-top{border:0;font-size:12px}\n~.mz-mast{padding-top:4px}\n~.mz-mast b{font-size:38px;color:#fff;letter-spacing:.04em}\n~.mz-issue{border:0;color:#c5cee1}\n~.mz-issue .mz-week{color:#c5cee1}\n~.mz-cover{border:1px solid #354563;background:#0d1d3b;box-shadow:none}\n~.mz-cover-type{background:#0d1d3b;padding:28px 24px;color:#fff}\n~.mz-cover-type::after{display:none}\n~.mz-cover-fig .mz-frame{background:#07122e}\n~.mz-cover-fig .mz-cr{background:#0d1d3b;color:#c5cee1}\n~.mz-cover h1{font-size:clamp(32px,4.2vw,52px);line-height:1.02;color:#fff}\n~.mz-btn,~button{background:#132848;color:#fff;border:1px solid #7489ad;border-bottom:3px solid #fa4616;box-shadow:none}\n~.mz-toc{border-top:1px solid #354563}\n~.mz-toc a:hover{background:#132848;color:#fff}\n~.mz-full-story h2,~.mz-reading h3{color:#fff}\n~.mz-reading{color:#f0f3fa}\n~.mz-reading a,~.mz-site{color:#b8d5ff}\n~.mz-utilities,~.mz-writer-promo{background:#0d1d3b;color:#f7f9ff;border-color:#354563;border-top:3px solid #fa4616}\n~.mz-writer-promo p,~.mz-writer-promo a{font-size:16px}\n}\n@media screen {\n~.mz-cover{display:block;position:relative;isolation:isolate;overflow:hidden;border:0;border-radius:0}\n~.mz-cover-fig .mz-frame{aspect-ratio:16/10!important;min-height:620px}\n~.mz-cover-fig .mz-frame img{object-fit:cover;object-position:center 40%}\n~.mz-cover-fig .mz-cr{position:absolute;right:16px;top:14px;z-index:3;padding:5px 8px;background:rgba(7,18,46,.85);font-size:12px}\n~.mz-cover-type{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(20px,4vw,46px);background:linear-gradient(180deg,rgba(3,9,22,0) 15%,rgba(3,9,22,.24) 35%,rgba(3,9,22,.94) 80%,#030916 100%);pointer-events:none}\n~.mz-cover-type a{pointer-events:auto}\n~.mz-cover h1{max-width:850px;font-size:clamp(34px,4.6vw,62px);line-height:1.01;text-wrap:balance;text-shadow:0 2px 12px rgba(0,0,0,.6)}\n~.mz-cover .mz-dek{font-size:16px;max-width:650px}\n~.mz-cover .mz-btn{align-self:flex-start;background:#102342}\n@media(max-width:600px){~.mz-cover-fig .mz-frame{aspect-ratio:3/4!important;min-height:620px}~.mz-cover-fig .mz-frame img{object-position:42% top}~.mz-cover-type{padding:22px 18px}~.mz-cover h1{font-size:36px}~.mz-cover .mz-dek{font-size:15px}}\n}\n@media screen {\n~.mz-cover{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto}\n~.mz-cover-fig,~.mz-cover-type{grid-area:1/1}\n~.mz-cover-type{position:relative;inset:auto;min-width:0}\n~.mz-cover-fig .mz-frame{height:100%}\n~.mz-cover-fig>a{height:100%}\n~.mz-passport{display:flex;flex-wrap:wrap;gap:8px 24px;padding:16px 0;border-bottom:1px solid #354563;font-size:15px}\n~.mz-passport a{min-height:44px;display:flex;align-items:center;overflow-wrap:anywhere;color:#b8d5ff;text-decoration:underline;max-width:100%}\n~.mz-reached{display:block;color:#b8d5ff}\n}\n@media print{~.mz-passport,~.mz-reached{display:none!important}}\n~.mz-five{max-width:900px;margin:48px auto}\n~.mz-five h2{font-size:clamp(30px,5vw,48px);margin-bottom:24px}\n~.mz-five figure{margin:24px 0;break-inside:avoid}\n~.mz-five figcaption{padding:12px 0;font-size:16px;line-height:1.5}\n~.mz-five figcaption span{display:block;font-size:13px;color:var(--mz-mute)}\n~.mz-five a{display:inline-flex;align-items:center;min-height:44px;text-decoration:underline}\n@media print{~.mz-five{break-before:page}~.mz-five figcaption{font-size:10pt}}\n@media print{\n~.mz-cover{display:block;box-shadow:none;border:0}\n~.mz-cover-fig .mz-frame{height:55mm;aspect-ratio:auto!important}\n~.mz-cover-fig .mz-frame img{object-fit:contain;max-height:55mm}\n~.mz-cover-type{padding:8pt 0;background:none}\n~.mz-cover h1{font-size:26pt;line-height:1.1}\n~.mz-cover .mz-dek{font-size:10pt}\n~.mz-staff{font-size:9pt;margin-block:8pt;padding-block:8pt}\n}\n#gbm-magazine-page.pg{\n--pg-night:#060b1c;--pg-navy:#0a1740;--pg-deep:#0d2160;--pg-blue:#0021a5;--pg-blue-2:#2b57ff;--pg-orange:#fa4616;--pg-orange-2:#ff8a57;--pg-gold:#f2b632;--pg-green:#2fbf71;\n--pg-cream:#fffaf0;--pg-ink:#10264b;--pg-text:#e8edff;--pg-mute:#9eacd0;--pg-line:#233468;--pg-card:#0f1c4a;--pg-r:14px;\nbackground:var(--pg-night);color:var(--pg-text);padding:0 0 56px;\nbackground-image:radial-gradient(900px 420px at 50% -80px,#1b3aa855,transparent 70%),repeating-linear-gradient(0deg,transparent 0 78px,#ffffff06 78px 80px)\n}\n^h1,^h2,^h3,^h4{color:inherit;font-family:var(--mz-cond);font-weight:800;text-wrap:balance}\n^.pg-wrap{width:100%;max-width:1200px;margin:0 auto;padding:0 var(--mz-pad)}\n^.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n^.pg-kick{display:block;font:700 12px/1.4 var(--mz-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.pg-src{font:600 11px/1.5 var(--mz-sans);letter-spacing:.04em;color:var(--pg-mute);margin-top:12px}\n^.pg-cr{font:500 11px/1.4 var(--mz-sans);color:var(--pg-mute);padding-top:6px}\n^.pg-cr-c{text-align:center;margin-top:10px}\n^.pg-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;margin-top:16px;background:var(--pg-orange);color:#fff;font:800 15px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;border-radius:3px;box-shadow:0 6px 0 #a82d0b;text-align:center}\n^.pg-btn:active{transform:translateY(3px);box-shadow:0 3px 0 #a82d0b}\n^.pg-more{display:inline-flex;align-items:center;min-height:44px;font:800 14px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;color:var(--pg-orange-2);border-bottom:3px solid var(--pg-orange)}\n^a:focus-visible{outline:3px solid var(--pg-gold);outline-offset:3px}\n^.mz-frame{background:var(--pg-navy)}\n^.pg-ticker{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px;margin:0 calc(var(--mz-pad) * -1);padding:9px var(--mz-pad);background:var(--pg-orange);color:#fff;font:800 12px/1.3 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase}\n^.pg-live{display:inline-flex;align-items:center;gap:8px}\n^.pg-live i{width:9px;height:9px;border-radius:50%;background:#fff;animation:pgpulse 1.6s ease-in-out infinite}\n@keyframes pgpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}\n@media (prefers-reduced-motion:reduce){^.pg-live i{animation:none}}\n^.pg-ticker-c{font-variant-numeric:tabular-nums}\n^.pg-mast{padding:20px 0 6px}\n^.pg-mast-top{display:flex;justify-content:space-between;gap:10px;font:700 10px/1.3 var(--mz-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-wm{display:block;width:100%;height:auto;margin-top:10px;overflow:visible}\n^.pg-wm text{font-family:var(--mz-cond);font-weight:800;text-transform:uppercase}\n^.pg-wm-a,^.pg-wm-b{font-size:204px}\n^.pg-wm-a{fill:#fff}\n^.pg-wm-b{fill:var(--pg-orange)}\n^.pg-wm-m{font-size:96px;fill:var(--pg-text)}\n^.pg-plate{max-width:640px;margin-top:12px}\n^.pg-wm{display:block;font:800 clamp(40px,13.5vw,124px)/.88 \"Barlow Condensed\",Barlow,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff}\n^.pg-wm em{font-style:normal;color:var(--pg-orange)}\n^.pg-logo{display:block;width:min(520px,86%);height:auto;margin:0 auto}\n^.pg-plate-mz{display:flex;align-items:center;gap:12px;margin-top:10px;font:700 clamp(18px,5.2vw,30px)/1 \"Barlow Condensed\",Barlow,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#c9d3e6}\n^.pg-plate-mz::before,^.pg-plate-mz::after{content:\"\";flex:1;height:3px;background:var(--pg-orange)}\n^.pg-plate-mz::after{margin-left:-.2em}\n^.pg-home{color:inherit;text-decoration:none}\n^.pg-home::before{content:\"\\2190\\00a0\";color:var(--pg-orange-2)}\nhtml:has(#gbm-magazine-page.pg) #gbm-site-header,html:has(#gbm-magazine-page.pg) #SITE_HEADER,html:has(#gbm-magazine-page.pg) #gbm-mobile-shell-host,html:has(#gbm-magazine-page.pg) #gbm-mobile-shell,html:has(#gbm-magazine-page.pg) #gbm-mobile-drawer-root{display:none!important}\n^.pg-issue{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:14px;padding-top:12px;border-top:2px solid var(--pg-orange);font:700 13px/1.3 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-issue b{color:#fff;background:var(--pg-blue);padding:4px 10px}\n^.pg-cover{position:relative;margin-top:22px;border-radius:var(--pg-r);overflow:hidden;background:var(--pg-navy);border:1px solid var(--pg-line);box-shadow:0 24px 60px #0008}\n^.pg-cover-fig{display:block}\n^.pg-cover-type{position:relative;padding:18px 18px 22px;background:linear-gradient(180deg,var(--pg-deep),var(--pg-navy))}\n^.pg-cover-type::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,var(--pg-orange),var(--pg-gold))}\n^.pg-cover h1{font:800 clamp(36px,10.4vw,86px)/.9 var(--mz-cond);letter-spacing:-.015em;text-transform:uppercase;color:#fff;margin-top:8px}\n^.pg-cover h1 a{display:block}\n^.pg-dek{font:500 16px/1.45 var(--mz-sans);color:#dce4ff;margin-top:14px;max-width:62ch}\n^.pg-by{font:700 13px/1.4 var(--mz-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--pg-orange-2);margin-top:10px}\n^.pg-cover>.pg-cr{padding:0 18px 12px;background:var(--pg-navy)}\n^.pg-sh{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 14px;padding-bottom:10px;border-bottom:2px solid var(--pg-line)}\n^.pg-sh h2{font:800 clamp(28px,7vw,48px)/1 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff}\n^.pg-sh h2::before{content:\"\";display:inline-block;width:.4em;height:.4em;margin-right:.35em;background:var(--pg-orange);transform:rotate(45deg) translateY(-.08em)}\n^.pg-sh p{font:600 14px/1.4 var(--mz-sans);color:var(--pg-mute)}\n^section,^.pg-lead{margin-top:44px;scroll-margin-top:70px}\n^.pg-grid{display:grid;gap:0;margin-top:0}\n^.pg-grid>section:first-child{margin-top:34px}\n^.pg-game{padding:18px 16px 20px;border-radius:var(--pg-r);background:linear-gradient(160deg,var(--pg-deep),var(--pg-navy) 60%);border:1px solid var(--pg-line)}\n^.pg-game-top{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 14px}\n^.pg-game-top h2{font:800 13px/1.3 var(--mz-sans);letter-spacing:.2em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.pg-count{font:800 clamp(20px,5.6vw,30px)/1 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase;color:var(--pg-gold);font-variant-numeric:tabular-nums}\n^.pg-teams{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin-top:16px}\n^.pg-team{min-width:0;text-align:center;padding:14px 6px 12px;border-radius:10px;background:#ffffff0d;border:1px solid #ffffff1c}\n^.pg-team small{display:block;font:700 11px/1.2 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-team b{display:block;font:800 clamp(24px,7.6vw,46px)/.95 var(--mz-cond);text-transform:uppercase;overflow-wrap:anywhere;color:#fff;margin-top:4px}\n^.pg-rec{display:block;font:800 clamp(34px,10vw,64px)/1 var(--mz-cond);margin-top:6px}\n^.pg-fla .pg-rec{color:var(--pg-orange)}\n^.pg-miz .pg-rec{color:var(--pg-gold)}\n^.pg-team em{display:block;font:700 12px/1.3 var(--mz-sans);font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:var(--pg-mute);margin-top:4px}\n^.pg-at{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--pg-orange);color:#fff;font:800 14px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase}\n^.pg-when{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:16px;font:600 14px/1.4 var(--mz-sans);color:var(--pg-mute)}\n^.pg-when b{flex:1 0 100%;font:800 clamp(20px,5.6vw,28px)/1.1 var(--mz-cond);letter-spacing:.04em;text-transform:uppercase;color:#fff}\n^.pg-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}\n^.pg-chips li{flex:1 1 130px;padding:9px 12px;border-radius:8px;background:#06102f;border:1px solid var(--pg-line)}\n^.pg-chips small{display:block;font:700 10px/1.2 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-chips b{display:block;font:800 20px/1.2 var(--mz-cond);letter-spacing:.03em;color:#fff;margin-top:2px}\n^.pg-prob{margin-top:16px}\n^.pg-prob p{font:700 11px/1.3 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-bar{height:14px;margin-top:7px;border-radius:7px;background:var(--pg-gold);overflow:hidden}\n^.pg-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--pg-orange),var(--pg-orange-2));border-radius:7px 0 0 7px}\n^.pg-prob-n{display:flex;justify-content:space-between;margin-top:6px;font:800 15px/1.2 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase}\n^.pg-prob-n b:first-child{color:var(--pg-orange-2)}\n^.pg-prob-n b:last-child{color:var(--pg-gold)}\n^.pg-lede{font:500 16px/1.5 var(--mz-sans);color:var(--pg-text);max-width:62ch}\n^.pg-yrs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-top:14px}\n^.pg-yrs li{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px 7px;border-radius:8px;border:1px solid var(--pg-line);background:var(--pg-card);text-align:center;min-width:0}\n^.pg-yrs b{font:800 17px/1 var(--mz-cond);letter-spacing:.04em}\n^.pg-yrs span{font:800 14px/1.1 var(--mz-cond);font-variant-numeric:tabular-nums}\n^.pg-yrs small{font:700 9px/1.2 var(--mz-sans);letter-spacing:.1em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-yrs .pg-w{background:linear-gradient(180deg,#0b2f78,#0a2260);border-color:var(--pg-blue-2)}\n^.pg-yrs .pg-w b,^.pg-yrs .pg-w span{color:#fff}\n^.pg-yrs .pg-l{background:#241408;border-color:#6c4710}\n^.pg-yrs .pg-l b,^.pg-yrs .pg-l span{color:var(--pg-gold)}\n^.pg-tally{display:flex;gap:10px;margin-top:12px;font:800 22px/1 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase}\n^.pg-tally .pg-w{color:var(--pg-orange-2)}\n^.pg-tally .pg-l{color:var(--pg-gold)}\n^.pg-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;font:800 14px/1.3 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase}\n^.pg-lf{color:var(--pg-orange-2)}^.pg-lm{color:var(--pg-gold)}\n^.pg-legend small{flex:1 0 100%;font:500 12px/1.4 var(--mz-sans);letter-spacing:0;text-transform:none;color:var(--pg-mute)}\n^.pg-rows{display:grid;gap:14px;margin-top:14px}\n^.pg-row-l{display:block;text-align:center;font:800 14px/1.2 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-mute);margin-bottom:5px}\n^.pg-rbars{display:grid;grid-template-columns:minmax(46px,auto) 1fr 1fr minmax(46px,auto);align-items:center;gap:0 6px}\n^.pg-v{font:800 20px/1 var(--mz-cond);font-variant-numeric:tabular-nums;color:var(--pg-mute)}\n^.pg-v:last-child{text-align:right}\n^.pg-v.pg-win{color:#fff}\n^.pg-half{height:18px;background:#ffffff0f;display:flex}\n^.pg-hf{justify-content:flex-end;border-radius:9px 0 0 9px}\n^.pg-hm{justify-content:flex-start;border-radius:0 9px 9px 0}\n^.pg-half i{display:block;height:100%;background:#7a3a24}\n^.pg-hf i{border-radius:9px 0 0 9px;background:#8a3a1d}\n^.pg-hm i{border-radius:0 9px 9px 0;background:#6f5a1b}\n^.pg-hf i.pg-win{background:linear-gradient(270deg,var(--pg-orange),var(--pg-orange-2))}\n^.pg-hm i.pg-win{background:linear-gradient(90deg,var(--pg-gold),#ffd36e)}\n^.pg-keys ol{display:grid;gap:12px}\n^.pg-keys li{position:relative;padding:16px 16px 14px 16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line);overflow:hidden}\n^.pg-n{position:absolute;right:10px;top:-14px;font:800 108px/1 var(--mz-cond);color:transparent;-webkit-text-stroke:1.5px #2b57ff66;pointer-events:none}\n^.pg-keys h3{position:relative;font:800 clamp(22px,5.8vw,30px)/1.05 var(--mz-cond);text-transform:uppercase;letter-spacing:.01em;color:#fff;padding-right:60px}\n^.pg-keys p{position:relative;margin-top:8px;font:500 15px/1.5 var(--mz-sans);color:#dbe3ff}\n^.pg-watching{margin-top:30px}\n^.pg-watching ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}\n^.pg-watching li{position:relative;padding:22px 18px 16px 52px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line);border-left:4px solid var(--pg-orange);min-width:0}\n^.pg-watching li::before{content:\"\\201C\";position:absolute;left:14px;top:4px;font:800 72px/1 var(--mz-cond);color:var(--pg-orange);opacity:.9}\n^.pg-watching p{margin:0;font:600 clamp(17px,4.4vw,21px)/1.4 var(--mz-sans);color:#fff}\n^.pg-watching b{display:block;margin-top:10px;font:700 13px/1.3 var(--mz-sans);text-transform:uppercase;letter-spacing:.1em;color:var(--pg-orange-2)}\n@media (min-width:821px){^.pg-watching ul{grid-template-columns:repeat(auto-fit,minmax(340px,1fr))}}\n^.pg-watch dl{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}\n^.pg-watch dl>div{padding:12px 14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line);min-width:0}\n^.pg-watch dt{font:800 12px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2);margin-bottom:6px}\n^.pg-watch dd{margin:0;font:700 17px/1.3 var(--mz-sans);color:#fff}\n^.pg-wl{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:12px}\n^.pg-ros-grid{display:grid;gap:12px}\n^.pg-team{border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line);overflow:hidden}\n^.pg-team summary{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;padding:14px 16px;cursor:pointer;list-style:none;min-height:44px}\n^.pg-team summary::-webkit-details-marker{display:none}\n^.pg-team summary b{font:800 26px/1 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase;color:#fff}\n^.pg-team summary b::after{content:\" +\";color:var(--pg-orange)}\n^.pg-team[open] summary b::after{content:\" \\2212\"}\n^.pg-team summary span{font:600 13px/1.3 var(--mz-sans);color:var(--pg-mute)}\n^.pg-team h3{font:800 14px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2);padding:12px 16px 6px}\n^.pg-team ul{padding:0 16px 10px}\n^.pg-team li{display:grid;grid-template-columns:34px 1fr auto auto;align-items:center;gap:2px 10px;padding:7px 0;border-bottom:1px solid var(--pg-line);font-variant-numeric:tabular-nums}\n^.pg-team li .pg-no{font:800 16px/1 var(--mz-cond);color:var(--pg-mute);text-align:right}\n^.pg-team li b{font:600 15px/1.25 var(--mz-sans);color:#fff;min-width:0}\n^.pg-team li i{font:800 12px/1 var(--mz-cond);font-style:normal;letter-spacing:.08em;color:var(--pg-mute)}\n^.pg-team li small{font:700 11px/1 var(--mz-cond);letter-spacing:.08em;color:var(--pg-mute);min-width:22px}\n^.pg-team li .pg-st{grid-column:2/5;justify-self:start}\n^.pg-team li.pg-hurt b{color:var(--pg-orange-2)}\n@media (min-width:900px){^.pg-ros-grid{grid-template-columns:1fr 1fr;align-items:start}}\n@media print{^.pg-team>*{display:block!important}^.pg-team ul{columns:2}}\n^.pg-inj-grid{display:grid;gap:16px}\n^.pg-inj h3{font:800 22px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;color:var(--pg-orange-2);margin-bottom:8px}\n^.pg-inj li{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:2px 10px;padding:10px 0;border-bottom:1px solid var(--pg-line)}\n^.pg-inj i{font:800 12px/1 var(--mz-cond);font-style:normal;letter-spacing:.08em;padding:4px 7px;border-radius:4px;background:#ffffff14;color:var(--pg-mute);min-width:40px;text-align:center}\n^.pg-inj b{font:700 16px/1.3 var(--mz-sans);color:#fff}\n^.pg-inj small{grid-column:2/4;font:500 12px/1.4 var(--mz-sans);color:var(--pg-mute)}\n^.pg-st{font:800 11px/1 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;padding:5px 8px;border-radius:4px}\n^.pg-st[data-s=\"out\"]{background:#7a1c10;color:#ffd9d1}\n^.pg-st[data-s=\"questionable\"]{background:#6b5410;color:#ffeaa8}\n^.pg-lead{position:relative;padding:22px 16px 28px;border-radius:var(--pg-r);background:var(--pg-cream);color:var(--pg-ink);box-shadow:0 0 0 6px var(--pg-orange),0 30px 60px #0009}\n^.pg-lead .pg-kick{color:#a83511}\n^.pg-lead h2{font:800 clamp(32px,8.4vw,60px)/.95 var(--mz-cond);text-transform:uppercase;letter-spacing:-.01em;color:var(--pg-ink);margin-top:8px}\n^.pg-lead .pg-by{color:#42506a;text-transform:none;letter-spacing:.02em}\n^.pg-fig{margin:18px 0 6px}\n^.pg-fig figcaption{font:500 13px/1.45 var(--mz-sans);color:#42506a;padding-top:8px}\n^.pg-fig figcaption span{display:block;font-size:11px;color:#526075}\n^.pg-prose{max-width:68ch;margin-top:14px}\n^.pg-prose p{font:500 18px/1.65 var(--mz-sans);margin:0 0 1.05em;color:#162a50}\n^.pg-prose>p:first-child::first-letter{float:left;font:800 4.6em/.8 var(--mz-cond);padding:.06em .1em 0 0;color:var(--pg-orange)}\n^.pg-prose a{color:#0a2fc0;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}\n^.pg-prose blockquote{margin:1.4em 0;padding:4px 0 4px 18px;border-left:6px solid var(--pg-orange)}\n^.pg-prose blockquote p{font:700 clamp(21px,5.4vw,28px)/1.25 var(--mz-cond);letter-spacing:.005em;color:var(--pg-ink);margin:0}\n^.pg-prose blockquote{font:600 clamp(20px,5vw,24px)/1.35 var(--mz-cond);letter-spacing:.01em;color:var(--pg-ink)}\n^.pg-prose .pg-sooth{padding:16px 16px 4px;margin-top:1.4em;border-radius:10px;background:var(--pg-ink);color:#e8edff;font-size:17px}\n^.pg-prose .pg-sooth strong{display:block;font:800 22px/1.2 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase;color:var(--pg-orange-2);margin-bottom:6px}\n^.pg-lead .pg-btn{margin-top:8px}\n^.pg-games{display:grid;gap:12px}\n^.pg-g{padding:14px 14px 12px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line)}\n^.pg-g.pg-hero{background:linear-gradient(160deg,#4b1a0d,#0f1c4a 70%);border-color:var(--pg-orange)}\n^.pg-gt{display:flex;justify-content:space-between;font:800 14px/1.2 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase}\n^.pg-gt span{color:var(--pg-mute)}\n^.pg-g ul{margin-top:8px}\n^.pg-g li{display:grid;grid-template-columns:26px 1fr auto;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #ffffff12}\n^.pg-rk{font:800 14px/1 var(--mz-cond);color:var(--pg-gold);text-align:center}\n^.pg-g li b{font:800 22px/1.1 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;overflow-wrap:anywhere;color:#d3dcfb}\n^.pg-rc{font:700 13px/1 var(--mz-sans);color:var(--pg-mute);font-variant-numeric:tabular-nums}\n^.pg-g li.pg-picked b{color:#fff}\n^.pg-g li.pg-picked{box-shadow:inset 4px 0 0 var(--pg-orange);padding-left:4px}\n^.pg-gl{display:flex;gap:14px;margin-top:8px;font:700 13px/1.2 var(--mz-sans);letter-spacing:.06em;color:var(--pg-mute);font-variant-numeric:tabular-nums}\n^.pg-pick{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin-top:10px;padding:9px 12px;border-radius:8px;background:var(--pg-orange)}\n^.pg-pick small{font:700 10px/1.2 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:#ffe4d8}\n^.pg-pick b{font:800 22px/1.1 var(--mz-cond);letter-spacing:.04em;text-transform:uppercase;color:#fff}\n^.pg-pick em{font:600 12px/1.2 var(--mz-sans);font-style:normal;color:#ffe4d8}\n^.pg-cgrid{display:grid;gap:14px}\n^.pg-card{display:flex;flex-direction:column;gap:8px;padding:12px 12px 14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line)}\n^.pg-card .mz-frame{border-radius:8px;aspect-ratio:16/10!important}\n^.pg-card h3{font:800 clamp(22px,5.8vw,28px)/1.05 var(--mz-cond);letter-spacing:.005em;color:#fff}\n^.pg-card p{font:500 15px/1.45 var(--mz-sans);color:#cdd7f7}\n^.pg-card .pg-cr{padding-top:0}\n^.pg-card .pg-more{align-self:flex-start;margin-top:2px}\n^.pg-mosaic{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n^.pg-shot{position:relative;display:block;border-radius:10px;overflow:hidden;background:var(--pg-navy)}\n^.pg-shot span{display:block;padding:7px 10px 9px;font:700 12px/1.3 var(--mz-sans);letter-spacing:.04em;color:#dbe3ff}\n^.pg-s0{grid-column:1/-1}\n^.pg-foot{margin-top:48px;padding:22px 0 0;border-top:3px solid var(--pg-orange)}\n^.pg-foot h2{font:800 14px/1.2 var(--mz-sans);letter-spacing:.2em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-foot nav{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:10px}\n^.pg-foot nav a{display:inline-flex;align-items:center;min-height:44px;font:800 18px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;color:#fff;border-bottom:3px solid var(--pg-orange)}\n^.pg-foot>p:not(.pg-src){margin-top:12px;font:600 15px/1.45 var(--mz-sans);color:var(--pg-text)}\n^.pg-top{display:inline-flex;align-items:center;min-height:44px;margin-top:10px;font:800 14px/1 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n@media (min-width:700px){\n#gbm-magazine-page.pg{--mz-pad:24px}\n^.pg-cgrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.pg-games{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.pg-keys ol{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.pg-inj-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}\n^.pg-mosaic{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.pg-s0{grid-column:span 2}\n^.pg-yrs{grid-template-columns:repeat(12,minmax(0,1fr))}\n^.pg-lead{padding:34px 36px 38px}\n}\n@media (min-width:1000px){\n^.pg-mast{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"top top\" \"word issue\" \"word2 issue\";align-items:end;gap:0 40px}\n^.pg-mast-top{grid-area:top}\n^.pg-wm{grid-area:2 / 1 / 4 / 2;max-width:760px}\n^.pg-issue{grid-area:issue;flex-direction:column;align-items:flex-end;margin:0 0 8px;padding:0 0 0 26px;border-top:0;border-left:2px solid var(--pg-orange);font-size:16px;text-align:right}\n^.pg-issue b{font-size:26px;padding:6px 14px}\n^.pg-cover-type{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:6px 44px;align-items:start;padding:30px 36px 34px}\n^.pg-cover-type .pg-kick{grid-column:1/-1}\n^.pg-cover h1{grid-column:1;grid-row:2/6;font-size:clamp(52px,6.2vw,84px);margin-top:0}\n^.pg-dek{grid-column:2;margin-top:6px;font-size:18px}\n^.pg-cover .pg-by{grid-column:2}\n^.pg-cover .pg-btn{grid-column:2;justify-self:start}\n^.pg-cover>.pg-cr{padding:0 36px 14px}\n^.pg-lead{max-width:920px;margin-left:auto;margin-right:auto}\n^.pg-grid{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:0 28px;align-items:start}\n^.pg-cgrid{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.pg-games{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.pg-keys ol{grid-template-columns:repeat(4,minmax(0,1fr))}\n^.pg-rows{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 40px}\n^.pg-yrs{grid-template-columns:repeat(6,minmax(0,1fr))}\n^.pg-mosaic{grid-template-columns:repeat(4,minmax(0,1fr))}\n^.pg-s0{grid-column:span 2;grid-row:span 2}\n}\n@media print{#gbm-magazine-page.pg{background:#fff;color:#000}^.pg-ticker{display:none}}\n^.pg-print{justify-self:start;margin-top:14px;font:800 15px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:#fff;background:transparent;border:2px solid var(--pg-orange);border-radius:999px;padding:11px 20px;cursor:pointer}\n^.pg-print:hover,^.pg-print:focus-visible{background:var(--pg-orange)}\n@page{size:letter;margin:9mm}\n@media print{\nhtml,body{background:#060b1c!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n#SITE_HEADER,#SITE_FOOTER,[id*=\"consent\"],[class*=\"consent\"],[data-hook*=\"consent\"]{display:none!important}\n#gbm-magazine-page.pg{width:100%!important;max-width:none!important;margin:0!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n^*{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important}\n^.pg-print,^.pg-ticker,^.pg-btn{display:none!important}\n^section,^article,^.pg-card,^.pg-key,^figure,^.pg-sg{break-inside:avoid;page-break-inside:avoid}\n^h2{break-after:avoid}\n^a{text-decoration:none}\n}\n@media (max-width:699px){\n^.pg-ticker>span:nth-child(2){display:none}\n^.pg-mast{padding:8px 0 2px}\n^.pg-mast-top{display:none}\n^.pg-issue{margin-top:10px;padding-top:8px}\n^.pg-print{display:none}\n^.pg-cover{margin-top:10px}\n^.pg-cover-fig .mz-frame{max-height:min(46vw,190px)}\n^.pg-cover-fig .mz-frame img{object-fit:cover;object-position:center 30%}\n^.pg-cover-type{padding:12px 16px 18px}\n^.pg-cover h1{font-size:clamp(30px,9vw,86px);margin-top:4px}\n}\n^.pg-hide{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n^.pg-poster{background:#031134;max-width:640px;margin-left:auto;margin-right:auto}\n^.pg-poster .pg-cover-fig .mz-frame{max-height:none}\n^.pg-poster .pg-cover-fig .mz-frame img{object-fit:contain;object-position:center}\n^.pg-feature .pg-dek{font:500 19px/1.4 var(--mz-sans);color:#42506a;margin:10px 0 6px}\n^.pg-pdf{display:flex;flex-direction:column;gap:4px;margin-top:22px;padding:16px 18px;border-radius:12px;background:var(--pg-orange);color:#081b35;text-decoration:none;min-height:44px}\n^.pg-pdf b{font:800 22px/1.1 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase}\n^.pg-pdf span{font:600 14px/1.35 var(--mz-sans)}\n^.pg-numbers{margin-top:30px}\n^.pg-numbers ol{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}\n^.pg-numbers li{padding:18px 16px 16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid var(--pg-line);border-top:4px solid var(--pg-orange);min-width:0}\n^.pg-numbers b,^.pg-numbers span,^.pg-numbers small{display:block}\n^.pg-numbers b{font:800 clamp(40px,11vw,56px)/.95 var(--mz-cond);color:#fff}\n^.pg-numbers span{margin-top:6px;font:700 13px/1.3 var(--mz-sans);text-transform:uppercase;letter-spacing:.08em;color:var(--pg-orange-2)}\n^.pg-numbers small{margin-top:6px;font:500 13px/1.45 var(--mz-sans);color:var(--pg-mute)}\n@media (min-width:821px){^.pg-numbers ol{grid-template-columns:repeat(3,minmax(0,1fr))}}\n#gbm-magazine-page.pg{background:radial-gradient(ellipse 90% 40% at 50% 0%,#1a46c4 0%,#0b2a86 38%,var(--pg-night) 100%)}\n^.pg-ticker{clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%);background:linear-gradient(180deg,#ff7a3d,#f24e14 55%,#d33608);box-shadow:0 0 18px rgba(255,106,43,.6);text-shadow:0 1px 0 #9a2a06}\n^.pg-sh{border-bottom:0;position:relative;padding-bottom:14px}\n^.pg-sh::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,#ff7a3d,#fa4616 60%,rgba(250,70,22,0));box-shadow:0 0 14px rgba(255,106,43,.75)}\n^.pg-sh h2{background:linear-gradient(180deg,#fff 0%,#e3eaf2 32%,#9aa7b7 49%,#f6f9fc 54%,#b7c1cd 78%,#e9eef4 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 #1a2b55) drop-shadow(0 6px 10px rgba(0,0,0,.6))}\n^.pg-sh h2::before{background:#ff7a3d;box-shadow:0 0 10px #ff7a3d}\n^.pg-game,^.pg-g,^.pg-card,^.pg-keys li,^.pg-numbers li,^.pg-watching li{border-color:#2a4aa8;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08)}\n^.pg-btn{clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%);border-radius:0;box-shadow:none;background:linear-gradient(180deg,#ff7a3d,#f24e14 55%,#d33608);text-shadow:0 1px 0 #9a2a06;padding:0 30px}\n^.pg-issue b{background:linear-gradient(180deg,#2b57ff,#0021a5);box-shadow:0 0 14px rgba(43,87,255,.6)}\n^.pg-foot{border-top:0;position:relative}\n^.pg-foot::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,rgba(250,70,22,0),#ff7a3d 20%,#ff7a3d 80%,rgba(250,70,22,0));box-shadow:0 0 16px rgba(255,106,43,.7)}\n@media print{^.pg-sh h2{background:none;color:#000;filter:none;-webkit-text-fill-color:#000}}\n^.pg-jump{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px}\n^.pg-jump b{flex:1 0 100%;font:700 11px/1.3 var(--mz-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-jump a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid #2a4aa8;border-radius:999px;background:var(--pg-card);font:800 14px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;color:#fff}\n^.pg-jump a::after{content:\"\\2193\";margin-left:6px;color:var(--pg-orange-2)}\n^.pg-std-grid{display:grid;gap:16px}\n^.pg-std-team{min-width:0;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a4aa8;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08);overflow:hidden;scroll-margin-top:70px}\n^.pg-std-team h3{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 12px;padding:14px 12px 10px;border-bottom:3px solid var(--pg-orange);font:800 clamp(24px,6.6vw,32px)/1 var(--mz-cond);letter-spacing:.04em;text-transform:uppercase;color:#fff}\n^.pg-std-team h3 small{font:600 13px/1.3 var(--mz-sans);letter-spacing:.02em;text-transform:none;color:var(--pg-mute)}\n^.pg-std-t{width:100%;border-collapse:collapse;font:500 13px/1.3 var(--mz-sans);font-variant-numeric:tabular-nums;color:var(--pg-text)}\n^.pg-std-t th,^.pg-std-t td{padding:6px;text-align:left;font-weight:500;vertical-align:baseline;min-width:0;overflow-wrap:anywhere}\n^.pg-std-t thead th{font:700 10px/1.3 var(--mz-sans);letter-spacing:.1em;text-transform:uppercase;color:var(--pg-mute)}\n^.pg-std-t tbody tr{border-top:1px solid var(--pg-line)}\n^.pg-std-t tbody th{font-weight:700;color:#fff}\n^.pg-std-t small{font:600 11px/1.3 var(--mz-sans);color:var(--pg-mute)}\n^.pg-sc th:first-child,^.pg-sc td:first-child{padding-left:12px}\n^.pg-sc .pg-sc-d{width:1%;white-space:nowrap;font-weight:600;color:var(--pg-mute)}\n^.pg-sc .pg-sc-r{padding-right:12px;text-align:right}\n^.pg-sc td.pg-sc-r{font:800 16px/1.1 var(--mz-cond);letter-spacing:.02em;white-space:nowrap;color:#fff}\n^.pg-sc td.pg-sc-r small{display:block;margin-top:2px}\n^.pg-sc .pg-sc-w{color:var(--pg-green)}\n^.pg-sc .pg-sc-l{color:var(--pg-mute)}\n^.pg-sc .pg-sc-now{background:linear-gradient(90deg,#4b1a0d,#0f1c4a 80%)}\n^.pg-sc .pg-sc-now td:first-child{box-shadow:inset 4px 0 0 var(--pg-orange);color:#fff}\n^.pg-rt,^.pg-rt thead,^.pg-rt tbody{display:block}\n^.pg-rt tr{display:grid;grid-template-columns:26px minmax(0,1fr) 40px 28px 34px 32px;align-items:baseline;padding:4px}\n^.pg-rt th,^.pg-rt td{padding:0 3px}\n^.pg-rt .pg-rt-n{text-align:right}\n^.pg-rt td.pg-rt-n{font:800 15px/1.1 var(--mz-cond);color:var(--pg-orange-2)}\n^.pg-rt .pg-rt-h{grid-column:2/-1;padding-top:1px}\n^.pg-rt td.pg-rt-h{font-size:12px;color:var(--pg-mute)}\n^.pg-rt td.pg-rt-h:empty{display:none}\n^.pg-rt .pg-rt-g{background:#06102f;border-top:2px solid #2a4aa8}\n^.pg-rt .pg-rt-g th{grid-column:1/-1;padding:5px 3px 4px;font:800 14px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.pg-teams .pg-team{container-type:inline-size}\n^.pg-teams .pg-team b{font-size:clamp(16px,19cqi,46px)}\n@media (min-width:700px){\n^.pg-sched .pg-std-grid{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}\n^.pg-std-team h3{padding:16px 16px 12px}\n^.pg-sc th:first-child,^.pg-sc td:first-child{padding-left:16px}\n^.pg-sc .pg-sc-r{padding-right:16px}\n^.pg-rt{display:table}\n^.pg-rt thead{display:table-header-group}\n^.pg-rt tbody{display:table-row-group}\n^.pg-rt tr{display:table-row}\n^.pg-rt th,^.pg-rt td,^.pg-rt .pg-rt-h{padding:5px 6px}\n^.pg-rt th:first-child,^.pg-rt td:first-child{padding-left:16px}\n^.pg-rt th:last-child,^.pg-rt td:last-child{padding-right:16px}\n^.pg-rt td.pg-rt-h{font-size:13px}\n^.pg-rt td.pg-rt-h:empty{display:table-cell}\n^.pg-rt .pg-rt-g th{padding:8px 16px 7px}\n}\n@media (min-width:1000px){\n^.pg-rost .pg-std-grid{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:16px 28px}\n}\n@media print{\n^.pg-jump{display:none}\n^.pg-std{break-inside:auto;page-break-inside:auto}\n^.pg-std-t tr{break-inside:avoid;page-break-inside:avoid}\n}\n^.pg-excl{margin-top:44px;scroll-margin-top:70px}\n^.pg-excl .pg-lead{margin-top:26px}\n^.pg-excl .pg-sh+.pg-lead{margin-top:18px}\n^.pg-excl .pg-lead h2{font-size:clamp(28px,7vw,46px)}\n^.pg-st[data-s=\"doubtful\"]{background:#7a4310;color:#ffdcae}\n^.pg-st[data-s=\"probable\"]{background:#14532d;color:#c9f7d5}\n^.dk-cover{margin-top:18px;border-radius:var(--pg-r);overflow:hidden;border:1px solid #2a2f3e;box-shadow:0 24px 60px #000a,0 0 0 1px #000;background:#040817;container-type:inline-size}\n^.dk-art{display:block;max-width:520px;margin:0 auto;background:#040817}\n^.dk-art img{display:block;width:100%;height:auto;object-fit:contain}\n^.dk-line{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 18px;padding:14px 18px 18px;background:linear-gradient(180deg,#0a1740,#060b1c)}\n^.dk-line h1{margin:0;font:800 clamp(30px,6vw,52px)/.95 var(--mz-cond);letter-spacing:.01em;text-transform:uppercase;color:#fff}\n^.dk-h1a{color:#fff;border-bottom:4px solid #fa4616;padding-bottom:3px}\n^.dk-go{display:flex;flex-wrap:wrap;gap:10px}\n^.dk-go .pg-btn,^.dk-gc-a .pg-btn{margin-top:0}\n^.dk-b2{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border:2px solid #fff;border-radius:2px;color:#fff;font:800 15px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;text-align:center}\n^.dk-b2:hover{background:#ffffff1c}\n^#gbgc{margin:0}\n^.dk-gc{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;margin-top:0;padding:18px 18px 20px;border:1px solid #2a2f3e;border-top:0;border-radius:0 0 var(--pg-r) var(--pg-r);background:linear-gradient(135deg,#102a78,#0a1740 70%)}\n^.dk-gc-x{flex:1 1 320px;min-width:0}\n^.dk-gc h2{font:800 clamp(26px,5.6vw,38px)/1 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff;margin-top:4px}\n^.dk-gc p{font:500 15px/1.45 var(--mz-sans);color:#dce4ff;margin-top:8px;max-width:60ch}\n^.dk-gc-a{display:flex;flex-wrap:wrap;gap:10px;align-items:center}\n^.dk-gc-a .dk-wait{flex:1 0 100%;margin:0;font:700 14px/1.4 var(--mz-sans);color:#ffd9c9}\n^.dk-gc-a .dk-wait[hidden]{display:none}\n^.dk-jump{margin-top:22px;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:6px;scrollbar-width:thin}\n^.dk-jump b{flex:0 0 auto}\n^.dk-jump a{flex:0 0 auto;white-space:nowrap}\n^.dk-two{display:grid;gap:18px;align-items:start}\n^.dk-dl{display:grid;gap:10px}\n^.dk-dl>div{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-width:0}\n^.dk-dl dt{font:800 12px/1.2 var(--mz-cond);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.dk-dl dd{margin:0;font:700 17px/1.3 var(--mz-sans);color:#fff;overflow-wrap:anywhere}\n^.dk-stakes{padding:16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;border-left:4px solid var(--pg-orange)}\n^.dk-stakes h3{font:800 22px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;color:var(--pg-orange-2);margin-bottom:6px}\n^.dk-stakes li{padding:10px 0;border-bottom:1px solid var(--pg-line)}\n^.dk-stakes li:last-child{border-bottom:0}\n^.dk-stakes b{display:block;font:800 15px/1.2 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:#fff}\n^.dk-stakes p{font:500 15px/1.45 var(--mz-sans);color:#dce4ff;margin-top:3px}\n^.dk-stakes small{display:block;font:600 11px/1.4 var(--mz-sans);letter-spacing:.04em;color:var(--pg-mute);margin-top:3px}\n^.dk-inj .pg-inj-grid{gap:20px}\n^.dk-inj .pg-inj-grid>div{padding:14px 16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e}\n^.dk-inj b em{font:700 12px/1 var(--mz-cond);font-style:normal;letter-spacing:.1em;color:var(--pg-mute);margin-left:4px}\n^.dk-st{background:#6b5410;color:#ffeaa8}\n^.dk-none{font:600 15px/1.4 var(--mz-sans);color:#cdd7f7;padding:8px 0 2px}\n^.dk-check{margin-top:14px;padding:10px 14px;border-radius:8px;background:#ffffff0f;font:700 14px/1.4 var(--mz-sans);color:#ffe3d9}\n^.dk-leadsec{margin-top:44px}\n^.dk-card,^.pg-card{text-decoration:none;color:inherit}\n^.pg-card .dk-cb{display:flex;flex-direction:column;gap:8px;min-width:0}\n^.pg-card .dk-ex{font:500 15px/1.45 var(--mz-sans);color:#cdd7f7}\n^.dk-lead{padding:0;overflow:hidden;gap:0}\n^.dk-lead .mz-frame{border-radius:0;aspect-ratio:16/9!important}\n^.dk-lead .dk-cb{padding:18px 18px 20px;border-top:4px solid var(--pg-orange)}\n^.dk-lead h2{font:800 clamp(32px,8.4vw,54px)/.95 var(--mz-cond);letter-spacing:.005em;color:#fff}\n^.dk-lead .dk-ex{font-size:17px}\n^.dk-sg{display:grid;gap:16px}\n^.dk-sgt{padding:14px 14px 8px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;border-top:4px solid var(--pg-orange)}\n^.dk-sgt.dk-d{border-top-color:#4b78ff}\n^.dk-sgt h3{font:800 28px/1 var(--mz-cond);letter-spacing:.04em;text-transform:uppercase;color:#fff}\n^.dk-sgt h3 small{font:700 14px/1 var(--mz-cond);letter-spacing:.12em;color:var(--pg-mute);margin-left:6px}\n^.dk-sgt li{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:center;gap:1px 10px;padding:10px 0;border-bottom:1px solid var(--pg-line)}\n^.dk-sgt li:last-child{border-bottom:0}\n^.dk-n{grid-row:span 2;font:800 24px/1 var(--mz-cond);color:var(--pg-orange-2);text-align:center}\n^.dk-sgt.dk-d .dk-n{color:#8fb0ff}\n^.dk-sgt li b{font:800 22px/1.1 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff;overflow-wrap:anywhere}\n^.dk-sgt li i{font:600 13px/1.3 var(--mz-sans);font-style:normal;color:var(--pg-mute)}\n^.dk-chip{grid-column:2;justify-self:start;margin-top:3px;padding:3px 9px 2px;border-radius:999px;background:var(--pg-orange);color:#fff;font:800 12px/1.2 var(--mz-cond);font-style:normal;letter-spacing:.08em;text-transform:uppercase}\n^.dk-duel,^.dk-mix{padding:14px 16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-width:0}\n^.dk-lg2{display:flex;justify-content:space-between;font:800 18px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase}\n^.dk-lg2 .dk-f{color:var(--pg-orange-2)}\n^.dk-lg2 .dk-d{color:#8fb0ff}\n^.dk-dr{display:grid;grid-template-columns:minmax(64px,1fr) auto minmax(64px,1fr);align-items:center;gap:6px 10px;padding:9px 0;border-bottom:1px solid var(--pg-line);text-align:center}\n^.dk-dr span{font:800 13px/1.2 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-mute)}\n^.dk-dv{font:800 clamp(30px,8vw,40px)/1 var(--mz-cond);font-variant-numeric:tabular-nums;color:#c5d0f5}\n^.dk-dv:first-child{text-align:left}\n^.dk-dv:last-child{text-align:right}\n^.dk-dv.dk-hi{color:#fff;text-shadow:0 0 14px #fa4616}\n^.dk-nt{margin-top:10px;font:500 13px/1.45 var(--mz-sans);color:var(--pg-mute)}\n^.dk-mix h3{font:800 22px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;color:var(--pg-orange-2);margin-bottom:10px}\n^.dk-mix li{margin-bottom:12px}\n^.dk-mix li>b{display:block;font:800 18px/1 var(--mz-cond);letter-spacing:.1em;text-transform:uppercase;color:#fff;margin-bottom:5px}\n^.dk-cl{display:flex;height:34px;border-radius:6px;overflow:hidden;gap:2px;background:#0008}\n^.dk-cl span{display:grid;place-items:center;min-width:24px;font:800 17px/1 var(--mz-cond);color:#0a1330}\n^.dk-c0{background:#ff8a57}^.dk-c1{background:#f2b632}^.dk-c2{background:#9bb4ff}^.dk-c3{background:#e8edff}\n^.dk-lg3{display:flex;flex-wrap:wrap;align-items:center;gap:6px 6px;font:700 12px/1 var(--mz-sans);color:var(--pg-mute)}\n^.dk-lg3 i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-left:8px}\n^.dk-lg3 i:first-child{margin-left:0}\n^.dk-tw{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:var(--pg-r);border:1px solid #2a2f3e;background:var(--pg-card)}\n^.dk-pt-t{width:100%;min-width:300px;border-collapse:collapse}\n^.dk-pt-t th,^.dk-pt-t td{padding:7px 10px;border-bottom:1px solid var(--pg-line);text-align:left;vertical-align:top}\n^.dk-pt-t thead th{font:800 14px/1 var(--mz-cond);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2);background:#0a1740}\n^.dk-pt-t tbody th{width:34px;font:800 17px/1.2 var(--mz-cond);color:var(--pg-gold);text-align:center}\n^.dk-pt{display:block;font:700 14px/1.3 var(--mz-sans);color:#dce4ff;overflow-wrap:anywhere}\n^.dk-pt small{font:600 12px/1 var(--mz-sans);color:var(--pg-mute);margin-left:3px}\n^.dk-us{color:#fff;font-weight:800;background:linear-gradient(90deg,#fa461655,#0000);box-shadow:inset 3px 0 0 #fa4616;padding-left:6px;margin-left:-6px}\n^.dk-day{margin:18px 0 10px;font:800 22px/1 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.dk-slate .pg-g li:first-child .pg-rk:empty,^.dk-slate .pg-g li .pg-rk:empty{opacity:0}\n^.dk-slate .pg-g li b{font-size:19px}\n@media (min-width:700px){\n^.dk-two{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}\n^.dk-sg{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.dk-line{padding:16px 24px 20px}\n^.dk-pt-t th,^.dk-pt-t td{padding:8px 16px}\n}\n@media print{\n^.dk-gc-a,^.dk-go,^.dk-jump{display:none}\n^.dk-art{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n}\n^.pg-card .dk-orig{font:500 12.5px/1.35 var(--mz-sans);color:#9fb0e6;letter-spacing:.01em}\n#gbm-magazine-page.pg{--pg-card:#0b1330;--dk-edge:#27345f;--dk-ground:#060b1c;background:var(--dk-ground);background-image:none}\n^.dk-cover,^.dk-dl>div,^.dk-stakes,^.dk-inj .pg-inj-grid>div,^.dk-sgt,^.dk-duel,^.dk-mix,^.dk-tw,^.dk-gc,^.pg-card,^.pg-g,^.pg-std-team,^.pg-jump a{border-color:var(--dk-edge);box-shadow:0 8px 24px #0006}\n^.dk-cover{background:var(--dk-ground);box-shadow:0 18px 44px #0008}\n^.dk-art,^.dk-line{background:var(--dk-ground)}\n^.dk-gc{background:#0b1330;border-color:var(--dk-edge)}\n^.dk-gc p,^.dk-stakes p{color:#cdd7f7}\n^.pg-issue b{background:#0021a5;box-shadow:none}\n^.pg-sh::after{box-shadow:none}\n^.pg-sh h2{filter:none}\n^.pg-ticker{box-shadow:none}\n^.dk-sgt.dk-d{border-top-color:#3f66d6}\n^.pg-card .mz-frame{aspect-ratio:16/9!important;background:#050913}\n^.pg-card .mz-frame img{object-fit:cover;object-position:50% 30%}\n^.dk-lead .mz-frame img{object-fit:cover;object-position:50% 30%}\n@media (min-width:900px){\n^.dk-lead{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);align-items:stretch}\n^.dk-lead .mz-frame{align-self:center}\n^.dk-lead h2{font-size:clamp(34px,3.6vw,46px)}\n^.dk-lead .dk-cb{border-top:0;border-left:4px solid var(--pg-orange);justify-content:center;padding:26px 28px}\n}\n@media (min-width:1000px){\n^.dk-cover{display:grid;grid-template-columns:minmax(0,480px) minmax(0,1fr);align-items:stretch}\n^.dk-art{max-width:none;margin:0}\n^.dk-line{flex-direction:column;align-items:flex-start;justify-content:center;gap:26px;padding:40px 48px;border-left:4px solid var(--pg-orange)}\n^.dk-line h1{font-size:clamp(48px,5.4vw,76px);line-height:.92}\n^.dk-go{flex-direction:column;align-items:flex-start}\n^.dk-cards .pg-cgrid{grid-template-columns:repeat(6,minmax(0,1fr))}\n^.dk-cards .pg-card{grid-column:span 2}\n^.dk-cards .pg-card:nth-last-child(2):nth-child(3n+1),^.dk-cards .pg-card:last-child:nth-child(3n+2){grid-column:span 3}\n^.dk-two{align-items:stretch}\n^.dk-dl{grid-template-columns:repeat(2,minmax(0,1fr));align-content:stretch}\n}\n#gbm-magazine-page.pg{--pg-night:#060b1c;--pg-navy:#0a0f1f;--pg-deep:#0d1222;--pg-blue:#fa4616;--pg-blue-2:#ff8a57;--pg-card:#0d1222;--pg-line:#262b3a;--pg-mute:#a3a8b8;--pg-text:#eceef4;--dk-edge:#2a2f3e}\n^.dk-cover,^.dk-gc,^.dk-dl>div,^.dk-stakes,^.dk-inj .pg-inj-grid>div,^.dk-sgt,^.dk-duel,^.dk-mix,^.dk-tw{border-color:var(--dk-edge);background-color:#0d1222}\n^.dk-cover,^.dk-art,^.dk-line{background:#060b1c}\n^.dk-gc{background:#0d1222}\n^.dk-stakes{border-left-color:var(--pg-orange)}\n^.pg-issue b{background:transparent;color:#fff;padding:4px 0;border-bottom:3px solid var(--pg-orange)}\n^.dk-sgt.dk-d{border-top-color:#8a8f9e}\n^.dk-sgt.dk-d .dk-n,^.dk-lg2 .dk-d{color:#c4c8d4}\n^.dk-dv{color:#d5d8e2}\n^.dk-pt-t thead th{background:#12172a}\n^.dk-c2{background:#9a9fae}^.dk-c3{background:#eceef4}\n^.dk-cl span{color:#0a0f1f}\n^.dk-gc p,^.dk-stakes p,^.pg-card .dk-ex,^.dk-none,^.pg-dek{color:#d3d6e0}\n^.pg-card .dk-orig{color:#a3a8b8}\n^.pg-card .mz-frame,^.mz-frame{background:#0a0f1f}\n^.dk-lt>.pg-kick,^.dk-dek,^.dk-cf{display:none}\n^.dk-h1b{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n@media (min-width:1000px){\n^.dk-cover{grid-template-columns:minmax(0,440px) minmax(0,1fr)}\n^.dk-line{justify-content:space-between;gap:28px;padding:36px 44px;border-left:4px solid var(--pg-orange)}\n^.dk-lt{display:flex;flex-direction:column;align-items:flex-start;gap:16px}\n^.dk-lt>.pg-kick{display:block}\n^.dk-line h1{font-size:clamp(44px,5vw,72px)}\n^.dk-h1a{display:inline-block}\n^.dk-h1b{position:static;display:block;width:auto;height:auto;margin:10px 0 0;overflow:visible;clip:auto;white-space:normal;font-size:.5em;line-height:1;letter-spacing:.02em;color:#eceef4}\n^.dk-dek{display:block;margin:0;font:500 17px/1.5 var(--mz-sans);color:#d3d6e0;max-width:56ch}\n^.dk-go{flex-direction:row;align-items:center}\n^.dk-cf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0;width:100%}\n^.dk-cf>div{padding:10px 14px;border-radius:10px;background:#0d1222;border:1px solid var(--dk-edge);min-width:0}\n^.dk-cf>div:first-child{grid-column:1/-1}\n^.dk-cf dt{font:800 12px/1.2 var(--mz-cond);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.dk-cf dd{margin:2px 0 0;font:700 16px/1.3 var(--mz-sans);color:#fff;overflow-wrap:anywhere}\n}\n^.pg-g.pg-hero{background:linear-gradient(160deg,#3a1a10,#0d1222 70%)}\n^.pg-sc .pg-sc-now{background:linear-gradient(90deg,#3a1a10,#0d1222 80%)}\n^.pg-rt .pg-rt-g{background:#0a0f1f;border-top-color:var(--dk-edge)}\n^.pg-sh h2{background:linear-gradient(180deg,#fff 0%,#e6e7ea 32%,#9c9fa8 49%,#f6f6f8 54%,#b9bbc2 78%,#eaebee 100%);-webkit-background-clip:text;background-clip:text}\n^.bk-sec{margin-top:44px;scroll-margin-top:70px}\n^.bk-cover .dk-art{max-width:520px;background:linear-gradient(160deg,#0f2a7a,#050a1f);aspect-ratio:2/3}\n^.bk-cover .dk-art img{aspect-ratio:2/3;background:#0a1740}\n^.bk-cover .dk-line{display:block;padding:16px 18px 20px}\n^.bk-cover .dk-lt{display:flex;flex-direction:column;align-items:flex-start;gap:12px}\n^.bk-cover .dk-lt>.pg-kick{display:block}\n^.bk-cover h1.bk-h1-art{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\n^.bk-cover .dk-dek{display:block;margin:0;font:500 17px/1.5 var(--mz-sans);color:#d3d6e0;max-width:56ch}\n^.bk-cover .dk-h1b{color:#ff8a57}\n^.bk-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0 0}\n^.bk-board>div{display:flex;flex-direction:column;gap:2px;padding:12px 10px 10px;border-radius:var(--pg-r);background:linear-gradient(160deg,#102a78,#0a1740 75%);border:1px solid #2a4aa8;border-top:4px solid var(--pg-orange);min-width:0;text-align:center}\n^.bk-board dt{font:800 12px/1.2 var(--mz-cond);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-board dd{margin:0;font:800 clamp(34px,10.5vw,54px)/1 var(--mz-cond);color:#fff;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\n^.bk-board .bk-bd-s{font:600 12px/1.3 var(--mz-sans);color:var(--pg-mute);letter-spacing:0}\n^.bk-board .bk-bd-next{grid-column:1/-1;text-align:left;border-top-color:#fff}\n^.bk-board .bk-bd-next dd:not(.bk-bd-s){font-size:clamp(24px,7vw,34px);line-height:1.05}\n^.bk-offer{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:22px;padding:18px 18px 16px;border-radius:var(--pg-r);border:1px solid #2a4aa8;border-left:6px solid var(--pg-orange);background:linear-gradient(135deg,#102a78,#0a1740 70%)}\n^.bk-offer h2{font:800 clamp(26px,7vw,38px)/1 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff;margin:0}\n^.bk-offer p{font:500 16px/1.5 var(--mz-sans);color:#dce4ff;margin:2px 0 0;max-width:56ch}\n^.bk-offer-a{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;width:100%}\n^.bk-offer-a .pg-btn{margin-top:0}\n^.bk-offer small{font:600 12px/1.4 var(--mz-sans);color:var(--pg-mute);margin-top:6px}\n^.bk-offer-gift{border-left-color:var(--pg-gold,#ffd23f);background:linear-gradient(135deg,#1a2350,#0a1740 70%)}\n^.bk-offer-bottom{margin-top:44px}\n^.bk-nx{display:flex;flex-direction:column;gap:6px;padding:20px 18px;border-radius:var(--pg-r);border:1px solid #2a4aa8;background:linear-gradient(135deg,#102a78,#0a1740 70%);border-top:6px solid var(--pg-orange)}\n^.bk-nx-when{font:800 14px/1.2 var(--mz-cond);letter-spacing:.16em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-nx h3{font:800 clamp(40px,12vw,68px)/.95 var(--mz-cond);text-transform:uppercase;color:#fff;letter-spacing:.005em}\n^.bk-nx h3 small{font:700 14px/1 var(--mz-sans);letter-spacing:.1em;color:var(--pg-orange-2);vertical-align:middle}\n^.bk-nx-tv{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0}\n^.bk-nx-tv b{font:800 clamp(30px,9vw,44px)/1 var(--mz-cond);color:#fff}\n^.bk-nx-tv span{font:800 20px/1 var(--mz-cond);letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:3px;background:#fff;color:#0a1740}\n^.bk-nx-w,^.bk-nx-o{font:500 15px/1.45 var(--mz-sans);color:#dce4ff;margin:0}\n^.bk-nx-a{margin-top:8px}\n^.bk-nx-a .pg-btn{margin-top:0}\n^.bk-then{list-style:none;padding:0;margin:10px 0 0;border-radius:var(--pg-r);overflow:hidden;border:1px solid #2a4aa8;background:var(--pg-card)}\n^.bk-then li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 10px;padding:10px 12px;border-top:1px solid var(--pg-line)}\n^.bk-then li:first-child{border-top:0}\n^.bk-then span{grid-column:1/-1;font:700 12px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-then b{font:800 19px/1.2 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff}\n^.bk-then i{grid-column:1/-1;font:600 14px/1.3 var(--mz-sans);font-style:normal;color:var(--pg-text);margin-top:2px}\n^.bk-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;list-style:none;padding:0;margin:0}\n^.bk-tiles li{display:flex;flex-direction:column;gap:2px;padding:14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-width:0}\n^.bk-tiles b{font:800 clamp(32px,9vw,46px)/1 var(--mz-cond);color:#fff;font-variant-numeric:tabular-nums}\n^.bk-tiles span{font:700 12px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-tiles .bk-big{grid-column:1/-1;border-left:4px solid var(--pg-orange);background:linear-gradient(135deg,#102a78,#0a1740 70%)}\n^.bk-tiles .bk-big b{font-size:clamp(56px,16vw,96px)}\n^.bk-lines{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px}\n^.bk-lines li{font:500 15px/1.45 var(--mz-sans);color:var(--pg-text);padding-left:16px;position:relative}\n^.bk-lines li::before{content:\"\";position:absolute;left:0;top:.6em;width:7px;height:7px;background:var(--pg-orange);transform:rotate(45deg)}\n^.bk-results{margin-top:30px}\n^.bk-res{list-style:none;padding:0;margin:0;border-radius:var(--pg-r);overflow:hidden;border:1px solid #2a4aa8;background:var(--pg-card)}\n^.bk-r{display:grid;grid-template-columns:58px minmax(0,1fr) auto;gap:2px 10px;align-items:baseline;padding:12px 12px;border-top:1px solid var(--pg-line)}\n^.bk-r:first-child{border-top:0}\n^.bk-d{font:700 14px/1.3 var(--mz-sans);color:var(--pg-mute)}\n^.bk-o{font:800 20px/1.15 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff;min-width:0;overflow-wrap:break-word;hyphens:manual}\n^.bk-o small{font:700 12px/1 var(--mz-sans);letter-spacing:.08em;color:var(--pg-orange-2)}\n^.bk-s{font:800 22px/1.1 var(--mz-cond);color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}\n^.bk-s i{font-style:normal;display:inline-block;min-width:1.5em;padding:2px 6px;margin-right:4px;border-radius:3px;text-align:center;font-size:16px}\n^.bk-w .bk-s i{background:#14633a;color:#d7ffe9}\n^.bk-l .bk-s i{background:#8a1f0a;color:#ffe3da}\n^.bk-x{grid-column:2/-1;font:500 13px/1.45 var(--mz-sans);color:var(--pg-mute)}\n^.bk-x em{display:block;font-style:normal;color:#b9c5e8}\n^.bk-x a{color:var(--pg-orange-2);font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}\n^.bk-lg{display:grid;gap:12px}\n^.bk-lc{display:grid;grid-template-columns:104px minmax(0,1fr);border-radius:var(--pg-r);overflow:hidden;background:var(--pg-card);border:1px solid #2a4aa8;min-width:0}\n^.bk-lp{background:#0a1740}\n^.bk-lp .mz-frame{display:block;height:100%;border-radius:0}\n^.bk-lp .mz-frame img{height:100%;object-fit:cover}\n^.bk-lb{padding:12px 14px 14px;min-width:0}\n^.bk-lv{display:flex;align-items:baseline;gap:8px;margin-top:2px}\n^.bk-lv b{font:800 clamp(44px,12vw,60px)/.95 var(--mz-cond);color:#fff;font-variant-numeric:tabular-nums}\n^.bk-lv span{font:700 12px/1.2 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-lb h3{font:800 clamp(24px,6.4vw,30px)/1 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff;margin-top:4px}\n^.bk-lm{font:600 13px/1.4 var(--mz-sans);color:var(--pg-mute);margin-top:3px}\n^.bk-ll{font:500 15px/1.45 var(--mz-sans);margin-top:6px;color:var(--pg-text)}\n^.bk-ln{font:600 13px/1.45 var(--mz-sans);margin-top:6px;color:#ffd9c9}\n^.bk-lm2{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:8px}\n^.bk-lm2 li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:10px 12px;border-radius:10px;background:var(--pg-card);border:1px solid #2a2f3e}\n^.bk-lm2 span{grid-column:1/-1;font:700 11px/1.3 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-lm2 b{font:800 18px/1.2 var(--mz-cond);color:#fff;text-transform:uppercase}\n^.bk-lm2 i{font:700 15px/1.2 var(--mz-sans);font-style:normal;color:var(--pg-text);white-space:nowrap;font-variant-numeric:tabular-nums}\n^.bk-cards{display:grid;gap:12px}\n^.bk-cd{display:grid;grid-template-columns:128px minmax(0,1fr);gap:4px 12px;padding:12px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-width:0;align-items:start}\n^.bk-cd-img{display:block;border-radius:8px;overflow:hidden;background:#0a1740}\n^.bk-cd-img .mz-frame{display:block;border-radius:8px;overflow:hidden}\n^.bk-cd-h{display:flex;flex-direction:column;gap:4px;min-width:0;align-self:center}\n^.bk-cd-b{display:flex;flex-direction:column;gap:5px;min-width:0;grid-column:1/-1}\n^.bk-cd h3{font:800 clamp(22px,6vw,28px)/1.05 var(--mz-cond);letter-spacing:.005em;color:#fff}\n^.bk-cd h3 a{color:inherit}\n^.bk-cd-d{font:500 15px/1.45 var(--mz-sans);color:#cdd7f7}\n^.bk-cd .pg-by{font:600 13px/1.3 var(--mz-sans);color:var(--pg-mute);margin:0}\n^.bk-cd-btn{margin-top:6px;align-self:flex-start}\n^.bk-cd-lead{display:flex;flex-direction:column;align-items:stretch;padding:0;overflow:hidden;gap:0}\n^.bk-cd-lead .bk-cd-h{padding:14px 16px 0;border-top:4px solid var(--pg-orange);align-self:stretch}\n^.bk-cd-lead .bk-cd-b{padding:6px 16px 18px}\n^.bk-cd-lead .bk-cd-img,^.bk-cd-lead .bk-cd-img .mz-frame{border-radius:0}\n^.bk-cd-lead h3{font-size:clamp(30px,8vw,44px);line-height:.98}\n^.bk-note{font:600 13px/1.45 var(--mz-sans);color:var(--pg-mute);margin:2px 0 0}\n^.bk-gh{font:800 24px/1 var(--mz-cond);letter-spacing:.06em;text-transform:uppercase;color:var(--pg-orange-2);margin:24px 0 10px}\n^.bk-ml{list-style:none;padding:0;margin:0;display:grid;gap:8px}\n^.bk-ml a{display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-height:48px;justify-content:center}\n^.bk-ml small{font:700 12px/1.3 var(--mz-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-ml b{font:800 20px/1.1 var(--mz-cond);color:#fff;letter-spacing:.01em}\n^.bk-all{margin-top:16px}\n^.bk-rt{margin-top:6px}\n^.bk-rk{list-style:none;padding:0;margin:0 0 10px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n^.bk-rk li{display:flex;flex-direction:column;padding:10px 12px;border-radius:10px;background:linear-gradient(135deg,#102a78,#0a1740 70%);border:1px solid #2a4aa8;min-width:0}\n^.bk-rk span{font:700 11px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-rk b{font:800 28px/1.1 var(--mz-cond);color:#fff}\n^.bk-rc{list-style:none;padding:0;margin:0;display:grid;gap:8px}\n^.bk-rc>li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 10px;padding:12px 14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e}\n^.bk-rn{display:flex;flex-direction:column;min-width:0}\n^.bk-rn b{font:800 22px/1.1 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff}\n^.bk-rn span{font:500 14px/1.4 var(--mz-sans);color:var(--pg-mute)}\n^.bk-rs{display:flex;flex-direction:column;align-items:flex-end;gap:2px;text-align:right}\n^.bk-rs span{font:600 12px/1.3 var(--mz-sans);color:var(--pg-mute)}\n^.bk-chip{font:800 12px/1 var(--mz-cond);font-style:normal;letter-spacing:.12em;text-transform:uppercase;padding:5px 8px;border-radius:3px;background:#14633a;color:#d7ffe9;white-space:nowrap}\n^.bk-chip-w{background:#14633a;color:#d7ffe9;margin-right:4px}\n^.bk-chip-l{background:#8a1f0a;color:#ffe3da}\n^.bk-rr{grid-column:1/-1;list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}\n^.bk-rr li{display:flex;gap:6px;align-items:baseline;padding:4px 8px;border-radius:6px;background:#ffffff0f}\n^.bk-rr span{font:700 11px/1.2 var(--mz-sans);letter-spacing:.08em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-rr b{font:700 14px/1.2 var(--mz-sans);color:#fff}\n^.bk-rnote{grid-column:1/-1;font:500 13px/1.45 var(--mz-sans);color:var(--pg-mute);margin:0}\n^.bk-lines-p{font:500 15px/1.5 var(--mz-sans);color:var(--pg-text);margin-top:16px;max-width:60ch}\n^.bk-sec-a{margin-top:16px}\n^.bk-sec-a .pg-btn{margin-top:0}\n^.bk-pg{display:grid;gap:10px}\n^.bk-pt{padding:14px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;border-left:4px solid var(--pg-orange)}\n^.bk-pt dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0 10px}\n^.bk-pt dt{font:700 11px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-pt dd{margin:0;font:800 22px/1.1 var(--mz-cond);color:#fff;text-transform:uppercase}\n^.bk-pt-s{font:500 15px/1.45 var(--mz-sans);color:var(--pg-text);margin-top:4px}\n^.bk-pt-s b{font:800 13px/1 var(--mz-cond);letter-spacing:.12em;text-transform:uppercase;color:#fff;margin-right:4px}\n^.bk-st{list-style:none;padding:0;margin:0;border-radius:var(--pg-r);overflow:hidden;border:1px solid #2a4aa8;background:var(--pg-card)}\n^.bk-st li{display:grid;grid-template-columns:minmax(0,1fr) 56px 44px 34px;gap:6px;align-items:center;padding:9px 12px;border-top:1px solid var(--pg-line);font:600 15px/1.2 var(--mz-sans);color:var(--pg-text)}\n^.bk-st li:first-child{border-top:0}\n^.bk-st li>span{text-align:right;font-variant-numeric:tabular-nums}\n^.bk-st b{font:800 19px/1.1 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff}\n^.bk-st-h{background:#0a1740;font:800 11px/1 var(--mz-cond)!important;letter-spacing:.14em;text-transform:uppercase;color:var(--pg-orange-2)!important}\n^.bk-st-fl{background:linear-gradient(90deg,#1a3aa0,#0a1740);border-left:4px solid var(--pg-orange)}\n^.bk-al{list-style:none;padding:0;margin:0;border-radius:var(--pg-r);overflow:hidden;border:1px solid #2a4aa8;background:var(--pg-card)}\n^.bk-al li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:12px;border-top:1px solid var(--pg-line)}\n^.bk-al li:first-child{border-top:0}\n^.bk-ad{grid-column:1/-1;font:700 13px/1.3 var(--mz-sans);color:var(--pg-mute)}\n^.bk-ao{font:800 20px/1.15 var(--mz-cond);letter-spacing:.02em;text-transform:uppercase;color:#fff;min-width:0;overflow-wrap:anywhere}\n^.bk-ao small{font:700 12px/1 var(--mz-sans);letter-spacing:.08em;color:var(--pg-orange-2)}\n^.bk-ao em{display:block;font:500 12px/1.4 var(--mz-sans);font-style:normal;letter-spacing:0;text-transform:none;color:#b9c5e8;margin-top:2px}\n^.bk-at,^.bk-av{font:700 14px/1.3 var(--mz-sans);color:var(--pg-text);text-align:right;white-space:nowrap}\n^.bk-av{grid-column:2;color:var(--pg-orange-2);grid-row:3}\n^.bk-at{grid-column:2;grid-row:2}\n^.bk-gl{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n^.bk-gl figure{margin:0}\n^.bk-gl .mz-frame{border-radius:8px;overflow:hidden;display:block}\n^.bk-gl figcaption{font:500 12px/1.35 var(--mz-sans);color:var(--pg-mute);padding-top:5px}\n^.bk-cr{font:600 12px/1.4 var(--mz-sans);color:var(--pg-mute);margin-top:8px}\n^.bk-wm{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a4aa8}\n^.bk-wm-r{display:flex;flex-direction:row;align-items:baseline;gap:10px;padding:8px 14px;border-radius:10px;background:linear-gradient(135deg,#102a78,#0a1740 70%);border-top:4px solid var(--pg-orange);margin:0}\n^.bk-wm-r b{font:800 clamp(38px,11vw,54px)/1 var(--mz-cond);color:#fff}\n^.bk-wm-r{width:max-content;max-width:100%}\n^.bk-wm-r span{font:700 11px/1.3 var(--mz-sans);letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2)}\n^.bk-wm-b{min-width:0;display:flex;flex-direction:column;gap:8px;align-items:flex-start}\n^.bk-wm-l{font:600 15px/1.4 var(--mz-sans);color:#fff;margin:0}\n^.bk-wm .bk-then{width:100%;margin:0}\n^.bk-strip{display:flex;flex-direction:column;gap:12px;align-items:flex-start;margin-top:30px;padding:16px 18px;border-radius:var(--pg-r);background:#0d1222;border:1px dashed #4b78ff}\n^.bk-strip b{display:block;font:800 clamp(24px,6.5vw,30px)/1.05 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff}\n^.bk-strip span{display:block;font:500 15px/1.45 var(--mz-sans);color:var(--pg-text);margin-top:4px}\n^.bk-strip .pg-btn{margin-top:0}\n^#bk-signup{scroll-margin-top:70px}\n^.bk-join>*+*{margin-top:14px}\n^.bk-join .bk-offer{margin-top:14px}\n^.bk-cap{margin:0}\n^.bk-jc{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:10px}\n^.bk-jc a{display:flex;flex-direction:column;gap:3px;padding:14px 16px;border-radius:var(--pg-r);background:var(--pg-card);border:1px solid #2a2f3e;min-height:48px}\n^.bk-jc b{font:800 24px/1.05 var(--mz-cond);text-transform:uppercase;letter-spacing:.02em;color:#fff}\n^.bk-jc span:not(.pg-kick){font:500 14px/1.45 var(--mz-sans);color:var(--pg-text)}\n^.bk-jc i{font:800 14px/1 var(--mz-cond);font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--pg-orange-2);margin-top:6px}\n@media (max-width:359px){\n^.bk-r{grid-template-columns:44px minmax(0,1fr) auto;gap:2px 8px}\n^.bk-o{font-size:17px}\n^.bk-s{font-size:19px}\n^.bk-s i{font-size:14px;margin-right:2px}\n^.bk-lc{grid-template-columns:84px minmax(0,1fr)}\n^.bk-cd{grid-template-columns:104px minmax(0,1fr)}\n}\n@media (min-width:700px){\n^.bk-cover .dk-line{display:flex;align-items:center;padding:28px 32px}\n^.bk-cover .dk-dek{font-size:20px}\n^.bk-board .bk-bd-next dd:not(.bk-bd-s){font-size:clamp(20px,2.1vw,28px)}\n^.bk-strip{flex-direction:row;align-items:center;justify-content:space-between}\n^.bk-then i{grid-column:auto;text-align:right;margin-top:0}\n^.bk-board{grid-template-columns:repeat(4,minmax(0,1fr))}\n^.bk-board .bk-bd-next{grid-column:auto;text-align:center}\n^.bk-tiles{grid-template-columns:repeat(4,minmax(0,1fr))}\n^.bk-tiles .bk-big{grid-column:span 2}\n^.bk-r{grid-template-columns:78px minmax(0,1fr) 150px;padding:14px 16px}\n^.bk-lg{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.bk-lc{grid-template-columns:1fr}\n^.bk-lp .mz-frame{aspect-ratio:4/3!important}\n^.bk-lm2{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.bk-cards{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.bk-cd-lead{grid-column:1/-1;flex-direction:row}\n^.bk-cd-lead{display:grid;grid-template-columns:54% minmax(0,1fr);border-left:0}\n^.bk-cd-lead .bk-cd-img{grid-row:1/3}\n^.bk-cd-lead .bk-cd-img .mz-frame{height:100%}\n^.bk-cd-lead .bk-cd-img img{height:100%;object-fit:cover}\n^.bk-cd-lead .bk-cd-h{border-top:0;padding-top:20px}\n^.bk-ml{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.bk-rk{grid-template-columns:repeat(3,minmax(0,1fr))}\n^.bk-rc{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.bk-pg{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.bk-st li{grid-template-columns:minmax(0,1fr) 90px 70px 56px}\n^.bk-al li{grid-template-columns:150px minmax(0,1fr) 120px 110px;align-items:baseline}\n^.bk-ad{grid-column:auto;font-size:14px}\n^.bk-at,^.bk-av{grid-column:auto;grid-row:auto}\n^.bk-gl{grid-template-columns:repeat(3,minmax(0,220px))}\n^.bk-jc{grid-template-columns:repeat(2,minmax(0,1fr))}\n^.bk-offer{flex-direction:column}\n}\n@media print{\n^.bk-board>div,^.bk-cd,^.bk-lc,^.bk-nx,^.bk-r,^.bk-al li,^.bk-rc>li,^.bk-pt,^.bk-offer,^.bk-st li,^.bk-jc li,^.bk-wm{break-inside:avoid;page-break-inside:avoid}\n^.pg-sh{break-after:avoid}\n^.gbc,^.bk-cap,^.dk-jump{display:none!important}\n}\n^.bk-gate[hidden]{display:none}\n^.bk-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(4,10,26,.86);overflow-y:auto}\n^.bk-gate-box{position:relative;box-sizing:border-box;width:100%;max-width:460px;max-height:100%;overflow-y:auto;padding:20px 16px 16px;border-radius:12px;background:#08132f;color:#fff;border-top:6px solid #fa4616;font-family:Barlow,sans-serif}\n^.bk-gate-k{margin:0 0 4px;font:800 12px/1 \"Barlow Condensed\",Barlow,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ffb27a}\n^.bk-gate-box h2{margin:0 0 6px;font:800 28px/1.05 \"Barlow Condensed\",Barlow,sans-serif;color:#fff}\n^.bk-gate-v{margin:0 0 10px;font:500 16px/1.4 Barlow,sans-serif;color:#e8ecf8}\n^.bk-gate-box .gbc{margin:0;border-top:0;padding:8px 0 0;background:transparent}\n^.bk-gate-box .gbc .gbc-k,^.bk-gate-box .gbc .gbc-h,^.bk-gate-box .gbc .gbc-v{display:none}\n^.bk-gate-x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;border-radius:8px;background:transparent;color:#fff;font:400 30px/1 Barlow,sans-serif;cursor:pointer}\n^.bk-gate-x:focus-visible{outline:3px solid #fa4616;outline-offset:2px}\n^.bk-gate-done{margin:12px 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;font:700 18px/1.2 Barlow,sans-serif}\n^.bk-gate-done[hidden]{display:none}\nhtml.bk-gate-on{overflow:hidden}\n@media print{^.bk-gate{display:none!important}}".split("^").join("#gbm-magazine-page.pg ").split("~").join("#gbm-magazine-page.mz26 ").split("`").join("#gbm-magazine-page.pm");
  var ISSUE = {"id":"2026-12-17-gators-basketball","layout":"pregame","edition":"basketball","liveFeed":false,"issue":{"number":"Gators Basketball","name":"No. 7, 9-2: the run into conference play","date":"Thursday, Dec. 17, 2026","week":"Florida is 9-2 and No. 7 in the AP poll","tagline":"Independent Florida Gators coverage","pageTitle":"GatorBait Magazine | Gators Basketball | Dec. 17, 2026"},"asOf":"Records, scores, schedule, leaders, standings and roster: ESPN, read Dec. 17, 12:51 p.m. ET. Results, player lines and the schedule checked against FloridaGators.com (read Dec. 17, 12:09 p.m. ET). AP and Coaches polls: ESPN rankings, Week 7 (updated Dec. 14, 4:25 p.m. ET). Recruiting and transfer portal: the GatorBait Recruiting Desk trackers, as dated in each section. Times Eastern. Stories are on gatorbaitmedia.com; this issue links to them.","cover":{"kicker":"GatorBait Magazine","date":"Dec. 17, 2026","line":"Gators","h1":"Basketball","headline":"Gators Basketball: the run into conference play","dek":"No. 7 Florida is 9-2 and a day from Grand Canyon. Every result, the leaders, the recruiting and portal trackers, the SEC picture and the schedule, with links to the columns.","cta":"See who is next","ctaUrl":"#bk-next","cta2":"Read the columns","cta2Url":"#bk-stories","image":{"src":"https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@396e7fd289c34c121ff6e1ddabac01c58252a450/assets/creative/basketball-20261215/web/cover-1024.webp","srcset":[["https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@396e7fd289c34c121ff6e1ddabac01c58252a450/assets/creative/basketball-20261215/web/cover-640.webp",640],["https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@396e7fd289c34c121ff6e1ddabac01c58252a450/assets/creative/basketball-20261215/web/cover-1024.webp",1024]],"width":1024,"height":1536,"alt":"Cover of the Dec. 15 GatorBait Magazine basketball issue: Florida guard Denzel Aberdeen (No. 1) dribbles upcourt, with Alex Lloyd (No. 4) in an inset. Gators Basketball, the season so far, 9-2 overall, No. 7 in the AP poll.","credit":"Photo: Chris Spears, GatorBait Media","art":"Codex AP Mode cover, Dec. 15, 2026 (assets/creative/basketball-20261215)"},"url":"/magazine","chips":[["Record","9-2","Home 4-1 · Road 1-0 · Neutral 4-1"],["AP poll","No. 7","Up 2 from No. 9"],["Streak","W2","Last: W 92-77 vs. Georgia Tech"],["Next game","Fri., Dec. 18, 6 p.m. ET","vs. Grand Canyon · ESPNU"]]},"next":{"label":"Next up","cta":"Game page on ESPN","when":"Friday, Dec. 18","site":"vs.","opp":"Grand Canyon","time":"6 p.m. ET","tv":"ESPNU","where":"Jacksonville Hoops Showdown · VyStar Veterans Memorial Arena, Jacksonville, Fla. (neutral site)","opp_line":"Grand Canyon is 10-1 this season (ESPN).","url":"https://www.espn.com/mens-college-basketball/game/_/gameId/401911353/grand-canyon-florida","then":[["Mon., Dec. 21","vs. Florida A&M","7 p.m. ET · SEC Network"],["Tue., Dec. 29","vs. Long Island University","6 p.m. ET · SEC Network"],["Sat., Jan. 2","at Texas","6 p.m. ET · ESPN or ESPN2"]],"source":"Source: ESPN schedule and team record, read Dec. 17, 12:51 p.m. ET; time, venue and network match FloridaGators.com (read Dec. 17, 12:09 p.m. ET) except where noted. Times Eastern."},"record":{"label":"The season so far","note":"Florida is 9-2 after 11 games. SEC play opens Jan. 2 at Texas.","tiles":[["9-2","Overall record"],["4-1","At home"],["1-0","On the road"],["4-1","Neutral sites"],["81.3","Points scored per game"],["68.3","Points allowed per game"],["+13.0","Average margin"]],"lines":["ESPN lists Florida No. 7 in the AP poll and No. 6 in the Coaches Poll (Week 7, Dec. 14).","ESPN's standings line reads \"1st in SEC\". No SEC game has been played, so it is a placeholder until Jan. 2.","Home, road and neutral records match FloridaGators.com."],"source":"Source: ESPN team record and schedule, read Dec. 17, 12:51 p.m. ET; every score matches the FloridaGators.com box score. Per-game averages are computed from the scores in the table below."},"results":{"label":"Every result","note":"All 11 games, in order. High scorer is from the official FloridaGators.com box score.","cols":["Date","Opponent","Result"],"rows":[["Nov. 2","vs.","No. 14 Miami","W","77-67","Haugh 19","ESPNEWS","Orion180 Tipoff Classic","Tampa, Fla.","https://floridagators.com/sports/mens-basketball/stats/2026-27/miami/boxscore/28036"],["Nov. 5","","Jacksonville","W","88-57","Chinyelu 21","SECN+","","","https://floridagators.com/sports/mens-basketball/stats/2026-27/jacksonville/boxscore/28103"],["Nov. 10","at","Florida State","W","81-72","Haugh 21","ESPN2","","","https://floridagators.com/sports/mens-basketball/stats/2026-27/florida-state/boxscore/28104"],["Nov. 13","","Merrimack","W","83-54","Condon 16","SEC Network","","","https://floridagators.com/sports/mens-basketball/stats/2026-27/merrimack/boxscore/28105"],["Nov. 17","vs.","Notre Dame","W","86-78","Klavzar 24","ESPN","Players Era 8","Las Vegas, Nev.","https://floridagators.com/sports/mens-basketball/stats/2026-27/notre-dame/boxscore/28025"],["Nov. 18","vs.","No. 8 Houston","L","86-76","Aberdeen 26","ESPN","Players Era 8","Las Vegas, Nev.","https://floridagators.com/sports/mens-basketball/stats/2026-27/houston/boxscore/28032"],["Nov. 19","vs.","West Virginia","W","85-72","Haugh 22","ESPN","Players Era 8 - Third Place Game","Las Vegas, Nev.","https://floridagators.com/sports/mens-basketball/stats/2026-27/west-virginia/boxscore/28033"],["Nov. 24","","Milwaukee","W","76-67","Chinyelu 25","SECN+","","","https://floridagators.com/sports/mens-basketball/stats/2026-27/milwaukee/boxscore/28106"],["Dec. 1","","No. 13 Duke","L","74-63","Chinyelu 16","ESPN","SEC/ACC Men's Challenge","","https://floridagators.com/sports/mens-basketball/stats/2026-27/duke/boxscore/28040"],["Dec. 6","","Vermont","W","87-47","Klavzar 20","SEC Network","","","https://floridagators.com/sports/mens-basketball/stats/2026-27/vermont/boxscore/28107"],["Dec. 12","vs.","Georgia Tech","W","92-77","Klavzar 18","ESPNU","Hall of Fame Series - Orlando","Orlando, Fla.","https://floridagators.com/sports/mens-basketball/stats/2026-27/georgia-tech/boxscore/28108"]],"source":"Source: ESPN schedule (scores, networks, event names), read Dec. 17, 12:51 p.m. ET; high scorers and score checks from the official FloridaGators.com box scores (read Dec. 17, 12:09 p.m. ET). Opponent ranks are the AP rank ESPN shows for that game. Regular-season games only; the Oct. 18 exhibition against Baylor is not in the record."},"stories":{"label":"The columns","note":"Franz Beard, Buddy Martin and the GatorBait staff. Every card links to the full story.","items":[{"postId":"132684db-af2f-4c70-8e55-dd425b738787","kicker":"Georgia Tech recap","title":"Aberdeen's night in Orlando: 17 points and MVP honors","dek":"The Orlando native scored 17 on 6-of-8 shooting as Florida pulled away from Georgia Tech 92-77 in the Hall of Fame Series.","author":"GatorBait Staff","date":"Dec. 12","url":"/post/orlando-magic-no-9-gators-pull-away-from-georgia-tech-92-77","image":{"id":"16b519_8566e7cf675c470f9b53d0f969a66e54","ext":"jpg","width":2494,"height":3000,"alt":"Florida guard Denzel Aberdeen (No. 1) dribbles past a Georgia Tech defender on Dec. 12 in Orlando.","fp":[0.5,0.42],"credit":"Photo: Chris Spears, GatorBait Media"},"note":"","cta":"Read the recap","original":"Aberdeen Comes Home: No. 9 Florida rolls past Georgia Tech in Orlando"},{"postId":"5255b7f9-4db9-40d6-b492-38db56216e30","kicker":"Franz Beard","title":"The eight minutes that showed the Gators' ceiling","dek":"A second-half run of threes buried Georgia Tech. Franz Beard on Todd Golden's one missing ingredient: consistency.","author":"Franz Beard","date":"Dec. 13","url":"/post/eight-minute-barrage-shows-gators-how-good-they-can-be","image":{"id":"16b519_918e97ed9c8a4dedb5d2a29e6eaf275b","ext":"jpg","width":2593,"height":3000,"alt":"Florida guard Urban Klavzar (No. 7) dribbles against Georgia Tech on Dec. 12 in Orlando.","fp":[0.5,0.36],"credit":"Photo: Chris Spears, GatorBait Media"},"note":"","cta":"Read the column","original":"Eight-minute barrage shows Gators how good they can be"},{"postId":"d9ecfd2b-c348-4982-82b8-4fed13497d91","kicker":"Franz Beard","title":"Why Todd Golden likes where this team is","dek":"Golden on the bench lift, the Boogie Fland injury and why year two feels further along.","author":"Franz Beard","date":"Dec. 10","url":"/post/golden-we-re-further-along-than-we-were-last-year","image":{"id":"16b519_17dffc892fbf4c15b84e8617d71cc3bb","ext":"jpg","width":2108,"height":3000,"alt":"A Florida coach watches from the sideline during the Georgia Tech game on Dec. 12 in Orlando.","fp":[0.5,0.3],"credit":"Photo: Chris Spears, GatorBait Media"},"note":"Written Dec. 10, when Florida was 8-2.","cta":"Read the column","original":"Golden: \"We're further along than we were last year\""},{"postId":"89dd4742-25c0-452c-8059-b2d77d4b4ecd","kicker":"Season check","title":"What the first 10 games told us","dek":"Eight wins by an average of 18.6 points, and what comes next. A numbers check on the Gators' first 10.","author":"GatorBait Staff","date":"Dec. 8","url":"/post/florida-is-8-2-and-no-9-what-10-games-say-about-the-gators","image":{"id":"16b519_71280387583b4fa3b2173e4d948e4166","ext":"jpg","width":3000,"height":1920,"alt":"Florida forward Alex Condon (No. 21) with the ball against Georgia Tech on Dec. 12 in Orlando.","fp":[0.5,0.45],"credit":"Photo: Chris Spears, GatorBait Media"},"note":"Written Dec. 8, through 10 games and before Georgia Tech.","cta":"Read the season check","original":"Florida is 8-2 and No. 9: What 10 games say about the Gators"},{"postId":"94276efe-6e18-41f8-8a7d-30d1456c2a8f","kicker":"Buddy Martin","title":"Buddy Martin on Duke: Florida needs more firepower","dek":"No Boogie Fland, 15 turnovers and a 74-63 loss. Buddy's read on what the Gators must fix.","author":"Buddy Martin","date":"Dec. 2","url":"/post/let-s-hope-it-s-another-89-years-before-duke-comes-back-to-gainesville","image":{"id":"d3cfa5_63a0aa1341f543128a37892e6ed81ac0","ext":"jpg","width":914,"height":1024,"alt":"Florida forward Thomas Haugh (No. 10) drives against Duke on Dec. 1 in Gainesville.","fp":[0.5,0.45],"credit":"Photo: Chris Spears, GatorBait Media"},"note":"","cta":"Read the column","original":"Let's Hope It's Another 89 Years Before Duke Comes Back to Gainesville"}]},"more":{"label":"More from Franz Beard and Buddy Martin","items":[{"author":"Franz Beard","title":"Gators hold Vermont to 47 in an 87-47 win","date":"Dec. 7","url":"/post/intense-gators-find-a-consistent-groove-against-vermont"},{"author":"Franz Beard","title":"Golden's search for perimeter help","date":"Dec. 6","url":"/post/golden-trying-to-solidify-his-perimeter-rotation"},{"author":"Franz Beard","title":"After Duke: the Boogie Fland decision","date":"Dec. 2","url":"/post/tough-choice-tough-result-for-golden-gators-vs-duke"},{"author":"Franz Beard","title":"Chinyelu's 25 and 16, and Golden's intensity worry","date":"Nov. 25","url":"/post/florida-gators-milwaukee-basketball-recap-chinyelu"},{"author":"Franz Beard","title":"Ten deep in Las Vegas against West Virginia","date":"Nov. 19","url":"/post/opportunity-knocks-gators-answer-against-west-virginia"},{"author":"Franz Beard","title":"Klavzar's career night in Las Vegas","date":"Nov. 18","url":"/post/when-boogie-went-down-klavzar-became-florida-s-next-man-up"}]},"leaders":{"label":"Team leaders","note":"Points, rebounds and assists per game through 11 games.","cards":[{"k":"Points","value":"15.4","unit":"per game","name":"Thomas Haugh","meta":"Forward · Sr. · 6-9 · No. 10","line":"169 points in 11 games. 33.5 minutes a game, the most on the team.","note":"","image":{"id":"16b519_c37714d89b5d442dad11cf1927b79281","ext":"jpg","width":2022,"height":3000,"alt":"Florida forward Thomas Haugh (No. 10) sets to shoot against Georgia Tech on Dec. 12 in Orlando.","fp":[0.5,0.28],"credit":"Photo: Chris Spears, GatorBait Media"}},{"k":"Rebounds","value":"9.5","unit":"per game","name":"Rueben Chinyelu","meta":"Center · Sr. · 6-10 · No. 9","line":"104 rebounds in 11 games. 11.0 points a game and 3 double-doubles.","note":"FloridaGators.com box scores total 104 in 11 games (9.5). ESPN lists 9.6. The official box score is used.","image":{"id":"16b519_737e71d9998a48fdb6dc3acf1a5a5400","ext":"jpg","width":2285,"height":3000,"alt":"Florida center Rueben Chinyelu (No. 9) runs the floor against Georgia Tech on Dec. 12 in Orlando.","fp":[0.5,0.4],"credit":"Photo: Chris Spears, GatorBait Media"}},{"k":"Assists","value":"4.5","unit":"per game","name":"Alex Condon","meta":"Forward · Sr. · 6-11 · No. 21","line":"50 assists in 11 games. 12.2 points and 7.8 rebounds a game, 3 double-doubles.","note":"","image":{"id":"16b519_eb257c3258bf4166b550f4a935e67cb8","ext":"jpg","width":2449,"height":3000,"alt":"Florida forward Alex Condon (No. 21) plays defense against Georgia Tech on Dec. 12 in Orlando.","fp":[0.5,0.38],"credit":"Photo: Chris Spears, GatorBait Media"}}],"more":[["3-pointers made","Urban Klavzar","2.6","per game"],["Blocks","Alex Condon","1.5","per game"],["Steals","Alex Condon","0.9","per game"]],"source":"Source: ESPN season leaders (sports.core.api.espn.com), read Dec. 17, 12:51 p.m. ET, checked player by player against the official FloridaGators.com box scores. Where they differ, the box score is shown and the card says so."},"recruiting":{"label":"Recruiting tracker","note":"Basketball commits and signees from the Recruiting Desk tracker, as of Dec. 2 (basketball block). Ratings are the services' own; only 247Sports, 247Sports Composite and ESPN are shown, as the tracker does.","teams":[{"name":"Men's basketball, 2027 class","ranks":[["247Sports Composite class rank","No. 29"],["247Sports class rank","No. 30"],["Rivals class rank (per SI)","No. 21"]],"rows":[{"name":"Kamsi Awaka","line":"C · 6-10, 250 · Blair Academy, Blairstown, N.J.","status":"Signed","date":"Signed Nov. 13 · Committed Oct. 7","ratings":[["247Sports","92 · No. 42 nationally"],["247Sports Composite","0.9858 · No. 37 nationally"],["ESPN","86 · No. 50 nationally"]],"note":"ESPN lists him at 6-9, 225. SI gives his commitment as Oct. 8; WRUF and Saturday Down South reported it Oct. 7."},{"name":"Ian Condon","line":"PF · 6-7, 220 · Sidwell Friends School, Washington, D.C.","status":"Signed","date":"Signed Nov. 11 · Committed Sept. 29","ratings":[["247Sports","90 · No. 79 nationally"],["247Sports Composite","0.9456 · No. 105 nationally"],["ESPN","81 · No. 122 nationally"]],"note":"ESPN lists him at 6-6, 190."}],"note":"Ratings read Nov. 30."},{"name":"Women's basketball, 2027 class","ranks":[["ESPN class rank","No. 8"]],"rows":[{"name":"Bella Owumi","line":"G · 6-0 · Tilton School, Lynn, Mass.","status":"Signed","date":"Signed Nov. 11","ratings":[["ESPN","No. 26 nationally"]],"note":"From Lynn, Mass.; Tilton School is in New Hampshire. ESPN lists her as a wing."},{"name":"Madi Mignery","line":"G · 6-0","status":"Signed","date":"Signed Nov. 11","ratings":[["ESPN","No. 48 nationally"]],"note":"Outlets disagree on her school: ESPN lists Tilton School in New Hampshire, WRUF lists IMG Academy."},{"name":"Aila Courtenay","line":"F · 6-3 · St. Francis High School, Marietta, Ga.","status":"Signed","date":"Signed Nov. 11","ratings":[["ESPN","No. 61 nationally"]],"note":"ESPN lists her at 6-2."},{"name":"Anna Moser","line":"PG · 5-8 · Hoosac School, Rutland, Vt.","status":"Signed","date":"Signed Nov. 11","ratings":[["ESPN","No. 70 nationally"]],"note":"From Rutland, Vt., per WRUF and WCJB. ESPN's record lists Hoosac Valley High School in Cheshire, Mass., and 6-0."}],"note":"Ratings read Nov. 30."}],"targets":"The tracker lists signees only for basketball. No uncommitted men's or women's basketball targets are tracked yet.","cta":"Open the full tracker","url":"/gatorbait-media-blogs/categories/gator-recruiting","source":"Source: recruiting/recruits.json (basketball block, as of Dec. 2; ratings read Nov. 30) with each row sourced to 247Sports, ESPN, FloridaGators.com and local outlets in the tracker."},"portal":{"label":"Transfer portal tracker","note":"NCAA basketball windows are in April. The tracker was read Dec. 16.","rows":[{"team":"Men's basketball","open":"April 6","close":"April 20","leaving":"Leaving","leavingText":"As of Dec. 16, Florida has announced no 2026-27 portal moves in the team news reviewed.","coming":"Coming in","comingText":"No incoming basketball transfer is listed in the tracker."},{"team":"Women's basketball","open":"April 5","close":"April 19","leaving":"Leaving","leavingText":"As of Dec. 16, Florida has announced no 2026-27 portal moves in the team news reviewed.","coming":"Coming in","comingText":"No incoming basketball transfer is listed in the tracker."}],"cta":"Open the portal tracker","url":"/transfer-portal","source":"Source: recruiting/portal.json (as of Dec. 16): NCAA transfer windows (ncaa.org) and the team-news reads logged there. Window dates are 2027."},"standings":{"label":"SEC standings","note":"No SEC game has been played, so every team is 0-0 in the league. Overall records and the Dec. 14 AP poll show the field: 7 SEC teams are ranked.","rows":[["Texas","12-0","0-0","2"],["Vanderbilt","11-0","0-0","8"],["LSU","10-0","0-0","5"],["Ole Miss","10-1","0-0","20"],["Texas A&M","10-1","0-0","23"],["Florida","9-2","0-0","7"],["South Carolina","9-2","0-0",""],["Georgia","9-3","0-0",""],["Tennessee","9-3","0-0","25"],["Arkansas","8-3","0-0",""],["Auburn","8-3","0-0",""],["Kentucky","8-3","0-0",""],["Alabama","8-4","0-0",""],["Mississippi State","8-4","0-0",""],["Missouri","7-4","0-0",""],["Oklahoma","7-4","0-0",""]],"source":"Source: ESPN SEC standings (overall and conference records), read Dec. 17, 12:51 p.m. ET; AP rank from ESPN rankings, Week 7 (Dec. 14). Listed in ESPN's order."},"ahead":{"label":"Schedule ahead","note":"21 games remain: 3 before SEC play and 18 in the SEC.","groups":[{"name":"Before SEC play","rows":[["Fri., Dec. 18","vs.","Grand Canyon","6 p.m. ET","ESPNU","VyStar Veterans Memorial Arena, Jacksonville, Fla.","nc","Jacksonville Hoops Showdown"],["Mon., Dec. 21","","Florida A&M","7 p.m. ET","SEC Network","","nc",""],["Tue., Dec. 29","","Long Island University","6 p.m. ET","SEC Network","","nc",""]]},{"name":"SEC schedule","rows":[["Sat., Jan. 2","at","No. 2 Texas","6 p.m. ET","ESPN or ESPN2","","sec",""],["Wed., Jan. 6","","Oklahoma","9 p.m. ET","ESPN2","","sec",""],["Sat., Jan. 9","","No. 8 Vanderbilt","11 a.m. ET","ESPN","","sec",""],["Wed., Jan. 13","at","Mississippi State","9 p.m. ET","ESPN2 or ESPNU","","sec",""],["Sat., Jan. 16","at","Alabama","1 p.m. ET","ESPN or ESPN2","","sec",""],["Wed., Jan. 20","","No. 23 Texas A&M","7 p.m. ET","ESPN2 or ESPNU","","sec",""],["Sat., Jan. 23","at","Georgia","4 p.m. ET","ESPN or ESPN2 or ESPNU","","sec",""],["Sat., Jan. 30","at","No. 25 Tennessee","8 or 8:30 p.m. ET","ESPN or ESPN2","","sec",""],["Tue., Feb. 2","","South Carolina","Time to be announced","SEC Network","","sec",""],["Sat., Feb. 6","","No. 2 Texas","12 p.m. ET","ESPN","","sec",""],["Tue., Feb. 9","at","Auburn","7 p.m. ET","ESPN2","","sec",""],["Sat., Feb. 13","","Missouri","12 p.m. ET","ESPN or ESPN2","","sec",""],["Wed., Feb. 17","at","No. 5 LSU","8 p.m. ET","SEC Network","","sec",""],["Sat., Feb. 20","","Georgia","8:30 p.m. ET","SEC Network","","sec",""],["Wed., Feb. 24","","No. 20 Ole Miss","9 p.m. ET","ESPN or ESPN2","","sec",""],["Sat., Feb. 27","at","Arkansas","3 p.m. ET","ABC","","sec",""],["Tue., March 2","at","South Carolina","8 p.m. ET","SEC Network","","sec",""],["Sat., March 6","","Kentucky","4 or 4:30 p.m. ET","ESPN","","sec",""]]}],"source":"Source: ESPN team schedule, read Dec. 17, 12:51 p.m. ET, checked against FloridaGators.com (read Dec. 17, 12:09 p.m. ET). Times Eastern. Where ESPN had not set a network or a time, the FloridaGators.com listing is used (\"ESPN or ESPN2\" means the network is not final). Marked \"to be announced\" means neither site had it. Opponent ranks are the AP rank ESPN shows today."},"teamRosters":{"label":"The roster","note":"Every player ESPN lists, with head coach Todd Golden. A roster listing does not establish game-day availability.","navLabel":"In this issue","cols":["No.","Name","Pos.","Cl.","Ht.","Wt.","Hometown"],"teams":[{"name":"Florida","jump":"Roster","groups":[["Guards",[["0","Boogie Fland","G","Jr.","6-3",185,"Bronx, N.Y."],["1","Denzel Aberdeen","G","Sr.","6-5",190,"Orlando, Fla."],["3","AJ Brown","G","Sr.","6-4",210,"Orlando, Fla."],["4","Alex Lloyd","G","So.","6-3",185,"Miami, Fla."],["7","Urban Klavzar","G","Sr.","6-1",185,"Domzale, Slovenia"],["8","Alex Kovatchev","G","Sr.","6-5",195,"Perth, Australia"],["11","CJ Ingram","G","So.","6-6",205,"Hawthorne, Fla."],["20","Isaiah Brown","G","Jr.","6-4",210,"Orlando, Fla."]]],["Forwards",[["10","Thomas Haugh","F","Sr.","6-9",215,"New Oxford, Pa."],["19","Domen Petrovic","F","Jr.","6-9",230,"Ajdovscina, Slovenia"],["21","Alex Condon","F","Sr.","6-11",236,"Perth, Australia"],["25","Arturas Butajevas","F","Fr.","6-10",235,"Klaipeda, Lithuania"]]],["Centers",[["9","Rueben Chinyelu","C","Sr.","6-10",265,"Enugwu-Agidi, Nigeria"],["12","Viktor Mikic","C","Jr.","6-11",260,"Beograd, Serbia"],["13","Jones Lay","C","Fr.","6-11",240,"Tabor City, N.C."]]]]}],"source":"Source: ESPN team roster, read Dec. 17, 12:51 p.m. ET. Heights, weights and classes as ESPN lists them."},"gallery":{"label":"From the Georgia Tech game","note":"Chris Spears, in Orlando on Dec. 12.","credit":"Photos: Chris Spears, GatorBait Media","items":[{"id":"16b519_c98bc4944c3849019aa84f588fc9fe5d","ext":"jpg","width":2000,"height":3000,"alt":"Florida guard Urban Klavzar (No. 7) against Georgia Tech on Dec. 12 in Orlando.","fp":[0.43,0.2],"credit":"Photo: Chris Spears, GatorBait Media","caption":"Florida guard Urban Klavzar (No. 7) against Georgia Tech on Dec. 12 in Orlando."},{"id":"16b519_eccb8fe3460c4c32a4cd294c793bcfca","ext":"jpg","width":2453,"height":3000,"alt":"Florida guard Isaiah Brown (No. 20) battles for position against Georgia Tech on Dec. 12 in Orlando.","fp":[0.6,0.2],"credit":"Photo: Chris Spears, GatorBait Media","caption":"Florida guard Isaiah Brown (No. 20) battles for position against Georgia Tech on Dec. 12 in Orlando."},{"id":"16b519_f80f87cc57174ad68f874af2cdfdf7d7","ext":"jpg","width":3000,"height":2000,"alt":"Florida guard AJ Brown (No. 3) sits courtside during the Georgia Tech game on Dec. 12 in Orlando.","fp":[0.58,0.28],"credit":"Photo: Chris Spears, GatorBait Media","caption":"Florida guard AJ Brown (No. 3) sits courtside during the Georgia Tech game on Dec. 12 in Orlando."}]},"women":{"label":"Women's team","note":"Florida women's basketball, from ESPN. Read Dec. 17, 12:51 p.m. ET.","record":"7-4","lastResult":"W","last":"W 77-52 vs. Bethune-Cookman, Dec. 14","next":[["Thu., Dec. 17","vs. Norfolk State","6 p.m. ET · SECN+"],["Sun., Dec. 20","vs. Charleston Southern","12 p.m. ET · SEC Network"]],"cta":"Read the Bethune-Cookman recap","url":"/post/florida-gators-women-s-basketball-dominates-bethune-cookman-in-77-52-victory","source":"Source: ESPN women's team record and schedule, read Dec. 17, 12:51 p.m. ET. Times Eastern."},"promo":{"top":{"kicker":"Holiday deal","title":"All Access is $49 a year","text":"Through Dec. 31, All Access Annual is $49 and renews at $49 a year until canceled. One per customer.","cta":"Join for $49","url":"/pricing-plans","fine":"If checkout shows $99, enter code MEMBER49 under \"Enter a promo code\" before paying."},"bottom":{"kicker":"Holiday deal ends Dec. 31","title":"Every column, every game week","text":"All Access is $49 a year through Dec. 31, with Franz Beard, Buddy Martin and our staff all season.","cta":"Join for $49","url":"/pricing-plans","fine":"Code MEMBER49 if checkout shows $99. Renews at $49 a year until canceled. One per customer."}},"join":{"gift":{"kicker":"Gift membership","title":"Give a Year of GatorBait, $49","text":"A year of All Access for the Gators fan on your list.","cta":"Give a year","url":"/product-page/give-a-year-of-gatorbait-gift-membership"},"cards":[{"kicker":"The GatorBait Board","title":"Talk Gators with us","text":"The Message Board is where the Gator Nation argues, predicts and reacts.","cta":"Open the Message Board","url":"/group/the-gatorbait-board/discussion"},{"kicker":"Recruiting desk","title":"Recruiting and portal trackers","text":"Commits, targets and the transfer portal, updated by the Recruiting Desk.","cta":"Open the trackers","url":"/gatorbait-media-blogs/categories/gator-recruiting"},{"kicker":"The Buddy Martin Show","title":"Watch and listen","text":"Full episodes, the podcast and live shows.","cta":"Visit the show page","url":"/the-buddy-martin-show"},{"kicker":"YouTube","title":"Subscribe on YouTube","text":"Never miss a live show or a clip.","cta":"Subscribe","url":"https://www.youtube.com/@TheBuddyMartinShow?sub_confirmation=1"},{"kicker":"Shop Gear","title":"Gear up","text":"GatorBait gear from the official store.","cta":"Shop Gear","url":"https://gatorbait2026.itemorder.com/shop/home/"},{"kicker":"Latest edition","title":"See Spot Run, Dec. 16","text":"Our latest PDF edition, 13 pages for members.","cta":"Get the PDF edition","url":"/post/new-edition-gatorbait-magazine"}]},"reference":{"label":"Reference desk","links":[{"label":"All current stories","url":"/gatorbait-media-blogs"},{"label":"The GatorBait Board","url":"/group/the-gatorbait-board/discussion"},{"label":"Official Florida roster","url":"https://floridagators.com/sports/mens-basketball/roster"},{"label":"Florida basketball schedule","url":"https://floridagators.com/sports/mens-basketball/schedule"}],"next":"Next: vs. Grand Canyon, Fri., Dec. 18, 6 p.m. ET, ESPNU."},"pdf":{"url":"/_files/ugd/d3cfa5_ffafe8ee843040dca6dae4fbcbc56dbe.pdf","label":"Download / Print PDF","note":"This issue as a phone-friendly PDF"}};
  var BUILD = "c49ae00e";
  var CREDITS = {"d3cfa5_d0c4fd8ad08c4ec8bd70221064f3bdb8":"Photo courtesy UAA and Hannah White.","d3cfa5_87834ebcaf3f4606a29e8eef62f9aa65":"Photo courtesy TBS.","d3cfa5_c02758730b3941e39694492c7bc555a5":"Graphic: GatorBait Media.","d3cfa5_76a430063f5b40d6a008010165fbe093":"GatorBait Media","d3cfa5_9dbc974303bb4e4080580502a1c6b727":"GatorBait Media","d3cfa5_56a64986c874417c9a8299fae22649ed":"Photo by Chris Spears, GatorBait Media · Faulkner: UAA","d3cfa5_d3190d83cdfc44549b10b6bd025e57a3":"Photo by Chris Spears, GatorBait Media","d3cfa5_2ea58f38e2da4c988ab73065cfe63130":"Photo by Chris Spears, GatorBait Media","d3cfa5_026d2a4d2be04a91b8c32317fed5f623":"Photo by Chris Spears, GatorBait Media","d3cfa5_1043f4b7772245baa5aed5f80c21669a":"Photo by Chris Spears, GatorBait Media","d3cfa5_47123317aa9e4b4e8a5097d8bc81ae0b":"Photo by Chris Spears, GatorBait Media","16b519_a0e407bedc46487ca71033fc8351d0fe":"Photo by Chris Spears, GatorBait Media","d3cfa5_e1f06a6dd4ca414885aafdaf6db6ec35":"Photo: Hannah White / UAA Communications","16b519_00359caad82744778e7c387d8bf98777":"Photo by Chris Spears, GatorBait Media","d3cfa5_49718366a7af45c8b41d687433e56d4f":"GatorBait Media","d3cfa5_881bf92c88194db396e3e532bbfc1144":"GatorBait Media","d3cfa5_a40ca60a9ebd435dafcdbbad7a5368fc":"GatorBait Media","d3cfa5_da6d16c6f8ab464c9f2d7d493bd66050":"Photo: Rachel Rusch/UAA Communications","d3cfa5_c214167d15d845ea95c7c5ddecc196dc":"Photo: UAA","16b519_53d0441a7d5f4c26ac3e9adb3f6e85a0":"Photo by Chris Spears, GatorBait Media","16b519_c07ff77e003342f78fb8b45ff9a084e5":"Photo by Chris Spears, GatorBait Media","d3cfa5_22e0015707214783949e6a1887a9641e":"Photo courtesy UAA and Hannah White.","d3cfa5_d47f942f03dd4051bcf27525bb61e968":"Photo courtesy UAA and Hannah White.","d3cfa5_a0d5a806a0924b1c982fd5b03d39b777":"Photo courtesy UAA and Hannah White.","d3cfa5_2f6744f26b44456cbbff97d6181203eb":"Photo courtesy UAA and Hannah White.","d3cfa5_9757cdda175141a595ad34d51439d9c6":"Photo by Chris Spears, GatorBait Media.","d3cfa5_6537648f5b15470ea4aea6703c77ed59":"Photo courtesy UAA and Hannah White.","d3cfa5_a38ad2951a7848bdb538476b28eb76c2":"Photo courtesy UAA and Hannah White.","d3cfa5_be419eb42b8f4aa883f5596690c79e0c":"Photo courtesy UAA and Hannah White.","a99769_73393b48895d46beb49e488c798b91e3":"Photo courtesy UAA.","d3cfa5_927b7ee1fa71438396dcae09cac639b8":"Graphic: GatorBait Media.","d3cfa5_f51d42eaf631433485fbf86d44f340ef":"Brown photo: Chris Spears, GatorBait Media. Jones/Baugh: UAA and Hannah White. Editorial collage: GatorBait Media.","16b519_3bed0fd607d146ffb23884af421e2eb4":"Photo by Chris Spears, GatorBait Media.","16b519_e1f8990a67f049c68d5b4da1e5fd17e9":"Archive photo by Chris Spears, GatorBait Media.","d3cfa5_712da939ff25435886f64d82c25674a7":"Artwork supplied by GatorBait Media.","16b519_d03e2d3ca3b34a9f863a7e55157ec1d1":"Archive photo by Chris Spears, GatorBait Media.","ae876a_cf34c8f5b06e48e29de7f39f76ed6b21":"Photo by Chris Spears, GatorBait Media.","d3cfa5_b7691153bc7f4b839d14e02d47a22c9d":"Photo by Chris Spears, GatorBait Media.","d3cfa5_4b7988a0bd9c44bf9ed3765aac05f5c1":"Photo by Chris Spears, GatorBait Media.","d3cfa5_e0ca5a0e7f14497998f30fde911a7f34":"Photo by Chris Spears, GatorBait Media.","d3cfa5_8d0397e1196a48089a3084f1a003b292":"Illustration: GatorBait Media (AI-assisted).","d3cfa5_855dd60738654761930f7c15196fb74e":"Photo by Chris Spears, GatorBait Media.","d3cfa5_1578415e2450441faa3777c215803eb6":"Photo by Chris Spears, GatorBait Media.","16b519_d327d7c93d0d40f1aa39061be070878c":"Photo by Chris Spears, GatorBait Media.","ae876a_e84bc8e610dc4995b7cfcc1cd43a4ba2":"Photo by Zooey.","16b519_be58f30318924145beef95bc145a87c5":"Photo by Chris Spears, GatorBait Media."};
/* GatorBait Capture 2026: "Get GatorBait Magazine free" signup for story pages and the homepage hub.
 * One component, four placements, each tagged with its source:
 *   home           the hub module the Front Page renderer paints (front-page.js calls GBM_CAPTURE.html('home'));
 *   story-inline   retired Oct. 2, 2026 (mid-article card removed at Brenden's request);
 *   story-end      folded into the Story Kit's "Keep up with the Gators" block;
 *   story-slideup  a small bar that slides up on /post/ pages after 50% scroll or 45 s.
 * Where a signup goes: the site's existing Wix form "GatorBait Email List" (6babfee8-...), which already holds the
 * email field, the unchecked CONTACTS_SUBSCRIBE consent box with DOUBLE_CONFIRMATION, and the user automation that
 * adds the list's audience labels. The browser mints an anonymous visitor token from the site's headless OAuth
 * client (POST https://www.wixapis.com/oauth2/token, grantType "anonymous"; a client ID is public, no secret) and
 * calls Wix Forms' Create Submission (POST /form-submission-service/v4/submissions) as that visitor. Wix then sends
 * its own confirmation email; nobody is subscribed until they click it. Evidence: deploy/capture-2026/README.md.
 * Consent: the checkbox starts unchecked and nothing is sent until the reader checks it; the submission carries
 * subscribe_gatorbait: true only because the reader said yes. A hidden honeypot drops bot fills without a request.
 * Source tagging: every submission tries to carry signup_source (home | story-inline | story-end | story-slideup).
 * Until that hidden field exists on the form, Wix rejects the key as UNKNOWN_VALUE_ERROR and the module resends
 * once without it (and remembers that for the page view). A "gbm:capture" DOM event and a dataLayer push (when a
 * dataLayer exists) record source and outcome either way.
 * Memory (localStorage, every access in try/catch): gbm-capture-joined (submission accepted here, confirmation unverified: no slide-up, no story cards,
 * the home module keeps its confirmation reminder) and gbm-capture-dismissed (slide-up closed: quiet for 14 days).
 * The slide-up never covers the Share sheet (#gbm-share.on): it sits below it and steps aside while the sheet is open.
 * Test hooks: window.__GBM_CAPTURE_CFG__ {clientId, formId, sourceField, delayMs} overrides the defaults;
 * window.GBM_CAPTURE exposes {version, html(source), mountStory(ctx), state()}. Nothing here edits a Wix page. */
(function () {
  'use strict';
  if (window.GBM_CAPTURE) return;
  var VERSION = 'capture-2026.1';
  var SITE = 'https://www.gatorbaitmedia.com';
  var API = 'https://www.wixapis.com';
  var seed = window.__GBM_CAPTURE_CFG__ || {};
  var CFG = {
    clientId: seed.clientId || '1565816d-bbbc-45c1-b82a-31f10d3e2c71', // headless OAuth client on site 18fb3a4e (public ID)
    formId: seed.formId || '6babfee8-147f-428a-9e14-6b72f6225835', // "GatorBait Email List", double opt-in
    emailField: 'email_gatorbait', consentField: 'subscribe_gatorbait',
    sourceField: seed.sourceField === undefined ? 'signup_source' : seed.sourceField,
    delayMs: Number(seed.delayMs) > 0 ? Number(seed.delayMs) : 45000,
    quietDays: 14,
  };
  var PRIVACY = SITE + '/policies';
  var K_JOINED = 'gbm-capture-joined', K_DISMISSED = 'gbm-capture-dismissed', K_TOKEN = 'gbm-capture-token';
  function now() { return Date.now(); } // real clock on purpose: the 45 s timer and the 14-day memory follow the reader, not a test's pinned date
  function get(store, k) { try { return window[store].getItem(k); } catch (_) { return null; } }
  function put(store, k, v) { try { window[store].setItem(k, v); } catch (_) {} }
  function joined() { return !!get('localStorage', K_JOINED); }
  function quiet() { var t = Number(get('localStorage', K_DISMISSED)); return Number.isFinite(t) && t > 0 && now() - t < CFG.quietDays * 864e5; }
  function onPost() { return String(location.pathname).indexOf('/post/') === 0; }

  // Barlow only; navy #0021a5, orange #fa4616. The :is(#gbm-live,html) prefix carries an id's weight so the homepage's
  // #gbm-live.fp26 heading and link rules never restyle the card, and it still matches on story pages.
  var P = ':is(#gbm-live,html) ';
  var CSS = [
    P + '.gbc{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;contain:inline-size;margin:24px 0;padding:18px 16px 16px;border-radius:12px;background:#0021a5;color:#fff;text-align:left;direction:ltr;font:500 16px/1.4 "Barlow",sans-serif;border-top:6px solid #fa4616}',
    P + '.gbc *{box-sizing:border-box}' + P + '.gbc input,' + P + '.gbc button{font-family:"Barlow",sans-serif}',
    P + '.gbc .gbc-k{display:block;margin:0 0 6px;padding:0;border:0;font:800 12px/1 "Barlow Condensed","Barlow",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ffb27a!important}',
    P + '.gbc .gbc-h{margin:0 0 6px;padding:0;border:0;font:800 26px/1.05 "Barlow Condensed","Barlow",sans-serif;letter-spacing:.01em;text-transform:none;color:#fff!important;overflow-wrap:break-word}',
    P + '.gbc .gbc-v{margin:0 0 12px;padding:0;font:500 16px/1.4 "Barlow",sans-serif;color:#e8ecf8!important}',
    P + '.gbc form{margin:0;padding:0}',
    P + '.gbc .gbc-l{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    P + '.gbc .gbc-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}',
    P + '.gbc input[type=email]{flex:1 1 180px;min-width:0;width:100%;height:48px;margin:0;padding:0 12px;border:2px solid #fff;border-radius:8px;background:#fff;color:#0b1a44;font:500 17px/1 "Barlow",sans-serif}',
    P + '.gbc input[type=email]:focus{outline:3px solid #fa4616;outline-offset:1px}',
    P + '.gbc .gbc-b{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:48px;margin:0;padding:0 18px;border:0;border-radius:8px;background:#fa4616;color:#fff;font:800 17px/1 "Barlow Condensed","Barlow",sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;white-space:nowrap}',
    P + '.gbc .gbc-b:hover,' + P + '.gbc .gbc-b:focus-visible{background:#fff;color:#0021a5;outline:2px solid #fa4616;outline-offset:2px}',
    P + '.gbc .gbc-b[disabled]{opacity:.7;cursor:progress}',
    P + '.gbc .gbc-c{display:flex;align-items:flex-start;gap:10px;min-height:44px;margin:0 0 6px;padding:2px 0;font:500 15px/1.35 "Barlow",sans-serif;color:#fff!important;cursor:pointer}',
    P + '.gbc .gbc-c input{flex:0 0 auto;width:22px;height:22px;margin:0;accent-color:#fa4616;cursor:pointer}',
    P + '.gbc .gbc-p{margin:0;padding:0;font:500 13px/1.4 "Barlow",sans-serif;color:#c9d3ee!important}',
    P + '.gbc a,' + P + '.gbc a:visited{color:#fff;text-decoration:underline;text-decoration-color:#fa4616;text-underline-offset:2px}',
    P + '.gbc .gbc-m{margin:8px 0 0;padding:0;font:700 15px/1.35 "Barlow",sans-serif;color:#fff}.gbc .gbc-m:empty{display:none}',
    P + '.gbc .gbc-m[data-tone=err]{color:#ffd2c2}',
    P + '.gbc .gbc-hp{display:none}',
    P + '.gbc[data-state=done] .gbc-f>:not(.gbc-m){display:none}' + P + '.gbc[data-state=done] .gbc-m{margin:0;font:700 17px/1.35 "Barlow",sans-serif}',
    P + '.gbc.gbc-joined{padding:14px 16px}' + P + '.gbc.gbc-joined .gbc-h{font-size:22px;margin:0}',
    // Homepage hub: right under the show on phones, a full row under it on tablets, and on desktop the old email
    // module's slot (last in the grid, columns 10-12 beside the Magazine), so no other module moves.
    '#gbm-live.fp26 .fp-hub-grid>.fp-mod-capture{margin:0;border-radius:0}',
    '@media(min-width:600px){#gbm-live.fp26 .fp-hub-grid>.fp-mod-capture{grid-column:1/-1}}',
    '@media(min-width:821px){#gbm-live.fp26 .fp-hub-grid>.fp-mod-capture{grid-column:10/13;order:1}}',
    // Slide-up bar: fixed, transform-only (no layout shift), under the Share sheet's layers (9998/9999).
    '#gbc-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:flex;justify-content:center;padding:0 8px calc(8px + env(safe-area-inset-bottom));pointer-events:none;transform:translateY(110%);transition:transform .3s ease;visibility:hidden}',
    '#gbc-bar.on{transform:none;visibility:visible}#gbc-bar.aside{transform:translateY(110%);visibility:hidden}',
    '#gbc-bar .gbc{pointer-events:auto;position:relative;max-width:560px;margin:0;padding:12px 12px 10px;border-top-width:4px;box-shadow:0 -6px 24px rgba(3,8,24,.35)}',
    '#gbc-bar .gbc .gbc-k{display:none}#gbc-bar .gbc .gbc-h{font-size:22px;margin:0 0 2px;padding-right:44px}#gbc-bar .gbc .gbc-v{font-size:14px;margin:0 0 8px;padding-right:44px}',
    '#gbc-bar .gbc .gbc-row{flex-wrap:nowrap;margin:0 0 6px}#gbc-bar .gbc input[type=email]{flex:1 1 120px;height:44px}#gbc-bar .gbc .gbc-b{min-height:44px;padding:0 14px;font-size:16px}',
    '#gbc-bar .gbc .gbc-c{font-size:14px;margin:0 0 2px;min-height:40px}#gbc-bar .gbc .gbc-c input{width:20px;height:20px}#gbc-bar .gbc .gbc-p{font-size:12px}',
    '#gbc-bar .gbc-x{position:absolute;top:4px;right:4px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:8px;background:transparent;color:#fff;font:700 26px/1 "Barlow",sans-serif;cursor:pointer}',
    '#gbc-bar .gbc-x:focus-visible,#gbc-bar .gbc-x:hover{outline:2px solid #fa4616;background:rgba(255,255,255,.12)}',
    '@media(prefers-reduced-motion:reduce){#gbc-bar{transition:none}}',
  ].join('');
  function css() {
    if (document.getElementById('gbm-capture-css')) return;
    var s = document.createElement('style'); s.id = 'gbm-capture-css'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------- The component ---------- */
  var COPY = {
    kicker: 'Free · GatorBait Magazine',
    head: 'Get GatorBait Magazine free',
    value: "Buddy Martin's columns, the game-week package and Chris Spears' photos in your inbox. One email a day at most.",
    consent: 'Yes, email me GatorBait Magazine and GatorBait Media news about the Florida Gators. I can unsubscribe anytime.',
    fine: "We'll email you a link to confirm.",
    button: 'Sign up free',
    sending: 'Signing you up…',
    done: 'Almost done: check your inbox for an email from GatorBait Media and tap the link to confirm.',
    badEmail: 'Enter a valid email address.',
    noConsent: 'Check the box to say yes to GatorBait emails.',
    failed: "That didn't go through. Try again in a minute.",
    joined: "Thanks for signing up",
    joinedLine: 'If you haven’t confirmed your email yet, open our confirmation message and tap the link. Already confirmed? Watch your inbox for the next issue.',
  };
  // Bot/SEO spam patterns detected in Oct 1-6 registrations.
  var SPAM_KEYWORDS = /viagra|casino|crypto|pharmacy|cialis|poker|betting|loans?|pills?|xyz|xxx|forex|seo|backlink|lens|cheap|discount|generic|adult|adult\s*content|dating|escort|hemp|cbd|bitcoin|ethereum|nft|dropship|affiliate|mlm|weight.?loss|diet.?pills?/i;
  var SPAM_PATTERNS = {
    excessiveDots: /(\.\w+){3,}/,            // 3+ dot-separated segments
    excessiveNumbers: /\d{5,}/,              // 5+ consecutive digits
    suspiciousChars: /[_+-]{2,}/,            // 2+ repeated special chars
  };
  var SOURCES = { home: 1, 'story-inline': 1, 'story-end': 1, 'story-slideup': 1 };
  function html(source, opts) {
    css();
    source = SOURCES[source] ? source : 'home';
    var home = source === 'home', tag = home ? 'section' : 'aside', o = opts || {};
    var cls = 'gbc' + (home ? ' fp-mod-capture' : '') + (o.extra ? ' ' + o.extra : '');
    var attrs = ' data-gbm-capture="' + source + '"' + (home ? '' : ' data-story-kit="capture"') + ' aria-label="GatorBait Magazine signup"';
    if (home && joined()) return '<' + tag + ' class="' + cls + ' gbc-joined"' + attrs + ' data-state="joined"><p class="gbc-k">' + COPY.kicker + '</p><h2 class="gbc-h">' + COPY.joined + '</h2><p class="gbc-v" style="margin:6px 0 0">' + COPY.joinedLine + '</p></' + tag + '>';
    var id = 'gbc-' + source;
    return '<' + tag + ' class="' + cls + '"' + attrs + ' data-state="ready">' + (o.close ? '<button type="button" class="gbc-x" aria-label="Close">×</button>' : '') +
      '<p class="gbc-k">' + COPY.kicker + '</p><' + (home ? 'h2' : 'h3') + ' class="gbc-h">' + COPY.head + '</' + (home ? 'h2' : 'h3') + '>' +
      '<p class="gbc-v">' + (o.short ? 'Buddy Martin, the game-week package, Chris Spears’ photos. One email a day at most.' : COPY.value) + '</p>' +
      '<form class="gbc-f" novalidate><label class="gbc-l" for="' + id + '-e">Email address</label>' +
      '<div class="gbc-row"><input type="email" id="' + id + '-e" name="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" required><button class="gbc-b" type="submit">' + COPY.button + '</button></div>' +
      '<label class="gbc-c"><input type="checkbox" name="consent" value="yes"><span>' + COPY.consent + '</span></label>' +
      '<div class="gbc-hp" aria-hidden="true"><label>Company<input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="gbc-p">' + COPY.fine + ' <a href="' + PRIVACY + '">Privacy policy</a></p>' +
      '<p class="gbc-m" role="status" aria-live="polite"></p></form></' + tag + '>';
  }
  function node(source, opts) { var t = document.createElement('div'); t.innerHTML = html(source, opts); return t.firstChild; }

  /* ---------- Submitting: visitor token, then Create Submission ---------- */
  var sourceFieldOk = true, busy = false;
  function token() {
    try { var c = JSON.parse(get('sessionStorage', K_TOKEN) || 'null'); if (c && c.t && c.x > Date.now() + 60000) return Promise.resolve(c.t); } catch (_) {}
    return fetch(API + '/oauth2/token', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: CFG.clientId, grantType: 'anonymous' }) })
      .then(function (r) { if (!r.ok) throw new Error('token ' + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.access_token) throw new Error('token'); put('sessionStorage', K_TOKEN, JSON.stringify({ t: j.access_token, x: Date.now() + (Number(j.expires_in) || 14400) * 1000 })); return j.access_token; });
  }
  function submitOnce(tok, email, source, withSource) {
    var values = {}; values[CFG.emailField] = email; values[CFG.consentField] = true;
    if (withSource && CFG.sourceField) values[CFG.sourceField] = source;
    return fetch(API + '/form-submission-service/v4/submissions', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Authorization: tok }, body: JSON.stringify({ submission: { formId: CFG.formId, submissions: values } }) })
      .then(function (r) { return r.text().then(function (t) { return { ok: r.ok, status: r.status, text: t }; }); });
  }
  function submit(email, source) {
    return token().then(function (tok) {
      var tagged = sourceFieldOk && !!CFG.sourceField;
      return submitOnce(tok, email, source, tagged).then(function (res) {
        // The form has no signup_source field yet: Wix names the stray key; resend once without it.
        if (!res.ok && tagged && /UNKNOWN_VALUE_ERROR|signup_source/.test(res.text) && res.status < 500) { sourceFieldOk = false; return submitOnce(tok, email, source, false).then(function (r2) { r2.tagged = false; return r2; }); }
        if (!res.ok && res.status === 401) { put('sessionStorage', K_TOKEN, ''); }
        res.tagged = tagged; return res;
      });
    });
  }
  function report(source, outcome, tagged) {
    var detail = { source: source, outcome: outcome, tagged: !!tagged, version: VERSION };
    try { document.dispatchEvent(new CustomEvent('gbm:capture', { detail: detail })); } catch (_) {}
    try { if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: 'gbm_capture', gbm_capture_source: source, gbm_capture_outcome: outcome }); } catch (_) {}
  }
  // Probe (never creates a contact): a page opened with ?gbm_capture=probe mints a visitor token and sends an empty
  // submission (no email, no consent). Wix validates only after CORS and the token pass, so a 400 here proves the
  // path works end to end without a contact. The result lands on <html data-gbm-capture-probe> for live shots.
  if (/[?&]gbm_capture=probe(&|$)/.test(location.search)) {
    token().then(function (tok) {
      return fetch(API + '/form-submission-service/v4/submissions', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Authorization: tok }, body: JSON.stringify({ submission: { formId: CFG.formId, submissions: {} } }) })
        .then(function (r) { return r.text().then(function (t) { return { token: true, status: r.status, text: t.slice(0, 220) }; }); });
    }).catch(function (e) { return { token: false, error: String(e).slice(0, 140) }; })
      .then(function (res) { document.documentElement.setAttribute('data-gbm-capture-probe', JSON.stringify(res)); });
  }
  function say(box, text, tone) { var m = box.querySelector('.gbc-m'); if (m) { m.textContent = text; if (tone) m.setAttribute('data-tone', tone); else m.removeAttribute('data-tone'); } }
  function isSpamEmail(email) {
    if (SPAM_KEYWORDS.test(email)) return true;
    for (var pattern in SPAM_PATTERNS) {
      if (SPAM_PATTERNS[pattern].test(email)) return true;
    }
    return false;
  }
  function onSubmit(ev) {
    var form = ev.target, box = form && form.closest && form.closest('[data-gbm-capture]');
    if (!box || !form.classList.contains('gbc-f')) return;
    ev.preventDefault();
    if (busy || box.getAttribute('data-state') === 'done') return;
    var source = box.getAttribute('data-gbm-capture'), email = String(form.email.value || '').trim(), hp = form.company && form.company.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) { say(box, COPY.badEmail, 'err'); form.email.focus(); return; }
    if (isSpamEmail(email)) { say(box, COPY.badEmail, 'err'); form.email.focus(); return; }
    if (!form.consent.checked) { say(box, COPY.noConsent, 'err'); form.consent.focus(); return; }
    if (hp) { box.setAttribute('data-state', 'done'); say(box, COPY.done); return; } // bot fill: no request
    busy = true; box.setAttribute('data-state', 'sending'); say(box, COPY.sending);
    var btn = form.querySelector('.gbc-b'); if (btn) btn.disabled = true;
    submit(email, source).then(function (res) {
      busy = false; if (btn) btn.disabled = false;
      if (!res.ok) throw new Error('submission ' + res.status);
      put('localStorage', K_JOINED, String(now()));
      box.setAttribute('data-state', 'done'); say(box, COPY.done);
      report(source, 'submitted', res.tagged);
      if (box.closest('#gbc-bar')) setTimeout(function () { hideBar(false); }, 6000); else hideBar(false);
      // Other story cards on the page step back once the reader is signed up (the one that took the email stays).
      [].slice.call(document.querySelectorAll('[data-gbm-capture]')).forEach(function (o) { if (o !== box && o.getAttribute('data-gbm-capture') !== 'home' && !o.closest('#gbc-bar')) o.hidden = true; });
    }).catch(function () {
      busy = false; if (btn) btn.disabled = false;
      box.setAttribute('data-state', 'ready'); say(box, COPY.failed, 'err');
      report(source, 'failed', false);
    });
  }

  /* ---------- Story pages: inline card after the 4th prose paragraph, and inside "Keep up with the Gators" ---------- */
  function mountStory(ctx) {
    if (!onPost() || joined() || !ctx || !ctx.body) return;
    css();
    // No mid-article card (Brenden, Oct. 2: hard to read mid-story; keep the slide-up bar and the end card).
    var more = ctx.more || document.querySelector('[data-story-kit="more"]');
    if (more && !more.querySelector('[data-gbm-capture="story-end"]')) more.appendChild(node('story-end', { extra: 'gbc-end' }));
    watchBar();
  }

  /* ---------- Slide-up bar (story pages) ---------- */
  var t0 = now(), barShown = false, barTimer = 0;
  function shareOpen() { var s = document.getElementById('gbm-share'); return !!(s && s.classList.contains('on')); }
  function cardInView() {
    return [].slice.call(document.querySelectorAll('[data-gbm-capture="story-inline"],[data-gbm-capture="story-end"]')).some(function (c) {
      var b = c.getBoundingClientRect(); return !c.hidden && b.height && b.bottom > 0 && b.top < innerHeight;
    }) || (document.activeElement && document.activeElement.closest && !!document.activeElement.closest('[data-gbm-capture]:not(#gbc-bar *)'));
  }
  function scrolled() { var h = document.documentElement.scrollHeight - innerHeight; return h > 0 && scrollY / h >= 0.5; }
  function bar() { return document.getElementById('gbc-bar'); }
  function hideBar(remember) {
    var b = bar(); if (!b) return;
    b.classList.remove('on');
    if (remember) put('localStorage', K_DISMISSED, String(now()));
  }
  function showBar() {
    if (barShown) return; barShown = true; css();
    var b = document.createElement('div'); b.id = 'gbc-bar';
    b.innerHTML = html('story-slideup', { close: true, short: true });
    document.body.appendChild(b);
    b.querySelector('.gbc-x').addEventListener('click', function () { hideBar(true); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (!shareOpen()) b.classList.add('on'); }); });
    report('story-slideup', 'shown', false);
  }
  function tick() {
    if (!onPost()) return;
    var b = bar();
    // Once up, the bar steps aside for the Share sheet and while a signup card is on screen (never two forms in view).
    if (b) { var inBar = document.activeElement && b.contains(document.activeElement); b.classList.toggle('aside', shareOpen() || (!inBar && cardInView())); if (!b.isConnected) document.body.appendChild(b); return; }
    if (barShown || joined() || quiet() || shareOpen() || cardInView()) return;
    if (scrolled() || now() - t0 >= CFG.delayMs) showBar();
  }
  function watchBar() {
    if (barTimer) return;
    barTimer = setInterval(tick, 1000);
    addEventListener('scroll', function () { tick(); }, { passive: true });
    document.addEventListener('keydown', function (e) { var b = bar(); if (e.key === 'Escape' && b && b.classList.contains('on') && !b.classList.contains('aside') && !shareOpen()) hideBar(true); });
  }

  document.addEventListener('submit', onSubmit, true);
  window.GBM_CAPTURE = {
    version: VERSION, html: html, mountStory: mountStory,
    state: function () { return { joined: joined(), quiet: quiet(), barShown: barShown, sourceFieldOk: sourceFieldOk, cfg: { clientId: CFG.clientId, formId: CFG.formId, sourceField: CFG.sourceField, delayMs: CFG.delayMs } }; },
  };
  if (onPost()) watchBar();
})();

;  /* Runtime for GatorBait Magazine 2026: the weekly web issue on /magazine. CSS, ISSUE and BUILD are injected by
   * sports-live/build-magazine.mjs. Contract: one root #gbm-magazine-page.mz26, mounted on /magazine only and removed on
   * every other route (popstate / gbmroutechange, like the urban embed it replaces); html.gbm-magazine-live while mounted,
   * which is the class the loader and the old embed hide the native page by; window.__GBM_MAG26__ {sync, ready, build};
   * window.__GBM_MAG_EDITION__ + the gbm:magazine-edition event kept from the urban embed for anything that still reads
   * the lead. The renderer prints only what the issue JSON holds: a missing, empty or pending slot renders nothing, and
   * no line of copy, label or number comes from this file. */
  var VERSION = 'magazine-2026.1';
  var SITE = 'https://www.gatorbaitmedia.com';
  var MEDIA = 'https://static.wixstatic.com/media/';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Barlow+Condensed:wght@600;700;800&display=swap';
  var doc = document.documentElement;
  if (window.__GBM_MAG26__) { window.__GBM_MAG26__.sync(); return; }

  function onRoute() { return window.__GBM_MAG_PREVIEW__ === true || window.__GBM_MAG_EMBED__ === true || /^\/magazine\/?$/.test(location.pathname || ''); } // __GBM_MAG_PREVIEW__: repo preview page only (deploy/covers/pregame-preview.html), never set on the site
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function text(v, max) { return v == null || typeof v === 'object' ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, max || 400); }
  function num(v) { return typeof v === 'number' && Number.isFinite(v) ? v : null; }
  function list(v, max) { return Array.isArray(v) ? v.filter(function (x) { return x != null; }).slice(0, max || 24) : []; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : null; }
  // Links: our own site only, kept site-relative so one canonical /post/ URL is one href everywhere.
  function safeUrl(value) {
    try {
      var u = new URL(String(value || ''), SITE);
      if (u.protocol !== 'https:' || u.username || u.password) return '';
      return /^(www\.)?gatorbaitmedia\.com$/.test(u.hostname) ? u.pathname + u.search + u.hash : '';
    } catch (_) { return ''; }
  }

  /* ---------- Images: Wix cuts, contain (never crop), srcset ----------
   * An image is {id, ext, width, height, alt, credit} (id = Wix media id without ~mv2) or a full static.wixstatic.com URL.
   * Every cut asks Wix to fit the photo in a box of its own ratio and pick the encoding (enc_auto). */
  function media(img) {
    if (typeof img === 'string') { var m = /^https:\/\/static\.wixstatic\.com\/media\/([0-9a-f]+_[0-9a-f]{32}~mv2\.(?:jpe?g|png|webp|avif))(?:[\/?#].*)?$/i.exec(img); return m ? m[1] : ''; }
    var o = obj(img); if (!o) return '';
    var id = text(o.id, 80), ext = (text(o.ext, 5) || 'jpg').toLowerCase();
    return /^[0-9a-f]+_[0-9a-f]{32}$/.test(id) && /^(jpe?g|png|webp|avif)$/.test(ext) ? id + '~mv2.' + ext : '';
  }
  function cut(file, w, h) { return MEDIA + file + '/v1/fit/w_' + w + ',h_' + h + ',al_c,q_80,enc_auto/gatorbait.jpg'; }
  function picture(img, o) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || o.w || 1600, H = num(img.height) || o.h || 900, r = H / W;
    var widths = [480, 800, 1200, 1600, 2400].filter(function (x) { return x <= Math.max(W, 480); });
    var main = o.main || 1200, set = widths.map(function (x) { return cut(file, x, Math.round(x * r)) + ' ' + x + 'w'; }).join(', ');
    return '<img src="' + esc(cut(file, Math.min(main, W), Math.round(Math.min(main, W) * r))) + '" srcset="' + esc(set) + '" sizes="' + esc(o.sizes || '(max-width: 820px) 100vw, 60vw') + '" alt="' + esc(text(img.alt, 200)) + '" width="' + W + '" height="' + H + '" loading="' + (o.eager ? 'eager' : 'lazy') + '" decoding="async"' + (o.eager ? ' fetchpriority="high"' : '') + '>';
  }
  function frame(img, o) {
    var pic = picture(img, o || {}); if (!pic) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900;
    return '<span class="mz-frame" style="aspect-ratio:' + W + '/' + H + '">' + pic + '</span>';
  }
  function credit(img) { var c = img && text(img.credit, 160); return c ? '<p class="mz-cr">' + esc(c) + '</p>' : ''; }
  function fonts() {
    if (!document.getElementById('gbm-mag26-fonts') && !document.querySelector('link[rel="stylesheet"][href*="Barlow+Condensed"]')) {
      var l = document.createElement('link'); l.id = 'gbm-mag26-fonts'; l.rel = 'stylesheet'; l.href = FONTS; document.head.appendChild(l);
    }
  }
  function styles() {
    if (document.getElementById('gbm-mag26-css')) return;
    var s = document.createElement('style'); s.id = 'gbm-mag26-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* ---------- Sections. Each returns '' when its data is missing, empty or pending. ---------- */
  function sectionHead(id, label, note) { return label ? '<div class="mz-sec-h"><h2 id="' + id + '-title">' + esc(label) + '</h2>' + (note ? '<p>' + esc(note) + '</p>' : '') + '</div>' : ''; }
  function source(s) { s = text(s, 60); return s ? '<small class="mz-src">' + esc(s) + '</small>' : ''; }

  function head(D) {
    var I = obj(D.issue) || {}, M = obj(D.masthead) || {};
    // The masthead is a logo file, used as given (no re-cut): a plain static.wixstatic.com media URL or an {id, ext} like any photo.
    var mast = typeof M.image === 'string' && /^https:\/\/static\.wixstatic\.com\/media\/[0-9a-f]+_[0-9a-f]{32}~mv2\.(?:webp|png|jpe?g)$/i.test(M.image) ? M.image : media(M.image) ? MEDIA + media(M.image) : '';
    var top = text(I.tagline, 120), num = text(I.number, 40), name = text(I.name, 120), date = text(I.date, 60), week = text(I.week, 120);
    if (!mast && !name && !date) return '';
    return '<header class="mz-head">' + (top || num ? '<div class="mz-head-top"><span>' + esc(top) + '</span><span>' + esc(num) + '</span></div>' : '') +
      '<div class="mz-mast"><b>Magazine</b></div>' +
      (name || date || week ? '<p class="mz-issue">' + [name, date].filter(Boolean).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + (week ? '<span class="mz-week">' + esc(week) + '</span>' : '') + '</p>' : '') + '</header>';
  }
  function cover(D, L) {
    var C = obj(D.cover); if (!C || C.pending) return '';
    var url = safeUrl(C.url), hl = text(C.headline, 200); if (!url || !hl) return '';
    var fig = frame(C.image, { eager: true, main: 1600, sizes: '(max-width: 820px) 100vw, 700px' });
    return '<section class="mz-cover" id="mz-cover" data-mz="cover" aria-labelledby="mz-cover-h">' +
      (fig ? '<div class="mz-cover-fig"><a href="' + esc(url) + '" tabindex="-1" aria-hidden="true">' + fig + '</a>' + credit(C.image) + '</div>' : '') +
      '<div class="mz-cover-type">' + (text(C.kicker, 80) ? '<span class="mz-kick">' + esc(text(C.kicker, 80)) + '</span>' : '') +
      '<h1 id="mz-cover-h"><a href="' + esc(url) + '">' + esc(hl) + '</a></h1>' +
      (text(C.dek, 600) ? '<p class="mz-dek">' + esc(text(C.dek, 600)) + '</p>' : '') + (text(C.byline, 80) ? '<p class="mz-by">' + esc(text(C.byline, 80)) + '</p>' : '') +
      (text(L.read, 40) ? '<a class="mz-btn" href="' + esc(url) + '">' + esc(text(L.read, 40)) + '</a>' : '') + '</div></section>';
  }
  function contents(items, L) {
    if (!items.length || !text(L.contents, 40)) return '';
    return '<nav class="mz-toc" id="mz-contents" data-mz="contents" aria-label="' + esc(text(L.contents, 40)) + '"><span class="mz-kick">' + esc(text(L.contents, 40)) + '</span><ol>' +
      items.map(function (s, i) { return '<li><a href="#' + s.id + '"><b aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</b><span><small>' + esc(s.label) + '</small>' + esc(s.note) + '</span></a></li>'; }).join('') + '</ol></nav>';
  }
  function columns(D, L) {
    var C = obj(D.columns), items = C ? list(C.items, 4).map(function (c) {
      c = obj(c); if (!c || c.pending) return null;
      var url = safeUrl(c.url), hl = text(c.headline, 200); return url && hl ? { url: url, hl: hl, who: text(c.columnist, 60), ex: text(c.excerpt, 400), image: obj(c.image) } : null;
    }).filter(Boolean) : [];
    if (items.length < 1) return null;
    return { note: items.map(function (c) { return c.who; }).filter(Boolean).join(' · '), html: '<section class="mz-sec" id="mz-columns" data-mz="columns" aria-labelledby="mz-columns-title">' + sectionHead('mz-columns', text(C.label, 60), text(C.note, 200)) +
      '<div class="mz-cols">' + items.map(function (c) {
        return '<a class="mz-col" href="' + esc(c.url) + '">' + (c.image ? frame(c.image, { main: 800, sizes: '(max-width: 599px) 100vw, (max-width: 1099px) 50vw, 25vw' }) : '') +
          (c.who ? '<span class="mz-who">' + esc(c.who) + '</span>' : '') + '<h3>' + esc(c.hl) + '</h3>' + (c.ex ? '<p>' + esc(c.ex) + '</p>' : '') + (c.image && text(c.image.credit, 160) ? '<span class="mz-cr">' + esc(text(c.image.credit, 160)) + '</span>' : '') +
          (text(L.readColumn, 40) ? '<span class="mz-more">' + esc(text(L.readColumn, 40)) + '</span>' : '') + '</a>';
      }).join('') + '</div></section>' };
  }
  function feature(D, L) {
    var F = obj(D.feature); if (!F || F.pending) return null;
    var url = safeUrl(F.url), hl = text(F.headline, 200); if (!url || !hl) return null;
    var fig = frame(F.image, { main: 1200, sizes: '(max-width: 599px) 100vw, 50vw' });
    return { note: hl, html: '<section class="mz-sec" id="mz-feature" data-mz="feature" aria-labelledby="mz-feature-title">' + sectionHead('mz-feature', text(F.label, 60), text(F.note, 200)) +
      '<div class="mz-feat">' + (fig ? '<div class="mz-feat-fig"><a href="' + esc(url) + '" tabindex="-1" aria-hidden="true">' + fig + '</a>' + credit(F.image) + '</div>' : '') +
      '<div class="mz-feat-type">' + (text(F.kicker, 80) ? '<span class="mz-kick">' + esc(text(F.kicker, 80)) + '</span>' : '') + '<h3><a href="' + esc(url) + '">' + esc(hl) + '</a></h3>' +
      (text(F.dek, 600) ? '<p class="mz-dek">' + esc(text(F.dek, 600)) + '</p>' : '') + (text(F.byline, 80) ? '<p class="mz-by">' + esc(text(F.byline, 80)) + '</p>' : '') +
      (text(L.read, 40) ? '<a class="mz-btn" href="' + esc(url) + '">' + esc(text(L.read, 40)) + '</a>' : '') + '</div></div></section>' };
  }
  function pregame(D) {
    var P = obj(D.pregame); if (!P || P.pending) return null;
    var teams = list(P.teams, 2).map(obj).filter(function (t) { return t && text(t.name, 40); });
    var when = obj(P.when) || {}, whenParts = [text(when.kickoff, 60), text(when.tv, 40), text(when.venue, 120)].filter(Boolean);
    var series = text(P.series, 400), keys = list(P.keys, 6).map(function (k) { return text(k, 300); }).filter(Boolean);
    var pv = obj(P.preview), pvUrl = pv ? safeUrl(pv.url) : '', pvTitle = pv ? text(pv.title, 200) : '';
    var matchup = text(P.matchup, 120);
    if (!matchup && teams.length < 2 && !whenParts.length && !pvUrl) return null;
    return { note: matchup || whenParts[0] || pvTitle, html: '<section class="mz-sec" id="mz-pregame" data-mz="pregame" aria-labelledby="mz-pregame-title">' + sectionHead('mz-pregame', text(P.label, 60), text(P.note, 200)) +
      '<div class="mz-pre">' + (matchup ? '<span class="mz-kick">' + esc(matchup) + '</span>' : '') +
      (teams.length === 2 ? '<div class="mz-pre-match"><div class="mz-pre-team"><b>' + esc(text(teams[0].name, 40)) + '</b>' + (text(teams[0].line, 80) ? '<small>' + esc(text(teams[0].line, 80)) + '</small>' : '') + '</div>' + (text(P.separator, 6) ? '<span class="mz-pre-at">' + esc(text(P.separator, 6)) + '</span>' : '<span></span>') + '<div class="mz-pre-team"><b>' + esc(text(teams[1].name, 40)) + '</b>' + (text(teams[1].line, 80) ? '<small>' + esc(text(teams[1].line, 80)) + '</small>' : '') + '</div></div>' : '') +
      (whenParts.length ? '<p class="mz-pre-when">' + whenParts.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</p>' : '') +
      (series ? '<p class="mz-pre-series">' + esc(series) + '</p>' : '') +
      (keys.length ? (text(P.keysLabel, 60) ? '<h4>' + esc(text(P.keysLabel, 60)) + '</h4>' : '') + '<ol class="mz-pre-keys">' + keys.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ol>' : '') +
      (pvUrl && pvTitle ? '<a class="mz-pre-link" href="' + esc(pvUrl) + '">' + (text(pv.label, 60) ? '<small>' + esc(text(pv.label, 60)) + '</small>' : '') + '<b>' + esc(pvTitle) + '</b>' + (text(pv.excerpt, 400) ? '<p>' + esc(text(pv.excerpt, 400)) + '</p>' : '') + (text(pv.byline, 80) ? '<span class="mz-by">' + esc(text(pv.byline, 80)) + '</span>' : '') + '</a>' : '') +
      '</div></section>' };
  }
  function schedule(S, L) {
    S = obj(S); var games = S ? list(S.games, 16).map(obj).filter(function (g) { return g && text(g.opponent, 40); }) : [];
    if (!games.length) return null;
    var team = obj(S.team) || {}, h = obj(S.headers) || {};
    var rows = games.map(function (g) {
      var r = obj(g.result), fla = r ? num(r.fla) : null, opp = r ? num(r.opp) : null, done = fla !== null && opp !== null;
      var opponent = (g.home === true ? text(L.vs, 6) : text(L.at, 6)) + (num(g.opponentRank) ? ' ' + text(L.rank, 6) + ' ' + num(g.opponentRank) : '') + ' ' + text(g.opponent, 40);
      var cell = done ? '<span class="' + (fla > opp ? 'mz-w' : fla < opp ? 'mz-l' : '') + '">' + esc(fla > opp ? text(L.win, 2) : fla < opp ? text(L.loss, 2) : '') + ' ' + fla + '-' + opp + '</span>' : esc(text(g.kickoff, 40)) + (text(g.tv, 24) ? '<small>' + esc(text(g.tv, 24)) + '</small>' : '');
      return '<tr' + (g.next === true ? ' class="mz-next"' : '') + '><td class="mz-d">' + esc(text(g.date, 20)) + '</td><td class="mz-o">' + esc(opponent.trim()) + (text(g.site, 40) ? '<small>' + esc(text(g.site, 40)) + '</small>' : '') + '</td><td class="mz-r mz-num">' + cell + '</td></tr>';
    }).join('');
    return { label: text(S.label, 60), html: '<div class="mz-dep mz-dep-sched" data-mz="schedule"><div class="mz-sub"><h3>' + esc(text(S.label, 60)) + '</h3>' + (text(team.line, 80) ? '<small>' + esc(text(team.line, 80)) + '</small>' : '') + '</div>' +
      '<table class="mz-sched"><thead><tr><th class="mz-d">' + esc(text(h.date, 20)) + '</th><th>' + esc(text(h.opponent, 20)) + '</th><th class="mz-r">' + esc(text(h.result, 20)) + '</th></tr></thead><tbody>' + rows + '</tbody></table>' + (text(S.foot, 200) ? '<p class="mz-cr">' + esc(text(S.foot, 200)) + '</p>' : '') + '</div>' };
  }
  function injuries(J) {
    J = obj(J); if (!J) return null;
    var groups = list(J.teams, 2).map(obj).map(function (t) {
      var items = t ? list(t.items, 16).map(obj).filter(function (p) { return p && text(p.name, 60); }) : [];
      return t && items.length ? { team: text(t.name, 40), items: items, source: text(t.source, 80) } : null;
    }).filter(Boolean);
    if (!groups.length) return null;
    return { label: text(J.label, 60), html: '<div class="mz-dep" data-mz="injuries"><div class="mz-sub"><h3>' + esc(text(J.label, 60)) + '</h3></div><div class="mz-inj">' + groups.map(function (t) {
      return '<div><h4>' + esc(t.team) + '</h4><ul>' + t.items.map(function (p) {
        var st = text(p.status, 30);
        return '<li><b>' + (text(p.pos, 8) ? '<i>' + esc(text(p.pos, 8)) + '</i>' : '') + esc(text(p.name, 60)) + '</b>' + (st ? '<span class="mz-st" data-s="' + esc(st.toLowerCase()) + '">' + esc(st) + '</span>' : '') + (text(p.detail, 120) ? '<span>' + esc(text(p.detail, 120)) + '</span>' : '') + source(text(p.source, 60) || t.source) + '</li>';
      }).join('') + '</ul></div>';
    }).join('') + '</div></div>' };
  }
  function numbers(N) {
    N = obj(N); var stats = N ? list(N.items, 8).map(obj).filter(function (s) { return s && text(s.value, 20) && text(s.label, 80); }) : [];
    if (!stats.length) return null;
    return { label: text(N.label, 60), html: '<div class="mz-dep" data-mz="numbers"><div class="mz-sub"><h3>' + esc(text(N.label, 60)) + '</h3>' + (text(N.note, 80) ? '<small>' + esc(text(N.note, 80)) + '</small>' : '') + '</div><div class="mz-stats">' +
      stats.map(function (s) { return '<div class="mz-stat"><b>' + esc(text(s.value, 20)) + '</b><span>' + esc(text(s.label, 80)) + '</span>' + (text(s.source, 60) ? '<small>' + esc(text(s.source, 60)) + '</small>' : '') + '</div>'; }).join('') + '</div></div>' };
  }
  function roster(R) {
    R = obj(R); var items = R ? list(R.items, 12).map(obj).filter(function (n) { return n && text(n.text, 300); }) : [];
    if (!items.length) return null;
    return { label: text(R.label, 60), html: '<div class="mz-dep" data-mz="roster"><div class="mz-sub"><h3>' + esc(text(R.label, 60)) + '</h3></div><ul class="mz-notes">' +
      items.map(function (n) { return '<li>' + esc(text(n.text, 300)) + source(n.source) + '</li>'; }).join('') + '</ul></div>' };
  }
  function departments(D, L) {
    var P = obj(D.departments); if (!P) return null;
    var parts = [schedule(P.schedule, L), injuries(P.injuries), numbers(P.numbers), roster(P.roster)].filter(Boolean);
    if (!parts.length) return null;
    return { note: parts.map(function (p) { return p.label; }).filter(Boolean).join(' · '), html: '<section class="mz-sec" id="mz-departments" data-mz="departments" aria-labelledby="mz-departments-title">' + sectionHead('mz-departments', text(P.label, 60), text(P.note, 200)) + '<div class="mz-dept">' + parts.map(function (p) { return p.html; }).join('') + '</div></section>' };
  }
  function shots(D) {
    var B = obj(D.bestShots); var photos = B ? list(B.photos, 6).map(obj).filter(function (p) { return p && media(p) && safeUrl(p.url); }) : [];
    if (photos.length < 1) return null;
    return { note: text(B.credit, 120) || text(B.note, 120), html: '<section class="mz-sec" id="mz-shots" data-mz="shots" aria-labelledby="mz-shots-title">' + sectionHead('mz-shots', text(B.label, 60), text(B.note, 200)) + '<div class="mz-shots">' +
      photos.map(function (p) { return '<a class="mz-shot" href="' + esc(safeUrl(p.url)) + '">' + frame(p, { main: 800, sizes: '(max-width: 359px) 100vw, (max-width: 599px) 50vw, 33vw' }) + (text(p.caption, 120) ? '<span>' + esc(text(p.caption, 120)) + '</span>' : '') + '</a>'; }).join('') + '</div>' +
      (text(B.credit, 120) ? '<p class="mz-cr mz-shots-cr">' + esc(text(B.credit, 120)) + '</p>' : '') + '</section>' };
  }
  function footer(D) {
    var F = obj(D.footer), links = F ? list(F.links, 4).map(obj).filter(function (l) { return l && safeUrl(l.url) && text(l.label, 40); }) : [];
    if (!links.length && !(F && text(F.line, 200))) return '';
    return '<nav class="mz-foot" data-mz="footer" aria-label="' + esc(text(F.label, 40)) + '">' + links.map(function (l) { return '<a class="mz-more" href="' + esc(safeUrl(l.url)) + '">' + esc(text(l.label, 40)) + '</a>'; }).join('') + (text(F.line, 200) ? '<small>' + esc(text(F.line, 200)) + '</small>' : '') + '</nav>';
  }

  // Shared writer CTA contract: reuse these fields in writer archives/profile templates.
  function writerPromo(name, episode) {
    var shows = {
      'Buddy Martin': {line:'Catch Buddy Martin on The Buddy Martin Show.', role:'Editor', show:'The Buddy Martin Show'},
      'Loren Meadows': {line:'Catch Loren Meadows on Florida Gator Lowdown.', role:'Football Analyst', show:'Florida Gator Lowdown'}
    };
    var p = shows[name];
    var channel='https://www.youtube.com/@TheBuddyMartinShow';
    var watch=channel+'/videos', label='Browse '+(p ? p.show+' and other shows' : 'GatorBait TV shows');
    if(name==='Buddy Martin'){watch=channel+'/live';label='Watch The Buddy Martin Show';}
    if(episode && p && episode.show===p.show && /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(episode.url) && text(episode.title,160)){
      watch=episode.url;label='Watch '+p.show+': '+text(episode.title,160);
    }
    return '<aside class="mz-writer-promo" aria-label="Watch GatorBait TV">'+
      '<p class="mz-kick">GatorBait TV</p><h3>' + esc(p ? p.line : 'Keep up with GatorBait on YouTube.') + '</h3>'+
      (p ? '<p>'+esc(name)+' · '+esc(p.role)+'</p>' : '')+
      '<div><a href="'+esc(watch)+'">'+esc(label)+' →</a>'+
      '<a href="'+channel+'?sub_confirmation=1">Subscribe on YouTube →</a></div></aside>';
  }

  // Five cleared photographs, in editorial order; incomplete packages stay out of the issue.
  function fiveBeats(D) {
    var b=obj(D.fiveBeats), photos=b&&list(b.photos,6);
    if(!b || b.approved!==true || !photos || photos.length!==5 || !text(b.title,160) ||
      !photos.every(function(p){return obj(p)&&media(p)&&text(p.alt,200)&&text(p.caption,400)&&text(p.credit,160)&&safeUrl(p.sourceUrl);}))return '';
    return '<section class="mz-five" id="mz-five-beats" aria-labelledby="mz-five-title"><span class="mz-kick">Five Beats</span><h2 id="mz-five-title">'+esc(b.title)+'</h2>'+photos.map(function(p,i){return '<figure>'+frame(p,{main:1200,sizes:'(max-width: 820px) 100vw, 900px'})+'<figcaption><b>'+String(i+1).padStart(2,'0')+'</b> '+esc(p.caption)+' <span>'+esc(p.credit)+'</span> <a href="'+esc(safeUrl(p.sourceUrl))+'">Source story →</a></figcaption></figure>';}).join('')+'</section>';
  }

  function render(D) {
    if (D && D.layout === 'pregame') return renderBasketball(D);
    if (D && D.layout === 'postgame' && typeof renderPostgame === 'function') return renderPostgame(D); // src/magazine-postgame.js, postgame bundle only
    var stories=D.stories||[], L=D.labels||{};
    var items=stories.map(function(p){return {id:'story-'+p.id,label:p.author,note:p.title};});
    var front=cover(D,L).replaceAll('href="'+safeUrl(D.cover.url)+'"','href="#story-'+stories[0].id+'"');
    var mast='<aside class="mz-staff" aria-label="Magazine masthead"><p><b>Brenden Martin</b> · Publisher</p><p><b>Buddy Martin</b> · Editor</p><p><b>Franz Beard</b> · Senior Columnist</p><p><b>Loren Meadows</b> · Football Analyst</p><p><b>Chris Spears</b> · Photographer</p></aside>';
    var body=stories.map(function(p,i){return '<article class="mz-full-story" id="story-'+esc(p.id)+'" data-post="'+esc(p.id)+'"><header><span class="mz-kick">'+String(i+1).padStart(2,'0')+' / '+esc(p.author)+'</span><h2>'+esc(p.title)+'</h2><p class="mz-story-meta">'+esc(p.author==='GatorBait Media Staff'?'GatorBait Staff':p.author)+' · '+esc(p.date)+'</p><a class="mz-site" href="https://www.gatorbaitmedia.com/">gatorbaitmedia.com</a></header><div class="mz-reading">'+p.html+'</div>'+writerPromo(p.author,p.showEpisode)+'<nav class="mz-story-nav" aria-label="Article navigation"><a href="#mz-contents">Back to contents ↑</a><a href="'+esc(safeUrl(p.url))+'">Original article and discussion ↗</a>'+(stories[i+1]?'<a href="#story-'+esc(stories[i+1].id)+'">Next: '+esc(stories[i+1].author)+' →</a>':'')+'</nav></article>';}).join('');
    var guide='/post/florida-gators-2026-roster-and-schedule-update-auburn-opens-sec-play';
    var utility='<section class="mz-utilities" aria-label="GatorBait reference desk"><h2>The reference desk</h2><p><a href="'+guide+'#roster">Florida Gators roster</a> · <a href="'+guide+'#schedule">Schedule and results</a></p><h3>The Buddy Martin Show on GatorBait TV</h3><a href="https://www.youtube.com/@TheBuddyMartinShow/live">Watch The Buddy Martin Show</a></section>';
    return '<div class="mz-wrap">'+head(D)+mast+front+'<div class="mz-tools"><button type="button" data-print>Print / Save as PDF</button><span>Six complete articles · October 1 edition</span></div>'+contents(items,L)+body+fiveBeats(D)+utility+'<div class="mz-tools"><button type="button" data-print>Print / Save as PDF</button><a href="#mz-contents">Back to contents ↑</a></div>'+footer(D)+'</div>';
  }

  // Edition-local reading passport. Reached is a navigation signal, not comprehension.
  var passportCleanup = function () {};
  function passport(root, D) {
    passportCleanup();
    var stories = D.stories || [], toc = root.querySelector('.mz-toc');
    if (!stories.length || !toc || !window.IntersectionObserver) return;
    var key = 'gbm:magazine:reached:' + D.id, reached = [], canStore = true;
    var ids = stories.map(function (s) { return s.id; });
    try {
      var saved = JSON.parse(localStorage.getItem(key) || '[]');
      reached = Array.isArray(saved) ? saved.filter(function (id,i) { return ids.indexOf(id) >= 0 && saved.indexOf(id)===i; }) : [];
      localStorage.setItem(key, JSON.stringify(reached));
    } catch (_) { canStore = false; return; }
    var box = document.createElement('div'); box.className = 'mz-passport';
    var count = document.createElement('span'), resume = document.createElement('a');
    box.append(count, resume); toc.insertBefore(box, toc.querySelector('ol'));
    function paint() {
      count.textContent = reached.length + ' of ' + stories.length + ' story endings reached';
      var next = stories.find(function (s) { return reached.indexOf(s.id) < 0; });
      resume.textContent = next ? 'Resume: ' + next.title : 'Return to contents';
      resume.href = next ? '#story-' + next.id : '#mz-contents';
      stories.forEach(function (s) {
        var link = toc.querySelector('a[href="#story-' + s.id + '"]');
        if (!link) return;
        var label = link.querySelector('.mz-reached');
        if (reached.indexOf(s.id) >= 0 && !label) {
          label = document.createElement('small'); label.className = 'mz-reached';
          label.textContent = 'Reached'; link.querySelector('span').appendChild(label);
        }
      });
    }
    var pending = new Map(), visible = new Set(), seenStarts = new Set();
    function cancel() { pending.forEach(clearTimeout); pending.clear(); }
    function schedule(nav) {
      var id = nav.closest('article').getAttribute('data-post');
      if (document.hidden || !seenStarts.has(id) || pending.has(id) || reached.indexOf(id) >= 0) return;
      pending.set(id, setTimeout(function () {
        pending.delete(id);
        if (document.hidden || !visible.has(nav) || !root.isConnected) return;
        reached.push(id);
        try { if (canStore) localStorage.setItem(key, JSON.stringify(reached)); } catch (_) { canStore = false; }
        paint();
      }, 2000));
    }
    var starts = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting && !document.hidden) seenStarts.add(e.target.closest('article').getAttribute('data-post')); });
    });
    var ends = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { visible.add(e.target); schedule(e.target); }
        else { visible.delete(e.target); var id = e.target.closest('article').getAttribute('data-post'); clearTimeout(pending.get(id)); pending.delete(id); }
      });
    }, { threshold: 0.5 });
    root.querySelectorAll('.mz-full-story>header').forEach(function (el) { starts.observe(el); });
    root.querySelectorAll('.mz-story-nav').forEach(function (el) { ends.observe(el); });
    function visibility() { cancel(); if (!document.hidden) visible.forEach(schedule); }
    document.addEventListener('visibilitychange', visibility);
    paint();
    passportCleanup = function () { cancel(); starts.disconnect(); ends.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }

  /* ---------- Lifecycle ---------- */
  var retries = [600, 1800, 4000], timers = [];
  function issue() { var o = obj(window.__GBM_MAG_ISSUE__); return o || ISSUE; } // __GBM_MAG_ISSUE__: QA / preview override, same shape
  function expose(D) {
    var C = obj(D.cover) || {}, I = obj(D.issue) || {}, file = media(C.image);
    window.__GBM_MAG_EDITION__ = { id: text(D.id, 80), date: text(I.date, 60), edition: text(I.name, 120), lead: { title: text(C.headline, 200), url: safeUrl(C.url), image: file ? cut(file, 1000, Math.round(1000 * ((num(C.image && C.image.height) || 900) / (num(C.image && C.image.width) || 1600)))) : '', deck: text(C.dek, 600), label: text(C.kicker, 80) }, cover: { headline: text(C.headline, 200), kicker: text(C.kicker, 80) } };
    try { document.dispatchEvent(new Event('gbm:magazine-edition')); } catch (_) {}
  }
  function mount() {
    if (!onRoute()) return;
    var old = document.getElementById('gbm-magazine-page');
    if (old && old.isConnected) return;
    if (old) old.remove();
    var D = issue(), html;
    try { html = render(D); } catch (error) { doc.classList.remove('gbm-mq'); window.__GBM_MAG26__.error = String(error); return; }
    styles(); fonts();
    var m = document.createElement('main'); m.id = 'gbm-magazine-page'; m.className = 'mz26' + (D.layout === 'pregame' ? ' pg' : D.layout === 'postgame' ? ' pm' : '');
    if (D.layout === 'pregame' && obj(D.game)) m.setAttribute('data-kickoff', text(D.game.kickoffISO, 40));
    m.setAttribute('data-issue', text(D.id, 80)); m.setAttribute('data-mz-build', BUILD); m.setAttribute('data-mz-version', VERSION);
    if (text((obj(D.issue) || {}).pageTitle, 120)) m.setAttribute('aria-label', text(D.issue.pageTitle, 120));
    m.innerHTML = html;
    m.addEventListener('click', async function(e){
      var printButton=e.target.closest('[data-print]');
      if(printButton){
        var label=printButton.textContent;printButton.disabled=true;printButton.textContent='Preparing photographs…';
        var images=Array.from(m.querySelectorAll('img'));
        images.forEach(function(img){img.loading='eager';});
        await Promise.race([Promise.all(images.map(function(img){return img.decode ? img.decode().catch(function(){}) : Promise.resolve();})),new Promise(function(resolve){setTimeout(resolve,10000);})]);
        try{window.print();}finally{printButton.disabled=false;printButton.textContent=label;}
      }
      var a=e.target.closest('a[href^="#story-"]');
      if(a){var target=m.querySelector(a.getAttribute('href'));var h=target&&target.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
    });
    // Same seat as the urban embed: right after the mobile shell host (or the shared header) when that is a body child.
    var anchor = document.getElementById('gbm-mobile-shell-host') || document.getElementById('gbm-site-header');
    if (anchor && anchor.parentNode === document.body) document.body.insertBefore(m, anchor.nextSibling); else document.body.insertBefore(m, document.body.firstChild);
    doc.classList.add('gbm-mq', 'gbm-magazine-live');
    if (text((obj(D.issue) || {}).pageTitle, 120)) document.title = text(D.issue.pageTitle, 120);
    expose(D);
    passport(m, D);
    if (D.layout === 'pregame') pgPrintInit(m);
    if (D.layout === 'postgame') pmStart(m);
    window.__GBM_MAG26__.ready = true;
  }
  function start() {
    mount();
    // Wix can replace body children during a late hydration; look again a few times (bounded, no observer, no polling loop).
    timers.forEach(clearTimeout); timers = retries.map(function (ms) { return setTimeout(function () { if (onRoute()) mount(); }, ms); });
  }
  function sync() {
    if (onRoute()) { start(); return; }
    timers.forEach(clearTimeout); timers = [];
    passportCleanup(); pgStop();
    var root = document.getElementById('gbm-magazine-page'); if (root) root.remove();
    doc.classList.remove('gbm-magazine-live', 'gbm-mq');
    window.__GBM_MAG26__.ready = false;
  }
  window.__GBM_MAG26__ = { sync: sync, ready: false, build: BUILD, version: VERSION };
  window.addEventListener('popstate', sync);
  window.addEventListener('gbmroutechange', sync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  /* ================= Magazine feed picker (shared by the runtime and sports-live/refresh-magazine-feed.mjs) =================
   * Pure functions, no DOM, no network. Input posts use the homepage shape (front-page.js normalize / fetchRss):
   *   { title, url, author, firstPublishedDate, excerpt, html?, image: { src, width, height, alt } }
   * mfPick(issue, posts, nowMs, credits) returns { lead, items, leadChanged, cardsChanged } for issue.lead and issue.cards.items.
   * Rules (Brenden, Oct. 3; CLAUDE.md): the lead is the freshest column or feature by a named writer, Buddy Martin wins any
   * 12-hour tie, staff/news items never lead; cards are the remaining newest stories, newest first, each story once, never the
   * lead or a story already linked elsewhere on the page, only with a credited Wix photo, at most the current card count.
   * A story already in the issue keeps its curated object byte for byte. */
  var MF_WRITERS = ['Buddy Martin', 'Franz Beard', 'Loren Meadows', 'Eddie Gilley', 'Carlton Reese'];
  var MF_TIE_MS = 12 * 3600000, MF_DAY = 86400000, MF_LEAD_MAX_AGE = 7 * MF_DAY;
  var MF_MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  var MF_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function mfStr(v) { return v == null || typeof v === 'object' ? '' : String(v).replace(/\s+/g, ' ').trim(); }
  function mfEsc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mfPath(u) {
    try { var x = new URL(String(u || ''), 'https://www.gatorbaitmedia.com'); return x.protocol === 'https:' && /^(www\.)?gatorbaitmedia\.com$/.test(x.hostname) && x.pathname.indexOf('/post/') === 0 ? x.pathname.replace(/\/+$/, '') : ''; } catch (_) { return ''; }
  }
  function mfWriter(author) {
    var a = mfStr(author).toLowerCase();
    for (var i = 0; i < MF_WRITERS.length; i++) if (a === MF_WRITERS[i].toLowerCase()) return MF_WRITERS[i];
    return '';
  }
  // Wix image: https://static.wixstatic.com/media/<id>~mv2.<ext>/v1/... -> { id, ext }
  function mfImage(src) {
    var m = /^https:\/\/static\.wixstatic\.com\/media\/([0-9a-f]+_[0-9a-f]{32})~mv2\.(jpe?g|png|webp|avif)(?:[\/?#].*)?$/i.exec(mfStr(src));
    return m ? { id: m[1], ext: m[2].toLowerCase() } : null;
  }
  function mfEt(ms) {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month - 1, d: +p.day };
  }
  function mfShortDate(ms) { var e = mfEt(ms); return MF_MONTHS[e.m] + ' ' + e.d; }
  function mfLongDate(ms) { var e = mfEt(ms); return MF_FULL[e.m] + ' ' + e.d + ', ' + e.y; }
  // Excerpts sometimes open with the photo caption: "Caption (Photo by Chris Spears) Story..." (same rule as front-page.js).
  function mfExcerpt(raw) {
    var s = mfStr((typeof raw === 'string' ? raw : '').replace(/<[^>]*>/g, ' ')), cap = '', credit = '';
    var m = s.match(/^(.{8,220}?)\s*\(((?:UAA )?Photo(?: by)?[^)]{0,60}|[^)]{0,40} photo)\)\s*(.*)$/i);
    if (m) { cap = m[1]; credit = /spears/i.test(m[2]) ? 'Photo by Chris Spears, GatorBait Media' : m[2].replace(/^photo:?\s*/i, 'Photo: '); s = m[3]; }
    return { text: s, cap: cap, credit: credit };
  }
  // Teaser: drop everything up to a writer's "By <Name> " in the first 400 characters (photo caption, kicker, dateline),
  // then keep two or three whole sentences. Never a mid-word cut; curly quotes are left as they are.
  var MF_BYLINE = new RegExp('(^|[\\s.!?’”"])By (' + MF_WRITERS.join('|') + ')[.,:]?\\s+', 'i');
  function mfTeaser(raw, max) {
    var s = mfStr(raw), m = MF_BYLINE.exec(s.slice(0, 400 + 40));
    if (m && m.index <= 400) s = s.slice(m.index + m[0].length);
    max = max || 320;
    // A trailing "…" or "..." is Wix truncating the excerpt, not the end of a sentence.
    var re = /[.!?]+[’”"')\]]*(?=\s+[“"‘'(A-Z0-9]|$)/g, ends = [], x;
    while ((x = re.exec(s))) if (!/^\.\./.test(x[0])) ends.push(x.index + x[0].length);
    var out = '';
    for (var i = 0; i < ends.length && i < 3; i++) { var c = s.slice(0, ends[i]).trim(); if (i >= 2 && c.length > max) break; if (i >= 1 && c.length > max * 1.4) break; out = c; }
    if (out) return out;
    if (s.length <= max) return s;
    return s.slice(0, s.lastIndexOf(' ', max)).replace(/[,;:\-–—]+$/, '') + '…';
  }
  // Photo credit stated in the feed itself: "(Photo by X, Y)" or "(Photo: X)" in the image alt text or the caption.
  function mfCreditIn(v) {
    var m = /\((?:UAA )?Photo(?: by|:)\s*([^)]{2,80})\)/i.exec(mfStr(v));
    if (!m) return '';
    return /chris spears/i.test(m[1]) ? 'Photo by Chris Spears, GatorBait Media' : /^photo:/i.test(m[0].slice(1)) ? 'Photo: ' + m[1].trim() : 'Photo by ' + m[1].trim();
  }
  function mfNormalize(posts, nowMs, credits) {
    credits = credits || {};
    var seen = {}, out = [];
    (Array.isArray(posts) ? posts : []).forEach(function (p) {
      if (!p || typeof p !== 'object') return;
      var path = mfPath(p.url), title = mfStr(p.title), t = Date.parse(p.firstPublishedDate || p.date || '');
      if (!path || !title || !isFinite(t) || t > nowMs + MF_DAY || seen[path]) return;
      if (/^LIVE NOW:/i.test(title) && nowMs - t > 21600000) return;
      seen[path] = 1;
      var ex = mfExcerpt(p.excerpt), img = p.image && typeof p.image === 'object' ? p.image : {}, file = mfImage(img.src);
      var w = +img.width > 0 ? Math.round(+img.width) : 0, h = +img.height > 0 ? Math.round(+img.height) : 0;
      // The snapshot's 1600x900 is a placeholder; a non-square Wix fit box in the feed URL carries the photo's real shape.
      var box = /\/fit\/w_(\d+),h_(\d+)/.exec(mfStr(img.src));
      if (box && +box[1] !== +box[2] && (!w || (w === 1600 && h === 900))) { w = 1600; h = Math.round(1600 * box[2] / box[1]); }
      // Verified credit only: the curated/homepage credit map, then a credit the feed states for this photo. Otherwise ''.
      var credit = (file && credits[file.id]) || ex.credit || mfCreditIn(img.alt) || mfCreditIn(img.caption) || '';
      out.push({ title: title, path: path, author: mfStr(p.author) || 'GatorBait Staff', writer: mfWriter(p.author), t: t, excerpt: mfTeaser(ex.text), cap: ex.cap, credit: credit,
        html: typeof p.html === 'string' ? p.html : '', file: file, width: w, height: h, alt: mfStr(img.alt) || title });
    });
    return out.sort(function (a, b) { return b.t - a.t || (a.path < b.path ? -1 : 1); });
  }
  // News items under a writer's name (BREAKING / LIVE NOW / UPDATE) never lead; galleries never lead.
  // A lead needs a photo with a verified credit (Brenden/Jarvis, Oct. 3); the Buddy tie rule applies among those.
  function mfLeadable(p) { return !!p.writer && !!p.file && !!p.credit && !/^(BREAKING|LIVE NOW|UPDATE|WATCH)\b/i.test(p.title) && !/best shots|photo gallery/i.test(p.title); }
  function mfPickLead(posts, nowMs) {
    var c = posts.filter(function (p) { return mfLeadable(p) && nowMs - p.t <= MF_LEAD_MAX_AGE; });
    if (!c.length) return null;
    var top = c[0];
    if (top.writer !== 'Buddy Martin') { var b = c.find(function (p) { return p.writer === 'Buddy Martin'; }); if (b && top.t - b.t <= MF_TIE_MS) top = b; }
    return top;
  }
  // Every /post/ URL the issue links outside the lead and the cards (cover, best shots, keys, reference...), so a card never repeats one.
  function mfLinked(issue) {
    var out = {};
    (function walk(v, key) {
      if (Array.isArray(v)) { v.forEach(function (x) { walk(x, key); }); return; }
      if (v && typeof v === 'object') { Object.keys(v).forEach(function (k) { if (key === '' && (k === 'lead' || k === 'cards')) return; walk(v[k], k); }); return; }
      if (key === 'url' && typeof v === 'string') { var p = mfPath(v); if (p) out[p] = 1; }
    })(issue, '');
    return out;
  }
  // Credits we already know: every credited image in the issue, then the shared homepage credit map, then the excerpt caption.
  function mfCredits(issue, extra) {
    var out = {};
    (function walk(v) {
      if (Array.isArray(v)) { v.forEach(walk); return; }
      if (v && typeof v === 'object') { if (typeof v.id === 'string' && mfStr(v.credit) && !out[v.id]) out[v.id] = mfStr(v.credit); Object.keys(v).forEach(function (k) { walk(v[k]); }); }
    })(issue);
    Object.keys(extra || {}).forEach(function (k) { if (!out[k] && mfStr(extra[k])) out[k] = mfStr(extra[k]); });
    return out;
  }
  function mfImg(p, credit) {
    var alt = /^featured image for /i.test(p.alt) ? p.title : p.alt;
    return { id: p.file.id, ext: p.file.ext, width: p.width || 1600, height: p.height || 900, alt: alt + (credit && alt.indexOf('(') < 0 ? ' (' + credit + ')' : ''), credit: credit };
  }
  function mfKicker(p) {
    if (p.writer === 'Franz Beard' && /^thoughts of the day/i.test(p.title)) return 'Franz Beard · Thoughts of the Day';
    if (p.writer === 'Franz Beard' && /^the soothsayer/i.test(p.title)) return 'Franz Beard · The Soothsayer';
    if (p.writer) return p.writer + ' · Column';
    return 'News · ' + (/staff$/i.test(p.author.replace(/\s+/g, '')) ? 'GatorBait Staff' : p.author);
  }
  // Lead body: the post's own first paragraphs when the feed carries the text, else its excerpt. Never another story's copy.
  function mfLeadHtml(p) {
    var paras = [];
    if (p.html) {
      var re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi, m;
      while ((m = re.exec(p.html)) && paras.length < 4) {
        var inner = m[1].replace(/<a\b[^>]*href="([^"]*)"[^>]*>/gi, function (_, h) { var q = mfPath(h); return q ? '<a href="' + q + '">' : '<a>'; })
          .replace(/<(?!\/?(?:a|strong|em)\b)[^>]*>/gi, '').replace(/<a>([\s\S]*?)<\/a>/gi, '$1').trim();
        var plain = mfStr(inner.replace(/<[^>]*>/g, ''));
        // Nothing before the byline: a paragraph holding "By <Writer>" restarts the body after it; caption lines are skipped.
        var by = MF_BYLINE.exec(plain);
        if (by) { paras = []; if (by.index + by[0].length >= plain.length - 20) continue; inner = mfEsc(plain.slice(by.index + by[0].length)); plain = inner; }
        if (/\((?:UAA )?Photo(?: by|:)/i.test(plain) && plain.length < 260) continue;
        if (plain.length > 20) paras.push('<p>' + inner + '</p>');
      }
    }
    return paras.length ? paras.join('') : (p.excerpt ? '<p>' + mfEsc(p.excerpt) + '</p>' : '');
  }
  function mfPick(issue, posts, nowMs, extraCredits) {
    var D = issue && typeof issue === 'object' ? issue : {}, oldLead = D.lead && typeof D.lead === 'object' ? D.lead : null;
    var oldCards = D.cards && Array.isArray(D.cards.items) ? D.cards.items : [];
    var credits = mfCredits(D, extraCredits), all = mfNormalize(posts, nowMs, credits);
    if (Array.isArray(D.topicPaths) && D.topicPaths.length) {
      var allowed = D.topicPaths.map(mfPath).filter(Boolean);
      all = all.filter(function (p) { return allowed.indexOf(p.path) >= 0; });
    }
    var res = { lead: oldLead, items: oldCards, leadChanged: false, cardsChanged: false, posts: all.length };
    if (!all.length) return res;
    var pick = mfPickLead(all, nowMs), leadPath = oldLead ? mfPath(oldLead.url) : '';
    if (pick && pick.path !== leadPath) {
      var body = mfLeadHtml(pick);
      if (body) {
        var cr = pick.credit;
        res.lead = { label: 'The Lead', kicker: pick.writer, author: pick.writer, title: pick.title, url: pick.path, html: body,
          'continue': 'Read the full column', date: mfLongDate(pick.t), image: mfImg(pick, cr), caption: pick.cap };
        res.leadChanged = true; leadPath = pick.path;
      }
    }
    var max = oldCards.length || 3, linked = mfLinked(D), byPath = {};
    oldCards.forEach(function (c) { var q = c && mfPath(c.url); if (q) byPath[q] = c; });
    var items = [];
    for (var i = 0; i < all.length && items.length < max; i++) {
      var p = all[i];
      if (p.path === leadPath || linked[p.path]) continue;
      if (byPath[p.path]) { items.push(byPath[p.path]); continue; }
      if (!p.file) continue;
      var credit = p.credit;
      if (!credit) continue;
      items.push({ kicker: mfKicker(p), title: p.title, url: p.path, excerpt: mfTeaser(p.excerpt, 220), image: mfImg(p, credit), date: mfShortDate(p.t) });
    }
    if (items.length && (items.length !== oldCards.length || items.some(function (c, k) { return c !== oldCards[k]; }))) { res.items = items; res.cardsChanged = true; }
    return res;
  }
  // Live score line for the Magazine ticker, from sports-live/scoreboard.json (same contract front-page.js reads).
  // Returns '' outside the game: the countdown then keeps the slot.
  function mfScoreLine(raw, opponent, kickoffISO, nowMs) {
    if (!raw || typeof raw !== 'object') return '';
    var k = Date.parse(kickoffISO || ''), opp = mfStr(opponent);
    if (!isFinite(k) || !opp || nowMs < k - 1800000 || nowMs > k + 12 * 3600000) return '';
    function n(v) { return typeof v === 'number' && isFinite(v) ? v : null; }
    function ab(name) { return ({ Florida: 'FLA', Missouri: 'MIZ', 'Ole Miss': 'MISS', Georgia: 'UGA', Tennessee: 'TENN', LSU: 'LSU', Kentucky: 'UK', 'South Carolina': 'SC', Texas: 'TEX' })[name] || name.slice(0, 4).toUpperCase(); }
    var O = ab(opp), lv = raw.live, nx = raw.next, ls = raw.last;
    if (lv && typeof lv === 'object' && lv.score && n(lv.score.fla) !== null && n(lv.score.opp) !== null && (!nx || mfStr(nx.opponent) === opp)) {
      var clk = mfStr(lv.clock).slice(0, 16), per = n(lv.period);
      var when = /half/i.test(clk) ? 'Half' : ((per ? (per > 4 ? 'OT' : 'Q' + per) : '') + (per && clk ? ' ' : '') + clk);
      return 'FLA ' + lv.score.fla + ' ' + O + ' ' + lv.score.opp + (when ? ' · ' + when : '');
    }
    if (ls && typeof ls === 'object' && mfStr(ls.opponent) === opp && /final/i.test(mfStr(ls.status)) && ls.score && n(ls.score.fla) !== null && n(ls.score.opp) !== null && Math.abs(Date.parse(ls.date || '') - k) < MF_DAY) {
      return 'Final: FLA ' + ls.score.fla + ' ' + O + ' ' + ls.score.opp;
    }
    return '';
  }

  /* ================= Friday Pregame layout (issue.layout === 'pregame') =================
   * Same contract as the weekly layout: the issue JSON holds every word and number; this file only lays them out.
   * Helpers (esc, text, num, list, obj, safeUrl, media, picture, frame, credit) come from the runtime above. */
  var pgTimer = null;
  function pgCount(iso) {
    var t = Date.parse(iso || ''); if (!t) return '';
    var ms = t - Date.now(); if (ms <= 0) return 'Kickoff';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    return (d ? d + 'd ' : '') + h + 'h ' + ('0' + mm).slice(-2) + 'm to kickoff';
  }
  function pgTick(root) {
    var iso = root.getAttribute('data-kickoff');
    var sc = root.getAttribute('data-pg-score') || '';
    root.querySelectorAll('[data-pg-count]').forEach(function (el) { el.textContent = sc || pgCount(iso); });
  }
  function pgPrintInit(root) {
    if (root.__pgPrint) return; root.__pgPrint = 1;
    root.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-pg-print]') : null; if (!b) return; e.preventDefault();
      var im = root.querySelectorAll('img'); for (var i = 0; i < im.length; i++) { im[i].loading = 'eager'; }
      var dt = root.querySelectorAll('details'); for (var j = 0; j < dt.length; j++) { dt[j].open = true; }
      setTimeout(function () { window.print(); }, 350);
    });
  }
  function pgStart(root) {
    pgPrintInit(root); pgStop(); pgTick(root); pgTimer = setInterval(function () { if (!root.isConnected) { pgStop(); return; } pgTick(root); }, 30000);
    mfLiveStart(root);
  }
  function pgStop() { if (pgTimer) { clearInterval(pgTimer); pgTimer = null; } mfLiveStop(); }
  function fx(n, d) { return typeof n === 'number' && isFinite(n) ? n.toFixed(d == null ? 1 : d) : ''; }
  function pgHeadSec(id, label, note) { return label ? '<div class="pg-sh"><h2 id="' + id + '-t">' + esc(label) + '</h2>' + (note ? '<p>' + esc(note) + '</p>' : '') + '</div>' : ''; }
  function pgSrc(s) { s = text(s, 160); return s ? '<p class="pg-src">' + esc(s) + '</p>' : ''; }
  // The opponent is whichever game team is not Florida (the issue lists the away team first for a home game). Falls back to Missouri, the first issue.
  function pgOpp(D) {
    var teams = list((obj(D.game) || {}).teams, 2).map(obj).filter(Boolean), o = teams.filter(function (t) { return text(t.name, 30) !== 'Florida'; })[0];
    return o && text(o.name, 30) ? text(o.name, 30) : 'Missouri';
  }

  function pgMast(D) {
    var I = obj(D.issue) || {};
    return '<header class="pg-mast"><div class="pg-mast-top"><a class="pg-home" href="/">' + esc(text(I.tagline, 120) || 'GatorBait Media') + '</a><span>' + esc(text(I.date, 60)) + '</span></div>' +
      '<div class="pg-plate"><span class="pg-wm" role="img" aria-label="GatorBait">Gator<em>Bait</em></span><span class="pg-plate-mz">Magazine</span></div>' +
      '<p class="pg-issue"><b>' + esc(text(I.number, 60)) + '</b><span>' + esc(text(I.week, 120)) + '</span></p><button type="button" class="pg-print" data-pg-print>Print the whole magazine</button></header>';
  }
  function pgPdf(D) {
    // Members download, the standing rule for every issue: a link at the bottom of the magazine to the members-only post that holds the PDF.
    var P = obj(D.pdf); if (!P || !safeUrl(P.url) || !text(P.label, 50)) return '';
    return '<a class="pg-pdf" href="' + esc(safeUrl(P.url)) + '"><b>' + esc(text(P.label, 50)) + '</b>' + (text(P.note, 120) ? '<span>' + esc(text(P.note, 120)) + '</span>' : '') + '</a>';
  }
  function pgReferenceUrl(u) {
    return safeUrl(u) || (/^https:\/\/(?:floridagators\.com|seminoles\.com)\//.test(u || '') ? u : '');
  }
  function pgFoot(D) {
    var R = obj(D.reference), links = R ? list(R.links, 5).map(obj).filter(function (l) { return l && pgReferenceUrl(l.url) && text(l.label, 40); }) : [];
    return '<footer class="pg-foot"><h2>' + esc(text(R && R.label, 40)) + '</h2><nav aria-label="' + esc(text(R && R.label, 40)) + '">' + links.map(function (l) { return '<a href="' + esc(pgReferenceUrl(l.url)) + '">' + esc(text(l.label, 40)) + '</a>'; }).join('') + '<a href="https://www.youtube.com/@TheBuddyMartinShow/live">Watch The Buddy Martin Show live</a></nav>' + pgPdf(D) + (R && text(R.next, 200) ? '<p>' + esc(text(R.next, 200)) + '</p>' : '') + '<p class="pg-src">' + esc(text(D.asOf, 240)) + '</p><a class="pg-top" href="#pg-cover">Back to top ↑</a></footer>';
  }
  /* ================= Live refresh (pregame layout) =================
   * On mount and every 60 s while the tab is visible: read /blog-feed.xml (same origin, no credentials, no-store), run the
   * shared picker (src/magazine-feed.js, the same rules as sports-live/refresh-magazine-feed.mjs) against the baked issue, and
   * swap the lead column and the card band in place when the story changed. A block the reader can see is never swapped (it
   * waits for the next cycle); a block above the viewport is swapped with the scroll held on what the reader is looking at.
   * Inside the game window the scoreboard (sports-live/scoreboard.json, the feed the homepage reads) puts the live score in the
   * countdown slots, text only. Any failure keeps the baked issue. State lives on the root, never in late-initialised vars. */
  function mfLiveStop() {
    var r = document.getElementById('gbm-magazine-page'), L = r && r.__mfLive;
    if (!L) return;
    clearInterval(L.timer); document.removeEventListener('visibilitychange', L.vis); r.__mfLive = null;
  }
  function mfLiveStart(root) {
    if (root.__mfLive || typeof fetch !== 'function' || typeof DOMParser !== 'function') return;
    var base = issue(), L = root.__mfLive = { last: 0, busy: false, lead: safeUrl((obj(base.lead) || {}).url), cards: mfCardKey((obj(base.cards) || {}).items) };
    function cycle(force) {
      if (!root.isConnected) { mfLiveStop(); return; }
      if (document.hidden || L.busy || (!force && Date.now() - L.last < 55000)) return;
      L.busy = true; L.last = Date.now();
      Promise.all([base.liveFeed === false ? Promise.resolve() : mfFeed().then(function (posts) { mfApply(root, base, posts); }, function () { if (!root.hasAttribute('data-mz-live')) root.setAttribute('data-mz-live', 'baked'); }),
        mfScore(root, base)]).then(function () { L.busy = false; }, function () { L.busy = false; });
    }
    L.vis = function () { if (!document.hidden) cycle(false); };
    document.addEventListener('visibilitychange', L.vis);
    L.timer = setInterval(function () { cycle(false); }, 60000);
    setTimeout(function () { cycle(true); }, 0);
  }
  function mfCardKey(items) { return list(items, 18).map(function (c) { return safeUrl(c && c.url); }).join(' '); }
  function mfFeed() {
    var c = typeof AbortController === 'function' ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 4000);
    return fetch('/blog-feed.xml?t=' + Math.floor(Date.now() / 60000), { signal: c ? c.signal : undefined, credentials: 'omit', cache: 'no-store' }).then(function (r) {
      clearTimeout(t); if (!r.ok) throw new Error('feed ' + r.status);
      return r.text();
    }).then(function (xml) {
      var feed = new DOMParser().parseFromString(xml, 'text/xml');
      function t2(n, key) { var el = Array.from(n.children).find(function (x) { return x.localName === key; }); return el ? el.textContent.trim() : ''; }
      var posts = Array.from(feed.querySelectorAll('item')).map(function (n) { var enc = n.querySelector('enclosure'); return { title: t2(n, 'title'), excerpt: t2(n, 'description'), author: t2(n, 'creator'), url: t2(n, 'link'), firstPublishedDate: t2(n, 'pubDate'), html: t2(n, 'encoded'), image: { src: enc ? enc.getAttribute('url') : '', alt: t2(n, 'title') } }; });
      if (posts.length < 3) throw new Error('feed too short');
      return posts;
    });
  }
  // Replace el with html unless the reader can see it. Returns true when swapped.
  function mfSwap(el, html) {
    if (!el || !el.parentNode || !html) return false;
    var r = el.getBoundingClientRect(), vh = window.innerHeight || document.documentElement.clientHeight || 800;
    if (r.bottom > 0 && r.top < vh) return false;
    var tmp = document.createElement('div'); tmp.innerHTML = html; var fresh = tmp.firstElementChild; if (!fresh) return false;
    mfHold(el, function () { el.parentNode.replaceChild(fresh, el); });
    return true;
  }
  // Run fn; if el sits above the viewport, keep the first thing below it where it was (no visible jump, with or without native scroll anchoring).
  function mfHold(el, fn) {
    var above = el.getBoundingClientRect().bottom <= 0, ref = null;
    if (above) { for (var n = el; n && !ref; n = n.parentNode) ref = n.nextElementSibling; }
    var y = ref ? ref.getBoundingClientRect().top : 0;
    fn();
    if (ref && ref.isConnected) { var d = ref.getBoundingClientRect().top - y; if (d) window.scrollBy(0, d); }
  }
  function mfApply(root, base, posts) {
    var res = mfPick(base, posts, Date.now(), typeof CREDITS === 'object' && CREDITS ? CREDITS : {}), L = root.__mfLive;
    if (!L || !root.isConnected) return;
    root.setAttribute('data-mz-live', 'feed');
    var D = Object.assign({}, base, { lead: res.lead, cards: Object.assign({}, obj(base.cards) || {}, { items: res.items }) });
    var leadUrl = safeUrl((obj(res.lead) || {}).url);
    if (leadUrl && leadUrl !== L.lead) {
      var oldHref = pgCoverHref(Object.assign({}, base, { lead: { url: L.lead } }));
      if (mfSwap(root.querySelector('#pg-lead'), pgLead(D))) {
        L.lead = leadUrl;
        var go = pgCoverHref(D);
        root.querySelectorAll('#pg-cover a[href]').forEach(function (a) { if (a.getAttribute('href') === oldHref) a.setAttribute('href', go); });
      }
    }
    var key = mfCardKey(res.items);
    if (key && key !== L.cards && mfSwap(root.querySelector('#pg-more'), pgCards(D))) L.cards = key;
  }
  // ESPN scoreboard -> the scoreboard.json shape mfScoreLine reads ({live} in game, {last} when final). null when not started or not found.
  function mfEspn(G, opp) {
    var ev = text(G.espnEvent, 20), k = Date.parse(G.kickoffISO || '');
    if (!/^[0-9]+$/.test(ev) || !isFinite(k)) return Promise.resolve(null);
    var d = new Date(k - 5 * 3600000), ymd = d.getUTCFullYear() + ('0' + (d.getUTCMonth() + 1)).slice(-2) + ('0' + d.getUTCDate()).slice(-2);
    var c = typeof AbortController === 'function' ? new AbortController() : null, tm = setTimeout(function () { if (c) c.abort(); }, 4000);
    return fetch('https://site.web.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=8&dates=' + ymd, { signal: c ? c.signal : undefined, credentials: 'omit', cache: 'no-store' })
      .then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error('espn ' + r.status); return r.json(); })
      .then(function (j) {
        var e = (j && j.events || []).filter(function (x) { return x && String(x.id) === ev; })[0], cp = e && e.competitions && e.competitions[0];
        if (!cp || !cp.status || !cp.status.type) return null;
        var st = cp.status.type, fla = null, oth = null;
        (cp.competitors || []).forEach(function (x) { var n = num(parseInt(x && x.score, 10)); if (x && x.team && x.team.location === 'Florida') fla = n; else oth = n; });
        if (fla === null || oth === null) return null;
        if (st.state === 'in') return { live: { score: { fla: fla, opp: oth }, clock: /HALFTIME/.test(st.name || '') ? 'Half' : text(cp.status.displayClock, 8), period: num(cp.status.period) } };
        if (st.state === 'post' && st.completed) return { last: { opponent: opp, status: 'final', date: G.kickoffISO, score: { fla: fla, opp: oth } } };
        return null;
      });
  }
  function mfScore(root, base) {
    var G = obj(base.game) || {}, teams = list(G.teams, 2).map(obj).filter(Boolean), oppT = teams.filter(function (x) { return text(x.name, 40) !== 'Florida'; })[0], opp = oppT ? text(oppT.name, 40) : '', k = Date.parse(G.kickoffISO || ''), t = Date.now();
    if (!opp || !isFinite(k) || t < k - 1800000 || t > k + 12 * 3600000) return Promise.resolve();
    var c = typeof AbortController === 'function' ? new AbortController() : null, tm = setTimeout(function () { if (c) c.abort(); }, 3000);
    // ESPN's scoreboard first when the issue names the event (the live game), then the repo feed; any failure keeps the baked text.
    return mfEspn(G, opp).catch(function () { return null; }).then(function (espn) {
      if (espn) { clearTimeout(tm); return espn; }
      return fetch('https://presidente49.github.io/gatorbait-media-redesign/sports-live/scoreboard.json?t=' + Math.floor(t / 60000), { signal: c ? c.signal : undefined, credentials: 'omit', cache: 'no-store' })
        .then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error('scoreboard ' + r.status); return r.json(); });
    })
      .then(function (raw) {
        var line = mfScoreLine(raw, opp, G.kickoffISO, Date.now());
        if (!root.isConnected || line === (root.getAttribute('data-pg-score') || '')) return;
        var slots = root.querySelectorAll('[data-pg-count]');
        function set() { if (line) root.setAttribute('data-pg-score', line); else root.removeAttribute('data-pg-score'); pgTick(root); }
        if (slots.length) mfHold(slots[0], set); else set();
      }).catch(function () {});
  }

  /* ================= Pregame standards: both teams' schedules and rosters (owner rule, Nov. 20, 2026) =================
   * "Rosters for both teams up and visible, and a schedule up and visible; these are standards."
   * Opt-in by data: sports-live/build-magazine.mjs appends this file and src/magazine-pregame-standards.css, and hooks the three
   * functions below into renderPregame, only when the issue JSON carries teamSchedules or teamRosters. An edition without those
   * keys builds byte-identical to before. Same contract as the rest of the layout: every word and number comes from the issue
   * JSON; this file only lays them out. Nothing is collapsed: both sections are open tables, no <details>, no tap.
   * Rows are arrays, not objects, to protect the bundle cap:
   *   teamSchedules.teams[].games[]  = [date, site ("" at home, "at", "vs."), opponent, result ("W", "L", "T" or ""), score or kickoff, second line (TV or place), 1 when it is this issue's game]
   *   teamRosters.teams[].groups[]   = [group label, [[number, name, position, class, height, weight, hometown], ...]]
   * No top-level state here: the runtime can mount before this file's own statements run, so everything lives inside the functions.
   * The roster rows are a CSS grid on phones (hometown on a second line), so every table part carries its ARIA role explicitly. */
  function pgStdId(prefix, name) { return prefix + text(name, 30).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function pgStdSchedTeams(D) {
    var S = obj(D.teamSchedules);
    return S && list(S.cols, 3).length === 3 ? list(S.teams, 2).map(obj).filter(function (t) { return t && text(t.name, 30) && list(t.games, 16).filter(Array.isArray).length; }) : [];
  }
  function pgStdRosterTeams(D) {
    var R = obj(D.teamRosters);
    return R && list(R.cols, 7).length === 7 ? list(R.teams, 2).map(obj).filter(function (t) {
      return t && text(t.name, 30) && list(t.groups, 6).some(function (g) { return Array.isArray(g) && list(g[1], 90).filter(Array.isArray).length; });
    }) : [];
  }
  function pgStdSrc(s) { s = text(s, 300); return s ? '<p class="pg-src">' + esc(s) + '</p>' : ''; }
  // Jump strip under the cover: the two standards sit below the columns, so the top of the issue links straight to them.
  function pgTeamRosters(D) {
    var R = obj(D.teamRosters), teams = pgStdRosterTeams(D);
    if (!teams.length) return '';
    var head = '<thead role="rowgroup"><tr role="row">' + list(R.cols, 7).map(function (c, i) { return '<th role="columnheader" scope="col"' + (i === 0 ? ' class="pg-rt-n"' : i === 6 ? ' class="pg-rt-h"' : '') + '>' + esc(text(c, 12)) + '</th>'; }).join('') + '</tr></thead>';
    return '<section class="pg-std pg-rost" id="pg-team-rosters" aria-labelledby="pg-team-rosters-t">' + pgHeadSec('pg-team-rosters', text(R.label, 40), text(R.note, 160)) + '<div class="pg-std-grid">' + teams.map(function (t) {
      var id = pgStdId('pg-rt-', t.name);
      return '<div class="pg-std-team" id="' + id + '"><h3 id="' + id + '-t">' + esc(text(t.name, 30)) + (text(t.note, 80) ? ' <small>' + esc(text(t.note, 80)) + '</small>' : '') + '</h3><table class="pg-std-t pg-rt" role="table" aria-labelledby="' + id + '-t">' + head +
        list(t.groups, 6).filter(Array.isArray).map(function (g) {
          var rows = list(g[1], 90).filter(Array.isArray);
          if (!rows.length) return '';
          return '<tbody role="rowgroup"><tr role="row" class="pg-rt-g"><th role="rowheader" scope="rowgroup" colspan="7" aria-colspan="7">' + esc(text(g[0], 30)) + '</th></tr>' + rows.map(function (p) {
            return '<tr role="row"><td role="cell" class="pg-rt-n">' + esc(text(p[0], 3)) + '</td><th role="rowheader" scope="row">' + esc(text(p[1], 60)) + '</th><td role="cell">' + esc(text(p[2], 6)) + '</td><td role="cell">' + esc(text(p[3], 6)) + '</td><td role="cell">' + esc(text(p[4], 6)) + '</td><td role="cell">' + esc(text(p[5], 4)) + '</td><td role="cell" class="pg-rt-h">' + esc(text(p[6], 40)) + '</td></tr>';
          }).join('') + '</tbody>';
        }).join('') + '</table></div>';
    }).join('') + '</div>' + pgStdSrc(R.source) + '</section>';
  }

  /* ================= Gators Basketball season issue (Dec. 17, 2026). issue.edition === 'basketball'. =================
   * Same contract as the other layouts: the issue JSON holds every word and number, this file lays them out. Built only for the basketball edition
   * (build-magazine.mjs, MAG_VARIANT=basketball), on the Duke edition's shell: its ticker, masthead, cover block and dark skin, plus the pregame standards roster table.
   * Link-first issue (owner direction, Dec. 17): no article text lives here. Stories are cards (display headline, dek, writer, date, thumbnail, button to the real post).
   * Data sections: scoreboard, next up, results, leaders, recruiting and transfer portal trackers, SEC standings, schedule, roster, photos, women's snapshot, offers and sign-up.
   * Photos are exact crops chosen here (Wix fill with a focal point), so no face is cut. The cover art may also be a commit-pinned repo file (jsDelivr), allow-listed below.
   * This edition carries none of the ids and classes the Duke Game Center embed mounts on (build-magazine.mjs refuses them here). */
  var BK_REPO_IMG = /^https:\/\/(?:cdn|fastly)\.jsdelivr\.net\/gh\/Presidente49\/gatorbait-media-redesign@[0-9a-f]{40}\/assets\/creative\/[A-Za-z0-9._\/-]+\.(?:jpg|webp|png)$/;
  function bkExt(u) { u = text(u, 400); return /^https:\/\/(?:www\.)?(?:espn\.com|floridagators\.com|youtube\.com|gatorbait2026\.itemorder\.com|247sports\.com|ncaa\.org)\//.test(u) ? u : ''; }
  function bkHref(u) { return safeUrl(u) || bkExt(u); }
  function bkFill(img, ratio, widths, main, sizes, eager) {
    var file = media(img); if (!file) return '';
    var W = num(img.width) || 1600, H = num(img.height) || 900, rw = ratio[0], rh = ratio[1], f = list(img.fp, 2).map(num);
    var at = f.length === 2 && f.every(function (n) { return n !== null && n >= 0 && n <= 1; }) ? 'fp_' + f[0].toFixed(2) + '_' + f[1].toFixed(2) : 'al_c';
    var top = Math.min(W, Math.round(H * rw / rh)), ws = widths.filter(function (x) { return x <= Math.max(top, widths[0]); }), m = Math.min(main, Math.max(top, widths[0]));
    var cutw = function (w) { return MEDIA + file + '/v1/fill/w_' + w + ',h_' + Math.round(w * rh / rw) + ',' + at + ',q_80,enc_auto/gatorbait.jpg'; };
    return '<span class="mz-frame" style="aspect-ratio:' + rw + '/' + rh + '"><img src="' + esc(cutw(m)) + '" srcset="' + esc(ws.map(function (w) { return cutw(w) + ' ' + w + 'w'; }).join(', ')) + '" sizes="' + esc(sizes) + '" alt="' + esc(text(img.alt, 200)) + '" width="' + widths[0] + '" height="' + Math.round(widths[0] * rh / rw) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"></span>';
  }
  function bkWide(img, sizes) { return bkFill(img, [16, 9], [320, 480, 800, 1200], 480, sizes || '(max-width: 699px) 100vw, 400px'); }
  function bkThumb(img) { return bkFill(img, [16, 9], [240, 360, 480], 360, '(max-width: 699px) 132px, 220px'); }
  function bkSq(img) { return bkFill(img, [1, 1], [160, 240, 320], 240, '(max-width: 699px) 104px, 140px'); }
  function bkSrc(v) { v = text(v, 700); return v ? '<p class="pg-src">' + esc(v) + '</p>' : ''; }
  function bkCr(img) { return img && text(img.credit, 160) ? '<small class="pg-cr">' + esc(text(img.credit, 160)) + '</small>' : ''; }
  function bkCoverPic(img) {
    var o = obj(img); if (!o) return '';
    var src = text(o.src, 400), W = num(o.width) || 1024, H = num(o.height) || 1536;
    if (!src) return picture(img, { eager: true, main: 1000, w: 2000, h: 3000, sizes: '(max-width: 560px) 100vw, 520px' });
    if (!BK_REPO_IMG.test(src)) return '';
    var set = list(o.srcset, 4).filter(Array.isArray).filter(function (s) { return BK_REPO_IMG.test(text(s[0], 400)) && num(s[1]); });
    return '<img src="' + esc(src) + '"' + (set.length ? ' srcset="' + esc(set.map(function (s) { return text(s[0], 400) + ' ' + s[1] + 'w'; }).join(', ')) + '" sizes="(max-width: 560px) 100vw, 520px"' : '') + ' alt="' + esc(text(o.alt, 240)) + '" width="' + W + '" height="' + H + '" loading="eager" decoding="async" fetchpriority="high">';
  }
  function bkBtn(u, label, cls) { var h = bkHref(u); return h && text(label, 60) ? '<a class="' + (cls || 'pg-btn') + '" href="' + esc(h) + '"' + (/^https?:/.test(h) ? ' rel="noopener"' : '') + '>' + esc(text(label, 60)) + '</a>' : ''; }
  function bkTop(D) {
    var I = obj(D.issue) || {}, chips = list((obj(D.cover) || {}).chips, 4).filter(Array.isArray), rec = chips[0] ? text(chips[0][1], 12) : '';
    return '<div class="pg-ticker"><span class="pg-live"><i aria-hidden="true"></i>' + esc(text(I.number, 60)) + '</span><span>' + esc(text(I.name, 60)) + '</span>' + (rec ? '<span class="pg-ticker-c">Florida ' + esc(rec) + '</span>' : '') + '</div>';
  }
  function bkCover(D) {
    var C = obj(D.cover); if (!C || !text(C.h1, 120)) return '';
    var pic = bkCoverPic(C.image), a = text(C.ctaUrl, 40), b = text(C.cta2Url, 40);
    return '<section class="dk-cover bk-cover" id="bk-cover" aria-labelledby="bk-h1">' + (pic ? '<div class="dk-art">' + pic + '</div>' : '') +
      '<div class="dk-line"><div class="dk-lt"><span class="pg-kick">' + esc(text(C.kicker, 60)) + ' · ' + esc(text(C.date, 30)) + '</span><h1 id="bk-h1" class="' + (pic ? 'bk-h1-art' : '') + '"><span class="dk-h1a">' + esc(text(C.line, 40)) + '</span><span class="dk-h1b"> ' + esc(text(C.h1, 60)) + '</span></h1><p class="dk-dek">' + esc(text(C.dek, 300)) + '</p>' +
      '<div class="dk-go">' + (/^#[a-z-]+$/.test(a) ? '<a class="pg-btn" href="' + esc(a) + '">' + esc(text(C.cta, 50)) + '</a>' : '') + (/^#[a-z-]+$/.test(b) ? '<a class="dk-b2" href="' + esc(b) + '">' + esc(text(C.cta2, 50)) + '</a>' : '') + '</div></div></div></section>';
  }
  function bkBoard(D) {
    var C = obj(D.cover) || {}, chips = list(C.chips, 4).filter(Array.isArray); if (!chips.length) return '';
    return '<dl class="bk-board" aria-label="Scoreboard">' + chips.map(function (r, i) { return '<div class="' + (i === 3 ? 'bk-bd-next' : '') + '"><dt>' + esc(text(r[0], 24)) + '</dt><dd>' + esc(text(r[1], 120)) + '</dd>' + (text(r[2], 80) ? '<dd class="bk-bd-s">' + esc(text(r[2], 80)) + '</dd>' : '') + '</div>'; }).join('') + '</dl>';
  }
  function bkNav() {
    var L = [['bk-next', 'Next up'], ['bk-record', 'Season'], ['bk-leaders', 'Leaders'], ['bk-stories', 'Columns'], ['bk-recruiting', 'Recruiting'], ['bk-portal', 'Portal'], ['bk-standings', 'SEC'], ['bk-ahead', 'Schedule'], ['pg-team-rosters', 'Roster'], ['bk-gallery', 'Photos'], ['bk-women', 'Women'], ['bk-join', 'Join']];
    return '<nav class="pg-jump dk-jump" aria-label="In this issue"><b>In this issue</b>' + L.map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function bkOffer(O, cls) {
    O = obj(O); if (!O || !bkHref(O.url)) return '';
    return '<aside class="bk-offer ' + (cls || '') + '" aria-label="' + esc(text(O.kicker, 40)) + '"><span class="pg-kick">' + esc(text(O.kicker, 40)) + '</span><h2>' + esc(text(O.title, 80)) + '</h2><p>' + esc(text(O.text, 240)) + '</p><div class="bk-offer-a">' + bkBtn(O.url, O.cta, 'pg-btn') + bkBtn(O.url2, O.cta2, 'dk-b2') + '</div>' + (text(O.fine, 200) ? '<small>' + esc(text(O.fine, 200)) + '</small>' : '') + '</aside>';
  }
  function bkNext(D) {
    var N = obj(D.next); if (!N) return '';
    var then = list(N.then, 4).filter(Array.isArray);
    return '<section class="bk-sec bk-next" id="bk-next" aria-labelledby="bk-next-t">' + pgHeadSec('bk-next', text(N.label, 40), '') +
      '<article class="bk-nx"><p class="bk-nx-when">' + esc(text(N.when, 80)) + '</p><h3><small>' + esc(text(N.site, 6)) + '</small> ' + esc(text(N.opp, 60)) + '</h3><p class="bk-nx-tv"><b>' + esc(text(N.time, 20)) + '</b><span>' + esc(text(N.tv, 40)) + '</span></p>' +
      '<p class="bk-nx-w">' + esc(text(N.where, 160)) + '</p>' + (text(N.opp_line, 200) ? '<p class="bk-nx-o">' + esc(text(N.opp_line, 200)) + '</p>' : '') + '<div class="bk-nx-a">' + bkBtn(N.url, N.cta, 'pg-btn') + '</div></article>' +
      (then.length ? '<ul class="bk-then" aria-label="After that">' + then.map(function (t) { return '<li><span>' + esc(text(t[0], 20)) + '</span><b>' + esc(text(t[1], 60)) + '</b><i>' + esc(text(t[2], 60)) + '</i></li>'; }).join('') + '</ul>' : '') + bkSrc(N.source) + '</section>';
  }
  function bkRecord(D) {
    var R = obj(D.record); if (!R) return '';
    var tiles = list(R.tiles, 8).filter(Array.isArray), lines = list(R.lines, 4).map(function (x) { return text(x, 240); }).filter(Boolean);
    return '<section class="bk-sec bk-record" id="bk-record" aria-labelledby="bk-record-t">' + pgHeadSec('bk-record', text(R.label, 40), text(R.note, 160)) + '<ul class="bk-tiles">' + tiles.map(function (t, i) {
      return '<li' + (i === 0 ? ' class="bk-big"' : '') + '><b>' + esc(text(t[0], 12)) + '</b><span>' + esc(text(t[1], 40)) + '</span></li>';
    }).join('') + '</ul>' + (lines.length ? '<ul class="bk-lines">' + lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + bkSrc(R.source) + '</section>';
  }
  function bkResults(D) {
    var R = obj(D.results), rows = R ? list(R.rows, 40).filter(Array.isArray) : []; if (!rows.length) return '';
    return '<section class="bk-sec bk-results" id="bk-results" aria-labelledby="bk-results-t">' + pgHeadSec('bk-results', text(R.label, 40), text(R.note, 160)) + '<ol class="bk-res" aria-label="Florida results in date order">' + rows.map(function (r) {
      var w = text(r[3], 1) === 'W', box = pgReferenceUrl(r[9]), where = [text(r[7], 60), text(r[8], 40)].filter(Boolean).join(' · ');
      return '<li class="bk-r' + (w ? ' bk-w' : ' bk-l') + '"><span class="bk-d">' + esc(text(r[0], 12)) + '</span><b class="bk-o">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + '</b>' +
        '<span class="bk-s"><i>' + (w ? 'W' : 'L') + '</i><span class="sr-only">' + (w ? 'Win' : 'Loss') + '</span> ' + esc(text(r[4], 10)) + '</span>' +
        '<span class="bk-x">' + (text(r[5], 60) ? 'High scorer: ' + esc(text(r[5], 60)) : '') + (text(r[6], 20) ? ' · ' + esc(text(r[6], 20)) : '') + (where ? '<em>' + esc(where) + '</em>' : '') + (box ? ' <a href="' + esc(box) + '">Box score</a>' : '') + '</span></li>';
    }).join('') + '</ol>' + bkSrc(R.source) + '</section>';
  }
  function bkLeaders(D) {
    var L = obj(D.leaders), cards = L ? list(L.cards, 3).map(obj).filter(Boolean) : []; if (!cards.length) return '';
    var more = list(L.more, 4).filter(Array.isArray);
    return '<section class="bk-sec bk-leaders" id="bk-leaders" aria-labelledby="bk-leaders-t">' + pgHeadSec('bk-leaders', text(L.label, 40), text(L.note, 160)) + '<div class="bk-lg">' + cards.map(function (c) {
      return '<article class="bk-lc"><div class="bk-lp">' + bkSq(c.image) + '</div><div class="bk-lb"><span class="pg-kick">' + esc(text(c.k, 30)) + '</span><p class="bk-lv"><b>' + esc(text(c.value, 8)) + '</b><span>' + esc(text(c.unit, 20)) + '</span></p><h3>' + esc(text(c.name, 40)) + '</h3><p class="bk-lm">' + esc(text(c.meta, 80)) + '</p><p class="bk-ll">' + esc(text(c.line, 240)) + '</p>' +
        (text(c.note, 240) ? '<p class="bk-ln">' + esc(text(c.note, 240)) + '</p>' : '') + '</div></article>';
    }).join('') + '</div>' + (more.length ? '<ul class="bk-lm2">' + more.map(function (m) { return '<li><span>' + esc(text(m[0], 30)) + '</span><b>' + esc(text(m[1], 40)) + '</b><i>' + esc(text(m[2], 8)) + ' ' + esc(text(m[3], 20)) + '</i></li>'; }).join('') + '</ul>' : '') + bkSrc(L.source) + '</section>';
  }
  function bkStories(D) {
    var X = obj(D.stories), items = X ? list(X.items, 8).map(obj).filter(function (s) { return s && text(s.title, 200) && safeUrl(s.url); }) : []; if (!items.length) return '';
    var more = obj(D.more), mi = more ? list(more.items, 12).map(obj).filter(function (m) { return m && safeUrl(m.url) && text(m.title, 200); }) : [];
    return '<section class="bk-sec bk-stories" id="bk-stories" aria-labelledby="bk-stories-t">' + pgHeadSec('bk-stories', text(X.label, 40), text(X.note, 160)) + '<div class="bk-cards">' + items.map(function (s, i) {
      var u = esc(safeUrl(s.url));
      return '<article class="bk-cd' + (i === 0 ? ' bk-cd-lead' : '') + '"><a class="bk-cd-img" href="' + u + '" tabindex="-1" aria-hidden="true">' + (i === 0 ? bkWide(s.image, '(max-width: 699px) 100vw, 640px') : bkThumb(s.image)) + '</a><div class="bk-cd-h"><span class="pg-kick">' + esc(text(s.kicker, 60)) + '</span><h3><a href="' + u + '">' + esc(text(s.title, 160)) + '</a></h3></div>' +
        '<div class="bk-cd-b"><p class="bk-cd-d">' + esc(text(s.dek, 260)) + '</p><p class="pg-by">By ' + esc(text(s.author, 60)) + ' · ' + esc(text(s.date, 30)) + '</p>' + (text(s.note, 200) ? '<p class="bk-note">' + esc(text(s.note, 200)) + '</p>' : '') + '<a class="pg-btn bk-cd-btn" href="' + u + '">' + esc(text(s.cta, 40) || 'Read the column') + '</a></div></article>';
    }).join('') + '</div>' + (mi.length ? '<h3 class="bk-gh">' + esc(text(more.label, 60)) + '</h3><ul class="bk-ml">' + mi.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.url)) + '"><small>' + esc(text(m.author, 40)) + ' · ' + esc(text(m.date, 12)) + '</small><b>' + esc(text(m.title, 200)) + '</b></a></li>';
    }).join('') + '</ul>' : '') + '<p class="bk-all"><a class="dk-b2" href="/gatorbait-media-blogs">All current stories</a></p></section>';
  }
  function bkRecruiting(D) {
    var R = obj(D.recruiting); if (!R) return '';
    var teams = list(R.teams, 2).map(obj).filter(Boolean);
    return '<section class="bk-sec bk-recruiting" id="bk-recruiting" aria-labelledby="bk-recruiting-t">' + pgHeadSec('bk-recruiting', text(R.label, 40), text(R.note, 200)) + teams.map(function (t) {
      var ranks = list(t.ranks, 4).filter(Array.isArray), rows = list(t.rows, 8).map(obj).filter(Boolean);
      return '<div class="bk-rt"><h3 class="bk-gh">' + esc(text(t.name, 60)) + '</h3>' + (ranks.length ? '<ul class="bk-rk">' + ranks.map(function (r) { return '<li><span>' + esc(text(r[0], 40)) + '</span><b>' + esc(text(r[1], 12)) + '</b></li>'; }).join('') + '</ul>' : '') +
        '<ul class="bk-rc">' + rows.map(function (p) {
          return '<li><div class="bk-rn"><b>' + esc(text(p.name, 50)) + '</b><span>' + esc(text(p.line, 120)) + '</span></div><div class="bk-rs"><i class="bk-chip">' + esc(text(p.status, 30)) + '</i>' + (text(p.date, 40) ? '<span>' + esc(text(p.date, 40)) + '</span>' : '') + '</div>' +
            (list(p.ratings, 4).length ? '<ul class="bk-rr">' + list(p.ratings, 4).filter(Array.isArray).map(function (r) { return '<li><span>' + esc(text(r[0], 30)) + '</span><b>' + esc(text(r[1], 60)) + '</b></li>'; }).join('') + '</ul>' : '') + (text(p.note, 220) ? '<p class="bk-rnote">' + esc(text(p.note, 220)) + '</p>' : '') + '</li>';
        }).join('') + '</ul>' + (text(t.note, 240) ? '<p class="bk-note">' + esc(text(t.note, 240)) + '</p>' : '') + '</div>';
    }).join('') + (text(R.targets, 300) ? '<p class="bk-lines-p">' + esc(text(R.targets, 300)) + '</p>' : '') + '<div class="bk-sec-a">' + bkBtn(R.url, R.cta, 'pg-btn') + '</div>' + bkSrc(R.source) + '</section>';
  }
  function bkPortal(D) {
    var P = obj(D.portal); if (!P) return '';
    var rows = list(P.rows, 4).map(obj).filter(Boolean);
    return '<section class="bk-sec bk-portal" id="bk-portal" aria-labelledby="bk-portal-t">' + pgHeadSec('bk-portal', text(P.label, 40), text(P.note, 200)) + '<div class="bk-pg">' + rows.map(function (r) {
      return '<article class="bk-pt"><span class="pg-kick">' + esc(text(r.team, 40)) + '</span><dl><div><dt>Window opens</dt><dd>' + esc(text(r.open, 30)) + '</dd></div><div><dt>Window closes</dt><dd>' + esc(text(r.close, 30)) + '</dd></div></dl>' +
        '<p class="bk-pt-s"><b>' + esc(text(r.leaving, 20)) + '</b> ' + esc(text(r.leavingText, 200)) + '</p><p class="bk-pt-s"><b>' + esc(text(r.coming, 20)) + '</b> ' + esc(text(r.comingText, 200)) + '</p></article>';
    }).join('') + '</div><div class="bk-sec-a">' + bkBtn(P.url, P.cta, 'pg-btn') + '</div>' + bkSrc(P.source) + '</section>';
  }
  function bkStandings(D) {
    var S = obj(D.standings), rows = S ? list(S.rows, 20).filter(Array.isArray) : []; if (!rows.length) return '';
    return '<section class="bk-sec bk-standings" id="bk-standings" aria-labelledby="bk-standings-t">' + pgHeadSec('bk-standings', text(S.label, 40), text(S.note, 240)) + '<ol class="bk-st" aria-label="SEC teams, overall record"><li class="bk-st-h" aria-hidden="true"><span>Team</span><span>Overall</span><span>SEC</span><span>AP</span></li>' + rows.map(function (r) {
      return '<li class="' + (text(r[0], 30) === 'Florida' ? 'bk-st-fl' : '') + '"><b>' + esc(text(r[0], 30)) + '</b><span>' + esc(text(r[1], 8)) + '</span><span>' + esc(text(r[2], 8)) + '</span><span>' + esc(text(r[3], 8) || '-') + '</span></li>';
    }).join('') + '</ol>' + bkSrc(S.source) + '</section>';
  }
  function bkAhead(D) {
    var A = obj(D.ahead), gs = A ? list(A.groups, 3).map(obj).filter(function (g) { return g && list(g.rows, 30).length; }) : []; if (!gs.length) return '';
    return '<section class="bk-sec bk-ahead" id="bk-ahead" aria-labelledby="bk-ahead-t">' + pgHeadSec('bk-ahead', text(A.label, 40), text(A.note, 160)) + gs.map(function (g) {
      return '<h3 class="bk-gh">' + esc(text(g.name, 40)) + '</h3><ol class="bk-al">' + list(g.rows, 30).filter(Array.isArray).map(function (r) {
        var where = [text(r[5], 80), text(r[7], 60)].filter(Boolean).join(' · ');
        return '<li><span class="bk-ad">' + esc(text(r[0], 20)) + '</span><b class="bk-ao">' + (text(r[1], 4) ? '<small>' + esc(text(r[1], 4)) + '</small> ' : '') + esc(text(r[2], 60)) + (where ? '<em>' + esc(where) + '</em>' : '') + '</b><span class="bk-at">' + esc(text(r[3], 30)) + '</span><span class="bk-av">' + esc(text(r[4], 30)) + '</span></li>';
      }).join('') + '</ol>';
    }).join('') + bkSrc(A.source) + '</section>';
  }
  function bkGallery(D) {
    var G = obj(D.gallery), items = G ? list(G.items, 4).map(obj).filter(function (p) { return p && media(p); }) : []; if (!items.length) return '';
    return '<section class="bk-sec bk-gallery" id="bk-gallery" aria-labelledby="bk-gallery-t">' + pgHeadSec('bk-gallery', text(G.label, 40), text(G.note, 160)) + '<ul class="bk-gl">' + items.map(function (p) { return '<li><figure>' + bkSq(p) + '<figcaption>' + esc(text(p.caption, 160)) + '</figcaption></figure></li>'; }).join('') + '</ul><p class="bk-cr">' + esc(text(G.credit, 120)) + '</p></section>';
  }
  function bkWomen(D) {
    var W = obj(D.women); if (!W) return '';
    var nxt = list(W.next, 3).filter(Array.isArray), u = bkHref(W.url);
    return '<section class="bk-sec bk-women" id="bk-women" aria-labelledby="bk-women-t">' + pgHeadSec('bk-women', text(W.label, 40), text(W.note, 200)) + '<article class="bk-wm"><p class="bk-wm-r"><b>' + esc(text(W.record, 8)) + '</b><span>Overall</span></p><div class="bk-wm-b"><p class="bk-wm-l"><i class="bk-chip bk-chip-w">' + esc(text(W.lastResult, 2)) + '</i> ' + esc(text(W.last, 120)) + '</p>' +
      '<ul class="bk-then">' + nxt.map(function (t) { return '<li><span>' + esc(text(t[0], 20)) + '</span><b>' + esc(text(t[1], 60)) + '</b><i>' + esc(text(t[2], 60)) + '</i></li>'; }).join('') + '</ul>' + (u ? '<a class="dk-b2" href="' + esc(u) + '">' + esc(text(W.cta, 50)) + '</a>' : '') + '</div></article>' + bkSrc(W.source) + '</section>';
  }
  function bkSignup() {
    // The site's existing signup (src/capture.js, form "GatorBait Email List", double opt-in), the same call the postgame Magazine makes. Tagged "magazine".
    var C = window.GBM_CAPTURE; if (!C || typeof C.html !== 'function') return '';
    var h = ''; try { h = String(C.html('home', { short: true, extra: 'bk-cap' }) || ''); } catch (_) { return ''; }
    return h.replace('data-gbm-capture="home"', 'data-gbm-capture="magazine"').replace(' fp-mod-capture', '');
  }
  function bkJoin(D) {
    var J = obj(D.join) || {}, cards = list(J.cards, 8).map(obj).filter(function (c) { return c && text(c.title, 80) && bkHref(c.url); });
    return '<section class="bk-sec bk-join" id="bk-join" aria-label="Join GatorBait"><div id="bk-signup">' + bkSignup() + '</div>' + bkOffer(J.gift, 'bk-offer-gift') + '<ul class="bk-jc">' + cards.map(function (c) {
      return '<li><a href="' + esc(bkHref(c.url)) + '"' + (/^https?:/.test(bkHref(c.url)) ? ' rel="noopener"' : '') + '><span class="pg-kick">' + esc(text(c.kicker, 30)) + '</span><b>' + esc(text(c.title, 80)) + '</b><span>' + esc(text(c.text, 160)) + '</span><i>' + esc(text(c.cta, 40)) + '</i></a></li>';
    }).join('') + '</ul></section>';
  }
  function bkStrip() {
    return '<aside class="bk-strip" aria-label="Email sign-up"><div><b>Get GatorBait in your inbox</b><span>The free Magazine email: Buddy Martin, game-week packages, Chris Spears photos.</span></div><a class="pg-btn" href="#bk-signup">Sign up free</a></aside>';
  }
  function renderBasketball(D) {
    var P = obj(D.promo) || {};
    return '<i id="pg-cover"></i><div class="pg-wrap dk bk">' + bkTop(D) + pgMast(D) + bkCover(D) + bkBoard(D) + bkNav() + bkOffer(P.top, 'bk-offer-top') + bkNext(D) + bkRecord(D) + bkResults(D) + bkLeaders(D) + bkStories(D) + bkStrip() + bkRecruiting(D) + bkPortal(D) + bkStandings(D) + bkAhead(D) + pgTeamRosters(D) + bkGallery(D) + bkWomen(D) + bkOffer(P.bottom, 'bk-offer-bottom') + bkJoin(D) + pgFoot(D) + '</div>';
  }

  /* PDF email gate (Brenden, Dec. 17): the Download / Print PDF link asks for an email first, with the same consent box and the same
   * Wix form as every other GatorBait signup (src/capture.js, tagged "magazine-pdf"). A reader who already signed up goes straight to the file.
   * Soft gate on purpose: no capture module or no JavaScript means the plain link works. */
  (function bkPdfGate() {
    if (window.__GBM_BK_PDFGATE__) return; window.__GBM_BK_PDFGATE__ = 1;
    var JOINED = 'gbm-capture-joined', panel = null, back = null, fileUrl = '';
    function joinedNow() { try { return !!window.localStorage.getItem(JOINED); } catch (_) { return false; } }
    function pdfLink(t) { var a = t && t.closest ? t.closest('a.pg-pdf') : null; return a && a.closest('#gbm-magazine-page[data-issue$="gators-basketball"]') ? a : null; }
    function build(root) {
      var C = window.GBM_CAPTURE; if (!C || typeof C.html !== 'function') return null;
      var h = ''; try { h = String(C.html('home', { short: true, extra: 'bk-cap bk-gate-cap' }) || ''); } catch (_) { return null; }
      if (h.indexOf('<form') < 0) return null;
      h = h.replace('data-gbm-capture="home"', 'data-gbm-capture="magazine-pdf"').replace(' fp-mod-capture', '');
      var d = document.createElement('div'); d.className = 'bk-gate'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'bk-gate-t');
      d.innerHTML = '<div class="bk-gate-box"><button type="button" class="bk-gate-x" aria-label="Close">×</button><p class="bk-gate-k">Free PDF</p><h2 id="bk-gate-t">Get the PDF. Join the list.</h2><p class="bk-gate-v">Enter your email and say yes to the free GatorBait Magazine email. The download opens right here.</p>' + h + '<p class="bk-gate-done" hidden><b>You are in.</b><a class="pg-btn" href="' + esc(fileUrl) + '" target="_blank" rel="noopener">Download the PDF</a></p></div>';
      d.addEventListener('click', function (e) { if (e.target === d || (e.target.closest && e.target.closest('.bk-gate-x'))) close(); });
      root.appendChild(d); return d;
    }
    function close() { if (!panel) return; panel.hidden = true; document.documentElement.classList.remove('bk-gate-on'); if (back && back.focus) { try { back.focus(); } catch (_) {} } }
    function open(a) {
      var root = a.closest('#gbm-magazine-page'); fileUrl = a.getAttribute('href') || '';
      if (!panel || !panel.isConnected) panel = build(root);
      if (!panel) return false;
      var dl = panel.querySelector('.bk-gate-done a'); if (dl) dl.setAttribute('href', fileUrl);
      back = a; panel.hidden = false; document.documentElement.classList.add('bk-gate-on');
      var inp = panel.querySelector('input[type=email]'); if (inp) { try { inp.focus(); } catch (_) {} }
      return true;
    }
    document.addEventListener('click', function (e) {
      var a = pdfLink(e.target); if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (joinedNow()) return;
      if (open(a)) e.preventDefault();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && !panel.hidden) close(); });
    document.addEventListener('gbm:capture', function (e) {
      var d = e && e.detail; if (!d || d.source !== 'magazine-pdf' || d.outcome !== 'submitted' || !panel) return;
      var done = panel.querySelector('.bk-gate-done'); if (done) { done.hidden = false; var l = done.querySelector('a'); if (l && l.focus) { try { l.focus(); } catch (_) {} } }
    });
  })();
})();
