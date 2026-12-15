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
await p.waitForTimeout(300);await p.evaluate(()=>step(28));
let png=await p.locator('canvas').evaluate(c=>c.toDataURL('image/png').split(',')[1]);
await require('sharp')(Buffer.from(png,'base64')).webp({quality:91}).toFile('../instrument-flight/assets/img/preview.webp');
await p.keyboard.press('p');console.log(await p.innerText('.brief'));
await p.click('#start');
await p.evaluate(()=>step(450));console.log(await p.innerText('.brief'));
await p.selectOption('#level',{index:2});
await p.click('#start');await p.keyboard.press('g');await p.keyboard.press('f');
await p.keyboard.down('ArrowLeft');await p.evaluate(()=>step(5));await p.keyboard.up('ArrowLeft');await p.evaluate(()=>{for(let i=0;i<400;i++){step(1);if(document.querySelector('[role=status]').textContent.includes('Minimums'))break}});
console.log(await p.innerText('[role=status]'));await p.keyboard.press('Space');await p.evaluate(()=>step(50));console.log(await p.innerText('.brief'));
await p.setViewportSize({width:375,height:812});
await p.selectOption('#level',{index:0});await p.click('#start');await p.waitForTimeout(200);await p.evaluate(()=>step(22));await p.screenshot({path:'tall.jpg'});
await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(200);await p.evaluate(()=>step(12));await p.screenshot({path:'../Simulator.jpg',quality:92});
await p.goto(base);await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();await p.waitForTimeout(1150);
console.log(await p.evaluate(()=>[document.fonts.check('700 50px Barlow'),getComputedStyle(document.body).fontFamily,document.querySelectorAll('.waiting').length]));
await p.locator('#chapter-6').scrollIntoViewIfNeeded();await p.waitForTimeout(1050);console.log('revealed',await p.locator('#chapter-6').evaluate(el=>getComputedStyle(el).opacity));
await p.emulateMedia({reducedMotion:'reduce'});await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);await p.screenshot({path:'../Homepage.jpg',fullPage:true,quality:93});
await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
