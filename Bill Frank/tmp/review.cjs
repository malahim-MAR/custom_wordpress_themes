const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
 const root=process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248';
 const b=await chromium.launch({executablePath:root+'/'+fs.readdirSync(root,{recursive:true}).find(s=>/headless.shell.exe$/.test(s))});
 const p=await b.newPage({reducedMotion:'reduce'});
 p.on('pageerror',e=>console.error(e.message));
 p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
 await p.goto('http://127.0.0.1:8791/');
 const links=await p.locator('.sitefoot nav a').evaluateAll(a=>a.map(x=>x.href));console.log(links);
 for(const [width,height] of [[320,640],[390,844],[768,960],[1440,900]]){
  await p.setViewportSize({width,height});await p.evaluate(()=>document.fonts.ready);
  console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('.hero').clientHeight]));
  await p.screenshot({path:'home'+width+'.jpg',quality:90});
 }
 await p.screenshot({path:'../Homepage.jpg',fullPage:true,quality:91});
 for(const url of links.slice(1)){
  await p.goto(url);console.log(await p.title(),await p.locator('body').evaluate(e=>e.scrollWidth));
 }
 const game=p.frameLocator('iframe');
 await game.locator('#free').click({timeout:12000});await game.locator('#launch').click();console.log(await game.locator('#guidance').innerText());
 await p.screenshot({path:'../Simulator.jpg',quality:91});
 await b.close();
})().catch(e=>{console.error(e.message);process.exit(1)})
