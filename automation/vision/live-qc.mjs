import { chromium, devices } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { hasStandardWixConsentCopy, selectPrivacyPreservingConsentControl } from './live-qc-consent.mjs';

const OUT='build/live-site-vision';
mkdirSync(OUT,{recursive:true});

const TARGETS=[
  {
    name:'home',
    url:'https://www.gatorbaitmedia.com/',
    root:'#gbm-live',
    expectedText:"The Cowboy Doesn’t Talk Very Often But His Actions Speak Even Louder"
  },
  {
    // The Saturday game-day opener, forced by query so it is checked on production before kickoff.
    name:'home-gameday',
    url:'https://www.gatorbaitmedia.com/?gbm_fp=gameday',
    root:'#gbm-live',
    expectedText:"The Cowboy Doesn’t Talk Very Often But His Actions Speak Even Louder"
  },
  {
    name:'magazine',
    url:'https://www.gatorbaitmedia.com/magazine',
    root:'#gbm-magazine-page',
    expectedText:"The Cowboy Doesn’t Talk Very Often But His Actions Speak Even Louder"
  },
  {
    name:'article',
    url:"https://www.gatorbaitmedia.com/post/the-cowboy-doesn-t-talk-very-often-but-his-actions-speak-even-louder",
    root:null,
    expectedText:"The Cowboy Doesn’t Talk Very Often But His Actions Speak Even Louder"
  }
];

// The engine is Chromium; the phone UA/geometry do not establish Safari coverage.
const IOS_UA=devices['iPhone 13'].userAgent;
function phone(width,height){
  return {
    userAgent:IOS_UA,
    viewport:{width,height},
    screen:{width,height},
    deviceScaleFactor:2,
    isMobile:true,
    hasTouch:true
  };
}
const PROFILES=[
  {name:'phone320',expectedWidth:320,context:phone(320,740)},
  {name:'phone390',expectedWidth:390,context:phone(390,844)},
  {name:'phone430',expectedWidth:430,context:phone(430,932)},
  // A real Chrome UA: with the default HeadlessChrome UA, Wix answered with an older cached snapshot for a
  // while after an embed update (Sept. 30), which real browsers did not get.
  {name:'desktop',expectedWidth:1365,context:{userAgent:devices['Desktop Chrome'].userAgent,viewport:{width:1365,height:900},screen:{width:1365,height:900},deviceScaleFactor:1}}
];

async function dismissStandardConsentPanel(page) {
  const panelState = () => {
    const visible = el => {
      if (!el) return false;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > 0 && rect.width > 0 && rect.height > 0;
    };
    const panels = [...document.querySelectorAll('body *')].filter(el => {
      if (!visible(el)) return false;
      const text = (el.innerText || '').replace(/\s+/g, ' ').trim();
      const position = getComputedStyle(el).position;
      return (position === 'fixed' || position === 'sticky') && text.includes('Accept All') && text.includes('Decline All') && text.includes('Settings');
    });
    panels.sort((a, b) => {
      const ar = a.getBoundingClientRect(), br = b.getBoundingClientRect();
      return (ar.width * ar.height) - (br.width * br.height);
    });
    const panel = panels[0];
    return panel ? { visible: true, text: (panel.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 300) } : { visible: false };
  };
  const before = await page.evaluate(panelState);
  if (!before.visible || !hasStandardWixConsentCopy(before.text)) return { state: 'not-present' };

  const controls = page.locator('button,[role="button"],input[type="button"],input[type="submit"]');
  const labels = await controls.evaluateAll(elements => elements.map(el => {
    const inputValue = el instanceof HTMLInputElement ? el.value : '';
    return { label: el.getAttribute('aria-label') || inputValue || el.textContent || '' };
  }));
  const selected = selectPrivacyPreservingConsentControl(labels);
  if (!selected) return { state: 'present-no-decline-control' };

  try {
    await controls.nth(selected.index).click({ timeout: 4000 });
    await page.waitForTimeout(500);
    const after = await page.evaluate(panelState);
    if (after.visible) return { state: 'present-decline-failed' };
    return { state: 'declined-and-dismissed' };
  } catch (error) {
    return { state: 'present-decline-failed', error: String(error).slice(0, 160) };
  }
}

