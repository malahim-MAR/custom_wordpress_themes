const {chromium}=require('../tmp/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
const p=await b.newPage({viewport:{width:1200,height:675}});
 p.on('pageerror',e=>console.log(e.message.slice(0,500)));
 await p.addInitScript(()=>{let time=0;
 // Skip intermediate GPU draws during accelerated playback.
 for(const key of ['drawElements','drawArrays']){
  const proto=WebGL2RenderingContext.prototype,draw=proto[key];
  proto[key]=function(...args){if(!window.skip)return draw.apply(this,args)};
 }
 window.requestAnimationFrame=cb=>{window.cb=cb;return 1};window.advance=n=>{time=Math.max(time,performance.now());for(let i=0;i<n;i++){window.skip=i<n-1;window.cb(time+=150)}}});
 await p.goto(require('url').pathToFileURL(require('path').resolve('../Fly the Approach.html')).href);
 await p.evaluate(()=>{document.querySelector('#launch').click();advance(2)});
 await p.screenshot({path:'new.jpg',quality:92,timeout:90000});
 console.log(await p.innerText('#guidance'));
 await p.setViewportSize({width:640,height:360});
 await p.evaluate(()=>advance(60));
 await p.screenshot({path:'near.jpg',timeout:90000});
 await p.evaluate(()=>advance(235));
 console.log(await p.innerText('#guidance'));
 await p.evaluate(()=>{document.querySelector('#brake').click();advance(50)});
 const result=await p.innerText('#modal');
 console.log(result);
 require('assert').match(result,/Stopped on runway/);
 await p.evaluate(()=>{document.querySelector('#next').click();advance(1)});
 await p.keyboard.down('ArrowRight');
 await p.evaluate(()=>advance(7));
 await p.keyboard.up('ArrowRight');
 await p.evaluate(()=>advance(12));
 const correction=await p.innerText('#guidance');
 console.log(correction);
 require('assert').match(correction,/Left/i);
 await p.keyboard.press('Space');
 await p.evaluate(()=>advance(36));
 require('assert').match(await p.innerText('#modal'),/Go-around complete/i);
 await b.close()
})().catch(e=>{console.log(e);process.exit(1)})


