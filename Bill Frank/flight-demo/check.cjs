const {chromium}=require('../tmp/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
const p=await b.newPage({viewport:{width:1200,height:675}});
 p.setDefaultTimeout(120000);p.on('pageerror',e=>console.log(e.message.slice(0,500)));
 await p.addInitScript(()=>{let time=0;window.requestAnimationFrame=cb=>{window.cb=cb;return 1};window.advance=n=>{time=Math.max(time,performance.now());for(let i=0;i<n;i++)window.cb(time+=150)}});
 await p.goto(require('url').pathToFileURL(require('path').resolve('../Fly the Approach.html')).href);
 await p.evaluate(()=>{document.querySelector('#launch').click();advance(2)});
 await p.screenshot({path:'new.jpg',quality:92,timeout:90000});
 console.log(await p.innerText('#guidance'));
 await p.setViewportSize({width:640,height:360});
 await p.evaluate(()=>advance(50));
 await p.screenshot({path:'near.jpg',timeout:90000});
 await p.evaluate(()=>advance(85));await p.screenshot({path:"touch.jpg",timeout:120000});
 console.log(await p.innerText('#guidance'));
 await p.evaluate(()=>{document.querySelector('#brake').click();advance(50)});
 console.log(await p.innerText('#modal'));
 await b.close()
})().catch(e=>{console.log(e);process.exit(1)})

