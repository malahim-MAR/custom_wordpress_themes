const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
 const p=await b.newPage({reducedMotion:'reduce'});
 p.on('pageerror',e=>console.log(e.message));
const base='http://127.0.0.1:8791/';
const sizes=[[320,568],[375,812],[768,1024],[1024,768],[1280,840],[1536,960],[667,375]];
p.on('response',r=>{if(r.status()>399)console.log(r.url(),r.status())});
for(const path of ['','?page_id=8','?page_id=5','?page_id=6','?page_id=7','?p=1']){
 await p.goto(base+path);await p.evaluate(()=>document.fonts.ready);
 console.log(path,await p.title(),await p.evaluate(()=>document.querySelector('h1')?.innerText));
 if(path.endsWith('8')){
  console.log('header, footer, links',await p.locator('header,footer').count(),await p.locator('a').count());
  await p.setViewportSize({width:1280,height:800});await p.screenshot({path:'start.jpg'});
  await p.click('#start');await p.keyboard.press('g');await p.keyboard.press('f');
 }
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height});
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log('overflow',width);
  if(path===''||path.endsWith('8')){
   await p.waitForTimeout(120);
   await p.screenshot({path:(path?'g':'h')+width+'.jpg'});
  }
 }
 if(!path){
  await p.setViewportSize({width:1200,height:900});
  await p.screenshot({path:'../instrument-flight/screenshot.png'});
  await p.screenshot({path:'full.jpg',fullPage:true});
  await p.click('#toggle');await p.keyboard.press('Escape');await p.click('#chapter-6 summary');console.log('open',await p.locator('#chapter-6').evaluate(x=>x.open));
 }
 if(path.endsWith('8')){
  await p.keyboard.press('p'); console.log(await p.innerText('.brief h1'));await p.click('#start');
  await p.click('.back'); console.log('back',p.url());
 }
}
await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