function audit(input){
  const target=input.target;
  const requestedWidth=input.requestedWidth;
  const root=target.root?document.querySelector(target.root):null;
  const nativePages=document.querySelector('#SITE_PAGES');
  const bodyText=(document.body?.innerText||'').replace(/\s+/g,' ').trim();
  const viewport=innerWidth;
  const visible=el=>{
    if(!el)return false;
    const s=getComputedStyle(el),r=el.getBoundingClientRect();
    return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity||1)>0&&r.width>0&&r.height>0;
  };

  const images=[...document.images].map(img=>{
    const r=img.getBoundingClientRect();
    return {
      src:(img.currentSrc||img.src||'').slice(0,180),
      alt:img.alt||'',
      loaded:img.complete&&img.naturalWidth>0,
      width:Math.round(r.width),
      height:Math.round(r.height),
      top:Math.round(r.top+scrollY),
      visible:visible(img)
    };
  });

  const visibleImages=images.filter(i=>i.visible&&i.top<innerHeight*2);
  const headlines=[...document.querySelectorAll('h1,h2,h3')]
    .filter(visible)
    .map(el=>{
      const r=el.getBoundingClientRect();
      return {text:(el.textContent||'').replace(/\s+/g,' ').trim().slice(0,180),top:Math.round(r.top+scrollY),height:Math.round(r.height)};
    })
    .filter(x=>x.text)
    .sort((a,b)=>a.top-b.top);

  const hard=[];
  const warnings=[];

  if(Math.abs(innerWidth-requestedWidth)>4){
    hard.push('requested '+requestedWidth+'px profile rendered '+innerWidth+'px layout viewport');
  }
  const rootPresent=target.root?Boolean(root):true;
  const rootVisible=target.root?visible(root):true;
  if(target.root&&!rootPresent)hard.push('expected presentation root missing: '+target.root);
  if(target.root&&rootPresent&&!rootVisible)hard.push('expected presentation root not visible: '+target.root);

  const nativeVisible=visible(nativePages);
  const isHome=target.name==='home'||target.name==='home-gameday';
  if(isHome&&rootVisible&&nativeVisible)hard.push('home custom surface and native #SITE_PAGES are both visible');
  if(isHome&&rootPresent){
    const road=document.querySelector('#gbm-road');
    if(!road)warnings.push('season band #gbm-road not rendered');
    else if(road.querySelectorAll('.g').length<3)warnings.push('season band has '+road.querySelectorAll('.g').length+' games');
  }
  if(target.name==='home-gameday'&&rootPresent){
    const tn=document.querySelector('.fp-tunnel');
    const stamped=Boolean(document.querySelector('#gbm-live')?.getAttribute('data-fp-build'));
    if(!tn){if(stamped)hard.push('game-day tunnel missing');else warnings.push('game-day tunnel missing on an unstamped build (before rev 28)');}
    else{
      const cd=tn.querySelector('[data-fp-count]');
      if(tn.dataset.phase==='pre'&&!/\d/.test(cd?.textContent||''))warnings.push('tunnel countdown empty');
      const r=tn.getBoundingClientRect();
      if(r.width>innerWidth+2)hard.push('tunnel wider than viewport');
    }
  }
  if(target.name==='magazine'&&rootVisible&&nativeVisible)hard.push('Magazine custom surface and native #SITE_PAGES are both visible');

  const sideways=document.documentElement.scrollWidth>viewport+2;
  if(sideways)hard.push('document scrollWidth exceeds viewport');

  const want=(target.expectedAny&&target.expectedAny.length?target.expectedAny:[target.expectedText]);
  const lowerBody=bodyText.toLowerCase();
  const textMatch=want.some(w=>lowerBody.includes(String(w).toLowerCase()));
  if(!textMatch)hard.push('expected current story text missing');

  {const own=src=>/^(https?:)?\/\/([^/]+\.)?(gatorbaitmedia\.com|wixstatic\.com|wixmp\.com|presidente49\.github\.io)\//i.test(src)||!/^(https?:)?\/\//i.test(src);
  const bad=visibleImages.filter(i=>!i.loaded),ownBad=bad.filter(i=>own(i.src)),extBad=bad.filter(i=>!own(i.src));
  // Our own images must load. Third-party CDNs (for example YouTube thumbnails) can refuse the CI runner, so they are warnings.
  if(ownBad.length)hard.push('visible image failed to load in first two screens: '+ownBad.slice(0,3).map(i=>i.src).join(' | '));
  if(extBad.length)warnings.push('third-party image did not load in CI (not counted as a failure): '+extBad.slice(0,3).map(i=>i.src).join(' | '));}
  if(!visibleImages.length)warnings.push('no visible image detected in first two screens');
  // Inspect reserved story-photo boxes, including hidden/fpFailed images and lower lazy cards.
  // Filtering by image visibility previously let the destructive seven-second fallback pass QC.
  // The Gazette/Broadcast homepage (#gbm-live.gbm-gazette) has no .fp-* boxes: its photos are the lead figure and the
  // newsroom cards. A story without a cover has no <img> and is not a failure; a broken or hidden <img> is. Containers
  // the skin hides (display:none) are not expected to show photos.
  const gazette=Boolean(root&&root.classList.contains('gbm-gazette'));
  const photoBoxes=isHome&&root?(gazette?[...root.querySelectorAll('.sh-lead figure,.sh-coverage article')].filter(visible):[...root.querySelectorAll('.fp-frame[href*="/post/"],.fp-story-photo')]):[];
  // The Night look (deploy/night-look-live) paints #gbn-front over the old homepage. Every story photo in it must load,
  // including the ones reached by swiping sideways; the run scrolls each into view first.
  const night=isHome?document.querySelector('#gbn-front'):null;
  if(night&&visible(night))photoBoxes.splice(0,photoBoxes.length,...night.querySelectorAll('.ph'));
  const storyPhotos=photoBoxes.map(box=>({box,img:box.querySelector('img')})).filter(x=>!gazette||x.img).map(({img})=>{
    return {alt:img?.alt||'',loaded:Boolean(img&&img.complete&&img.naturalWidth>0),hidden:Boolean(img&&img.hidden),failed:img?.dataset.fpFailed||null,visible:visible(img)};
  });
  if(isHome&&rootPresent){
    if(!storyPhotos.length)hard.push('expected homepage story photographs missing');
    const missing=storyPhotos.filter(i=>!i.loaded||i.hidden||i.failed||!i.visible);
    if(missing.length)hard.push(missing.length+' of '+storyPhotos.length+' expected story photographs missing, hidden or unloaded after scrolling');
  }

  const inspected=[];
  for(const el of document.querySelectorAll('h1,h2,h3,[data-hook],[data-testid]')){
    const txt=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(!txt||!txt.toLowerCase().includes('the cowboy doesn')) continue;
    const cs=getComputedStyle(el),r=el.getBoundingClientRect();
    inspected.push({
      tag:el.tagName.toLowerCase(),
      id:el.id||null,
      cls:typeof el.className==='string'?el.className.slice(0,180):null,
      dataHook:el.getAttribute('data-hook'),
      dataTestid:el.getAttribute('data-testid'),
      fontSize:cs.fontSize,
      lineHeight:cs.lineHeight,
      fontFamily:cs.fontFamily,
      fontWeight:cs.fontWeight,
      width:Math.round(r.width),
      height:Math.round(r.height),
      top:Math.round(r.top+scrollY),
      visible:visible(el)
    });
  }
  const articleTitleCandidates=inspected.slice(0,12);

  const consentCandidates=[];
  for(const el of document.querySelectorAll('body *')){
    const txt=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(!txt||!txt.includes('We use cookies for site performance and analytics')) continue;
    const cs=getComputedStyle(el),r=el.getBoundingClientRect();
    if(!visible(el)) continue;
    consentCandidates.push({
      tag:el.tagName.toLowerCase(),
      id:el.id||null,
      cls:typeof el.className==='string'?el.className.slice(0,180):null,
      dataHook:el.getAttribute('data-hook'),
      dataTestid:el.getAttribute('data-testid'),
      position:cs.position,
      zIndex:cs.zIndex,
      width:Math.round(r.width),
      height:Math.round(r.height),
      top:Math.round(r.top),
      bottom:Math.round(innerHeight-r.bottom)
    });
  }
  consentCandidates.sort((a,b)=>a.height-b.height);
  const consentDiagnostics=consentCandidates.slice(0,8);

  const first=headlines[0]||null;
  const firstHeadingEl=[...document.querySelectorAll('h1,h2,h3')].filter(visible).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)[0]||null;
  const firstBodyEl=[...document.querySelectorAll('p,li')].find(el=>visible(el)&&(el.textContent||'').trim().length>80)||null;
  const typeSample={
    heading:firstHeadingEl?{
      family:getComputedStyle(firstHeadingEl).fontFamily,
      size:getComputedStyle(firstHeadingEl).fontSize,
      weight:getComputedStyle(firstHeadingEl).fontWeight
    }:null,
    body:firstBodyEl?{
      family:getComputedStyle(firstBodyEl).fontFamily,
      size:getComputedStyle(firstBodyEl).fontSize,
      weight:getComputedStyle(firstBodyEl).fontWeight
    }:null
  };
  if(!first)hard.push('no visible headline detected');
  else if(first.top>innerHeight*1.25)warnings.push('first visible headline starts below first screen');

  // Wix consent is legally required, but the first layer still needs to behave
  // like a conventional compact publisher banner. Find the smallest visible
  // fixed/sticky container that owns Accept All + Decline All + Settings.
  let consent=null;
  const candidates=[...document.querySelectorAll('body *')].filter(el=>{
    if(!visible(el))return false;
    const text=(el.innerText||'').replace(/\s+/g,' ').trim();
    if(!text.includes('Accept All')||!text.includes('Decline All')||!text.includes('Settings'))return false;
    const pos=getComputedStyle(el).position;
    return pos==='fixed'||pos==='sticky';
  });
  candidates.sort((a,b)=>{
    const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
    return (ar.width*ar.height)-(br.width*br.height);
  });
  if(candidates[0]){
    const el=candidates[0],r=el.getBoundingClientRect();
    consent={
      height:Math.round(r.height),
      top:Math.round(r.top),
      ratio:Number((r.height/innerHeight).toFixed(3)),
      text:(el.innerText||'').replace(/\s+/g,' ').trim().slice(0,220)
    };
    if(innerWidth<=600&&consent.ratio>0.35){
      hard.push('mobile cookie consent panel consumes '+Math.round(consent.ratio*100)+'% of viewport height');
    }
    if(first){
      const hs=[...document.querySelectorAll('h1,h2,h3')].filter(visible).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top)[0];
      if(hs){
        const h=hs.getBoundingClientRect();
        const overlaps=h.bottom>r.top&&h.top<r.bottom&&h.right>r.left&&h.left<r.right;
        if(overlaps)hard.push('cookie consent panel overlaps first visible headline');
      }
    }
  }

  let small=0;
  for(const el of document.querySelectorAll('a,button,[role="button"]')){
    if(!visible(el))continue;
    const r=el.getBoundingClientRect();
    if(r.height<44||r.width<24)small++;
  }
  if(small>10)warnings.push(small+' interactive targets below 44px guideline');

  const viewportMeta=document.querySelector('meta[name="viewport"]')?.getAttribute('content')||null;
  // Which front-page build ran: the loader's pinned commit as served in the HTML and the renderer's build stamp.
  const loaderSrc=(document.documentElement.outerHTML.match(/front-page-2026 src=([0-9a-f]+)/)||[])[1]||null;
  const fpBuild=document.querySelector('#gbm-live')?.getAttribute('data-fp-build')||null;
  return {
    url:location.href,
    loaderSrc,
    fpBuild,
    viewportMeta,
    screen:{width:screen.width,height:screen.height},
    outer:{width:outerWidth,height:outerHeight},
    visualViewport:window.visualViewport?{width:Math.round(window.visualViewport.width),height:Math.round(window.visualViewport.height),scale:window.visualViewport.scale}:null,
    viewport:{width:innerWidth,height:innerHeight},
    layoutWidth:document.documentElement.scrollWidth,
    rootPresent,
    rootVisible,
    nativePagesVisible:nativeVisible,
    expectedTextPresent:textMatch,
    firstHeadline:first,
    typeSample,
    articleTitleCandidates,
    consentCandidates:consentDiagnostics,
    visibleImages:visibleImages.slice(0,8),
    storyPhotos,
    smallTapTargets:small,
    hard,
    consent,
    warnings
  };
}

