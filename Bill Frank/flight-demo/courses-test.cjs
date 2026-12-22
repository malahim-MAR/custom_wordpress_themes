const fs=require('fs'),{chromium}=require('../tmp/node_modules/playwright');
(async()=>{
 const root=process.env.LOCALAPPDATA+'/ms-playwright/chromium_headless_shell-1248';
 const b=await chromium.launch({executablePath:root+'/'+fs.readdirSync(root,{recursive:true}).find(s=>/headless.shell.exe$/.test(s))});
 const p=await b.newPage({viewport:{width:1120,height:630}});
 p.on('pageerror',e=>console.error(e.message));
 const script=fs.readFileSync('game.js','utf8')+`
 window.run=(mode,i,kind)=>{
 choose(mode);level.selectedIndex=i;start();cancelAnimationFrame(frame);
 function stickAxis(value){
  let lo=-1,hi=1;
  for(let n=0;n<15;n++){const mid=(lo+hi)/2;if(response(mid)<value)lo=mid;else hi=mid}
  return (lo+hi)/2;
 }
 for(let n=0;n<18000&&state==='flight'&&kind!=='start';n++){
  if(f.impact&&kind==='blast'&&f.impact.age>.47)break;
  if(free){
   const g=f.gates[f.passed];
   if(!g)break;
   const dx=g.x-f.x,dz=g.z-f.z,dh=g.h-f.h;
   const angle=Math.atan2(dx,-dz)-f.heading;
   const distance=Math.max(40,Math.hypot(dx,dz));
   stick=[stickAxis(Math.atan2(Math.sin(angle),Math.cos(angle))*5),-stickAxis(dh/distance*3.3)];
  }else{
   stick[0]=stickAxis(-.16*f.x-3.4*f.heading);
   if(kind==='blast'&&f.passed===5)stick[1]=1;
   if(kind==='speed'&&f.passed===5){power.value=80;stick[1]=.58}
   if(f.ground&&!f.brake)action('brake');
  }
  simulate(1/120);
 }
 draw(.02);readouts();
 return [free,i+1,f.passed,state,f.impact?.title,f.speed.toFixed(1),f.vs.toFixed(2),f.time.toFixed(2),$('title').textContent,f.score];
 };
 `;
 const bundle=require('esbuild').buildSync({stdin:{contents:script,resolveDir:process.cwd()},bundle:true,write:false,define:{SKY:JSON.stringify('data:image/webp;base64,'+fs.readFileSync('sky.webp','base64'))}}).outputFiles[0].text;
 const html=fs.readFileSync('../Fly the Approach.html','utf8').replace(/<script>[\s\S]*?<\/script>/,()=>'<script>'+bundle.replace(/<\/script/gi,'<\\/script')+'</script>');
 await p.setContent(html);
 await p.screenshot({path:'menu-3d.jpg'});
 for(const free of [false,true])for(let i=0;i<5;i++)console.log(await p.evaluate(([m,l])=>run(m,l),[free,i]));
 for(const [free,kind,file] of [[false,'speed','fast'],[false,'blast','impact'],[true,'start','freestyle'],[false,'start','new']]){
  console.log(await p.evaluate(([m,k])=>run(m,0,k),[free,kind]));
  await p.screenshot({path:file+'.jpg',quality:92,timeout:90000});
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
