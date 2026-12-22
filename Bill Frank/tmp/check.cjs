const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:require('fs').readdirSync(process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248',{recursive:true}).map(String).filter(n=>n.endsWith('headless_shell.exe')||n.endsWith('headless-shell.exe')).map(n=>process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248/'+n)[0]});
 const p=await b.newPage({reducedMotion:'reduce'});
 p.on('pageerror',e=>console.log(e.message));
 p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
 await p.goto('http://127.0.0.1:8791/');
 console.log(await p.locator('.sitefoot nav a').evaluateAll(a=>a.map(x=>x.href)));
 for(const width of [320,375,768,1024,1280,1536]){
 await p.setViewportSize({width,height:900});
 await p.evaluate(()=>document.fonts.ready);
 console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('.hero')?.clientHeight,document.querySelector('h1')?.clientHeight]));
 await p.screenshot({path:width+'.jpg'});
 }
 await b.close()
})().catch(e=>{console.log(e);process.exit(1)})
