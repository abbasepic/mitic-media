const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/index.html');await p.evaluate(()=>document.fonts.ready);
const ts=JSON.parse(process.argv[2]);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.waitForTimeout(30);await p.screenshot({path:`st_${t}.png`});}
await b.close()})();
