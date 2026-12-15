const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
 const p=await b.newPage({reducedMotion:'reduce'});
const base='http://127.0.0.1:8791/';
p.on('pageerror',e=>console.log('ERROR',e.message));
p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
await p.goto(base+'?page_id=8');
await p.waitForFunction(()=>document.querySelector('#start')?.onclick);
await p.evaluate(()=>{let now=performance.now();const raf=window.requestAnimationFrame;window.requestAnimationFrame=cb=>{if(cb.name==='loop'){window.fly=cb;return -1}return raf(cb)};window.step=n=>{now=Math.max(now,performance.now());for(let i=0;i<n;i++)window.fly(now+=100)}});
await p.click('#start');await p.keyboard.press('g');await p.keyboard.press('f');
await p.evaluate(()=>step(28));
let png=await p.locator('canvas').evaluate(c=>c.toDataURL('image/png').split(',')[1]);
await require('sharp')(Buffer.from(png,'base64')).webp({quality:91}).toFile('../instrument-flight/assets/img/preview.webp');
await p.keyboard.press('p');console.log(await p.innerText('.brief'));
await p.click('#start');
await p.evaluate(()=>step(450));console.log(await p.innerText('.brief'));
await p.selectOption('#level',{index:2});
await p.click('#start');await p.keyboard.press('g');await p.keyboard.press('f');
await p.keyboard.down('ArrowLeft');await p.evaluate(()=>step(5));await p.keyboard.up('ArrowLeft');await p.evaluate(()=>{for(let i=0;i<400;i++){step(1);if(document.querySelector('[role=status]').textContent.includes('Minimums'))break}});
console.log(await p.innerText('[role=status]'));await p.keyboard.press('Space');await p.evaluate(()=>step(50));console.log(await p.innerText('.brief'));
for(const path of ['','?cat=3']){
 await p.goto(base+path);await p.evaluate(()=>document.fonts.ready);
 console.log(path,await p.title(),await p.locator('h1').count());
 for(const width of [320,375,768,1024,1280,1536]){
 await p.setViewportSize({width,height:900});
 let wide=await p.evaluate(()=>document.body.scrollWidth);
 if(wide!==width) console.log('overflow',width,wide,await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(-5).map(e=>e.className)));
 if(width===375||width===1280)await p.screenshot({path:'shot'+width+path.slice(-2).replace('=','')+'.jpg'});
 }
 if(!path){
 await p.click('#toggle');await p.keyboard.press('Shift+Tab');console.log('focus',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,80)));await p.keyboard.press('Escape');
 await p.setViewportSize({width:1200,height:900});await p.screenshot({path:'../instrument-flight/screenshot.png'});
 }
 await p.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
 console.log(JSON.stringify(await p.evaluate(async()=> (await axe.run({runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target)]))));
}
await b.close()
})().catch(e=>{console.log(e);process.exit(1)})

