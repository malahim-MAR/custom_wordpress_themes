const {chromium}=require('../tmp/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
 const p=await b.newPage({viewport:{width:1280,height:720}});
 p.on('pageerror',e=>console.log('ERR',e.message.slice(0,500)));p.on('console',m=>console.log(m.text().slice(0,300)));
 await p.goto(require('url').pathToFileURL(require('path').resolve('../Fly the Approach.html')).href);
 console.log(await p.innerText('#intro'));
 await p.screenshot({path:'intro.jpg'});
 await p.click('#launch',{timeout:5000});await p.waitForTimeout(600);await p.screenshot({path:'fly.jpg',quality:95});
 await p.keyboard.press('c');await p.waitForTimeout(550);await p.screenshot({path:'rear.jpg'});
 await p.keyboard.press('c');await p.waitForTimeout(500);await p.screenshot({path:'pilot.jpg'});
 await p.keyboard.press('c');await p.setViewportSize({width:390,height:844});await p.waitForTimeout(1000);await p.screenshot({path:'mobile.jpg'});
 await p.keyboard.press('p');console.log(await p.innerText('#title'));await p.click('#exit');
 await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