// The homepage and Magazine lead with the newest Buddy Martin post from the live feed, so the
// expected story follows that feed; the constants above remain the fallback when it is unreachable.
let RECENT_TITLES=[];
async function currentBuddyLeads(){
  try{
    const res=await fetch('https://www.gatorbaitmedia.com/blog-feed.xml',{signal:AbortSignal.timeout(15000)});
    if(!res.ok)return null;
    const xml=await res.text();
    const decode=s=>s.replace(/^<!\[CDATA\[|\]\]>$/g,'').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();
    const tag=(item,name)=>{const m=item.match(new RegExp('<'+name+'[^>]*>([\\s\\S]*?)</'+name+'>'));return m?decode(m[1]):'';};
    const posts=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m=>({title:tag(m[1],'title'),url:tag(m[1],'link'),author:tag(m[1],'dc:creator'),date:Date.parse(tag(m[1],'pubDate'))}))
      .filter(p=>p.title&&/^https:\/\/www\.gatorbaitmedia\.com\/post\//.test(p.url)&&Number.isFinite(p.date)).sort((a,b)=>b.date-a.date);
    RECENT_TITLES=posts.slice(0,12).map(p=>p.title);
    return posts.filter(p=>/buddy martin/i.test(p.author)).slice(0,3);
  }catch{return [];}
}
const leads=await currentBuddyLeads();
const lead=leads[0]||null;
if(lead){
  for(const t of TARGETS)t.expectedText=lead.title;
  // The Magazine is an edition: its lead is a curated Buddy Martin story that may be a day or two behind the home lead.
  // It must show a current story (one of the 12 newest posts in the live feed), so a stale or empty Magazine still fails.
  TARGETS.find(t=>t.name==='magazine').expectedAny=[...new Set([...leads.map(p=>p.title),...RECENT_TITLES])];
  TARGETS.find(t=>t.name==='article').url=lead.url;
}

