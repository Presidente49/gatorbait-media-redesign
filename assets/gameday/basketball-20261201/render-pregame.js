const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [f,w,h,o] of [['pregame-cover',1600,900,'pregame-cover-1600x900.png'],['feed',1080,1350,'feed-1080x1350.png'],['story',1080,1920,'story-1080x1920.png']].filter(x=>!process.argv[2]||x[0]===process.argv[2])){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});await p.goto('file://'+__dirname+'/'+f+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:o});}
await b.close()})();
