const {chromium}=require('playwright'),fs=require('fs');
(async()=>{
 const root=process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248';
 const b=await chromium.launch({executablePath:root+'/'+fs.readdirSync(root,{recursive:true}).find(s=>/headless.shell.exe$/.test(s))});
 for(const scale of [.42,1]){
 const p=await b.newPage({viewport:{width:1200,height:900},deviceScaleFactor:scale,reducedMotion:'reduce'});
 await p.goto('http://127.0.0.1:8791/');
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(async()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})));
 if(scale===1)await p.screenshot({path:'../instrument-flight/screenshot.png'});
 else await p.screenshot({path:'overview.jpg',fullPage:true,quality:91});
 }
 await b.close()
})()