// The latest recorded Home Code loader (deploy/front-page-2026/README.md, "rev N: loader pinned to <sha>").
let expectedLoader=null;
try{
  const readme=readFileSync('deploy/front-page-2026/README.md','utf8');
  const revs=[...readme.matchAll(/^- rev \d+:.*?home-code-loader-([0-9a-f]{7,})\.html/gm)];
  if(revs.length)expectedLoader=revs[revs.length-1][1];
}catch{}

const browser=await chromium.launch();
const report={capturedAt:new Date().toISOString(),browser:'Chromium (phone UA/touch emulation, not Safari)',runs:[],hardFailureCount:0,expectedLoader};

for(const profile of PROFILES){
  for(const target of TARGETS){
    const context=await browser.newContext(profile.context);
    const page=await context.newPage();
    const consoleErrors=[];
    const networkFailures=[];
    page.on('pageerror',e=>consoleErrors.push(String(e).slice(0,220)));
    page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text().slice(0,220));});
    page.on('requestfailed',req=>{
      networkFailures.push({url:req.url().slice(0,260),error:req.failure()?.errorText||'request failed'});
    });
    page.on('response',res=>{
      if(res.status()>=400)networkFailures.push({url:res.url().slice(0,260),status:res.status()});
    });
    let status=null;
    try{
      const response=await page.goto(target.url,{waitUntil:'load',timeout:45000});
      status=response?.status()??null;
      await page.waitForTimeout(8000);
      const consentDismissal=await dismissStandardConsentPanel(page);
      if(target.name==='home'||target.name==='home-gameday'){
        const boxes=page.locator('#gbm-live .fp-frame[href*="/post/"],#gbm-live .fp-story-photo,#gbm-live.gbm-gazette .sh-lead figure,#gbm-live.gbm-gazette .sh-coverage article,#gbn-front .ph');
        for(let i=0;i<await boxes.count();i++)await boxes.nth(i).scrollIntoViewIfNeeded({timeout:4000}).catch(()=>{});
        await page.waitForFunction(()=>[...document.querySelectorAll('#gbm-live .fp-frame[href*="/post/"] img,#gbm-live .fp-story-photo img,#gbm-live.gbm-gazette .sh-lead figure img,#gbm-live.gbm-gazette .sh-coverage article img,#gbn-front .ph img')].filter(i=>i.getClientRects().length).every(i=>i.complete&&i.naturalWidth>0),null,{timeout:15000}).catch(()=>{});
        await page.evaluate(()=>scrollTo(0,0));
      }
      // Every target: scroll through the first two screens so lazy images request, then wait (up to 15 s) for each
      // visible image in that range to finish. A genuinely broken image still fails the audit after the wait.
      await page.evaluate(async()=>{const h=innerHeight*2,step=Math.max(200,Math.round(innerHeight/2));for(let y=0;y<=h;y+=step){scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}});
      await page.waitForFunction(()=>[...document.images].filter(i=>{const r=i.getBoundingClientRect(),s=getComputedStyle(i);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&(r.top+scrollY)<innerHeight*2;}).every(i=>i.complete&&i.naturalWidth>0),null,{timeout:15000}).catch(()=>{});
      await page.evaluate(()=>scrollTo(0,0));
      const shot=OUT+'/'+target.name+'-'+profile.name+'.jpg';
      await page.screenshot({path:shot,type:'jpeg',quality:70,fullPage:false});
      const result=await page.evaluate(audit,{target,requestedWidth:profile.expectedWidth});
      result.consentDismissal=consentDismissal;
      let viewportCandidate=null;
      if(profile.expectedWidth<=600&&Math.abs(result.viewport.width-profile.expectedWidth)>4){
        viewportCandidate=await page.evaluate(async expectedWidth=>{
          const meta=document.querySelector('meta[name="viewport"]');
          const before=meta?.getAttribute('content')||null;
          if(meta)meta.setAttribute('content','width=device-width, initial-scale=1, viewport-fit=cover');
          await new Promise(r=>setTimeout(r,750));
          const root=document.querySelector('#gbm-live,#gbm-magazine-page,#SITE_PAGES');
          const rr=root?.getBoundingClientRect();
          return {
            expectedWidth,
            metaBefore:before,
            metaAfter:meta?.getAttribute('content')||null,
            innerWidth,
            layoutWidth:document.documentElement.scrollWidth,
            screenWidth:screen.width,
            visualViewportWidth:window.visualViewport?Math.round(window.visualViewport.width):null,
            rootWidth:rr?Math.round(rr.width):null,
            horizontalOverflow:document.documentElement.scrollWidth>innerWidth+2
          };
        },profile.expectedWidth);
        const candidateShot=OUT+'/'+target.name+'-'+profile.name+'-viewport-candidate.jpg';
        await page.screenshot({path:candidateShot,type:'jpeg',quality:70,fullPage:false});
        viewportCandidate.screenshot=candidateShot;
      }
      if(status!==200)result.hard.push('HTTP status '+status);
      // Wix edges kept serving an older embed revision for a while after a PATCH (Sept. 30), so say which loader ran.
      if(result.loaderSrc&&expectedLoader&&result.loaderSrc!==expectedLoader)result.warnings.push('production served loader src='+result.loaderSrc+', latest recorded rev pins '+expectedLoader+' (edge cache lag or an unrecorded change)');
      // Production before rev 28 has no game-day opener: ?gbm_fp=gameday only shows the empty pre-game board, which
      // pushes the lead headline under the cookie panel. Until a stamped build is live, that audit is advisory.
      if(target.name==='home-gameday'&&!result.fpBuild&&result.hard.length){
        result.warnings.push('game-day audit relaxed on an unstamped build (before rev 28): '+result.hard.join('; '));
        result.hard=[];
      }
      report.hardFailureCount+=result.hard.length;
      report.runs.push({target:target.name,profile:profile.name,requestedWidth:profile.expectedWidth,status,screenshot:shot,viewportCandidate,consoleErrors:consoleErrors.slice(0,6),networkFailures:networkFailures.slice(0,10),...result});
    }catch(error){
      report.hardFailureCount++;
      report.runs.push({target:target.name,profile:profile.name,status,error:String(error).slice(0,300),hard:['navigation/audit failed']});
    }
    await context.close();
  }
}
await browser.close();

writeFileSync(OUT+'/report.json',JSON.stringify(report,null,2));
const lines=['# GatorBait live visual QC','',report.capturedAt,''];
for(const r of report.runs){
  lines.push('## '+r.target+' · '+r.profile);
  if(r.error){lines.push('- HARD: '+r.error,'');continue;}
  lines.push('- HTTP: '+r.status);
  if(r.loaderSrc||r.fpBuild)lines.push('- front page: loader src='+(r.loaderSrc||'n/a')+' · build '+(r.fpBuild||'n/a'));
  lines.push('- requested/rendered viewport: '+r.requestedWidth+' / '+r.viewport.width+'×'+r.viewport.height+'; layout width '+r.layoutWidth);
  lines.push('- viewport meta: '+r.viewportMeta);
  lines.push('- screen / visual viewport: '+r.screen.width+' / '+(r.visualViewport?r.visualViewport.width:'n/a'));
  if(r.viewportCandidate)lines.push('- test-only device-width candidate: '+JSON.stringify(r.viewportCandidate));
  lines.push('- expected text: '+r.expectedTextPresent);
  lines.push('- presentation root: '+r.rootPresent+' / visible '+r.rootVisible);
  lines.push('- native pages visible: '+r.nativePagesVisible);
  lines.push('- first headline: '+(r.firstHeadline?('y='+r.firstHeadline.top+' — '+r.firstHeadline.text):'NONE'));
  if(r.typeSample)lines.push('- computed type: '+JSON.stringify(r.typeSample));
  if(r.articleTitleCandidates?.length) lines.push('- article title candidate: '+JSON.stringify(r.articleTitleCandidates[0]));
  if(r.consentDismissal) lines.push('- consent dismissal: '+JSON.stringify(r.consentDismissal));
  if(r.consentCandidates?.length) lines.push('- consent candidate: '+JSON.stringify(r.consentCandidates[0]));
  lines.push('- visible images first two screens: '+r.visibleImages.length);
  if(r.consent)lines.push('- cookie consent: '+r.consent.height+'px ('+Math.round(r.consent.ratio*100)+'% of viewport height)');
  if(r.hard.length)for(const f of r.hard){lines.push('- **HARD:** '+f);console.log('::error title=live-qc hard failure::'+String(f).replace(/[\r\n%]+/g,' ').slice(0,400));}
  if(r.warnings.length)for(const f of r.warnings)lines.push('- warning: '+f);
  if(r.consoleErrors.length)lines.push('- console errors recorded: '+r.consoleErrors.length);
  if(r.networkFailures?.length)lines.push('- failed/4xx network requests recorded: '+r.networkFailures.length);
  lines.push('');
}
lines.push('**Hard failures: '+report.hardFailureCount+'**');
writeFileSync(OUT+'/REPORT.md',lines.join('\n'));
console.log(lines.join('\n'));
if(report.hardFailureCount)process.exit(1);
