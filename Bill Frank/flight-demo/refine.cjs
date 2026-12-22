const fs=require('fs');function edit(f,...pairs){let s=fs.readFileSync(f,'utf8');for(const [a,b] of pairs){if(!s.includes(a))throw Error(a);s=s.replaceAll(a,b)}fs.writeFileSync(f,s)}
edit('game.js',
 ['0xf3bf9b,.00054','0xf8c5a1,.00048'],
 ['0xfff4ee,0xffd7bf,1.65','0xd4ddff,0x615260,1.19'],
 ['0xffcf98,2.25','0xffd9aa,3.5'],['60,38,-67','-14,32,-70'],
 ['0xffe8fb,.36','0xffdec3,1.28'],['-10,8,10','60,32,4'],
 ['[16,11.6,44]','[16,9.3,43]'],['[0,11,58]','[0,9.3,55]'],
 ['view===0?1.7:0,1,-2','view===0?1.7:0,1.7,-2'],
 ['const parked=aircraft.jet.clone();',`const parked=aircraft.jet.clone();
 // High clouds, horizon reflections and a softer ground tone on the enamel.
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;
 const ctx=canvas.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256);
 ['#b8c6eb','#f2efe9','#f3c7b8','#fff0ce','#625560','#433939','#282533','#504548'].forEach((c,i)=>grad.addColorStop([0,.28,.43,.488,.509,.56,.65,1][i],c));
 ctx.fillStyle=grad;ctx.fillRect(0,0,512,256);
 const env=new T.CanvasTexture(canvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;
 aircraft.jet.traverse(m=>{if(!m.isMesh||!m.material.isMeshPhongMaterial)return;
  m.material=m.material.clone();m.material.envMap=env;m.material.combine=T.MixOperation;
  m.material.reflectivity=m.material.color.g<.04?.13:.32;
  m.material.shininess=52;
 });`],
 ['const t=f.time+=dt;', 'const t=f.time+=dt;'],
 ['if(throttleInput)power.value=clamp(+power.value+throttleInput*dt*45,0,100);','if(throttleInput){f.accum=clamp((f.accum??+power.value)+throttleInput*dt*42,0,100);power.value=f.accum}else f.accum=null;'],
 ['Surprise yourself with a crosswind next time.', 'Try the other wind conditions for a new challenge.']);
edit('jet.js',['.405,z);','.405,z);'],['for(const z of [-12.98,-1,11.65])','for(const z of [-13.3,-1,11.65])'],
 ['const nav=new',`for(let j=0;j<6;j++){
   const t=j/7;
   const x=6+11.5*t,y=-.47+1.5*t,z=-2.1+t*5.8;
   rod(jet,seam,[s*x,y+.22*(1-t),z+6.1*(1-t)+1.25*t],[s*(x-.08),y+.31*(1-t),z+4*(1-t)+.88*t],.014);
  }
  const nav=new`]);
edit('airport.js',
 ['c.scale(2,2);c.translate(512,1500);','c.scale(2,1.5);c.translate(512,1500);'],
 ['325,1920','325,2630'],['i,450','i,1160'],['i<451','i<1161'],['x,452','x,1160'],['z<480','z<1160'],['z<460','z<1100'],
 ['[-110,z],[0,z-60],[114,z-60],[354,z+10]','[-110,z],[-66,z-29],[-26,z-42],[26,z-42],[114,z-60],[354,z+10]'],
 ['[-460,474],[365,474]','[-460,1120],[365,1120]'],
 ['62,2000','62,2700'],['z<490','z<1160'],
 ['0,-.05,-476,1024,2048','0,-.05,-134.66667,1024,2730.66667'],
 ['z<454','z<1160'],
 ['z<445','z<1080'],['tower(-119,-65,54);tower(-324,-885,38);','tower(-121,520,53);tower(-324,-775,38);'],
 ['const parked=model.clone();parked.rotation.y=1.55;',`if(rand()<.16)continue;
   const parked=model.clone();parked.rotation.y=1.55;
   const alt=rand();
   const paint=alt<.23?blue:alt<.52?orange:alt<.67?teal:null;
   if(paint)parked.traverse(m=>{if(m.isMesh&&m.material.isMeshPhongMaterial&&m.material.color.r>.52&&m.material.color.g<.04)m.material=paint});
   parked.scale.setScalar(.78+rand()*.19);
   cube(town,asphalt,-237,.01,Z+2,32,.06,4);cube(town,asphalt,-239,.01,Z+2,5,.06,30);`],
 ['const wall=metal','const blue=metal(0x31518a),orange=metal(0xff5c22),teal=metal(0x098385);\n const wall=metal'],
 ['for(let i=0;i<400;i++){',`for(let i=0;i<460;i++){`],
 ['(420+rand()*1800)','(494+rand()*1700)'],
 ['cube(town,i%3?wall:trim,x,h*.5,z,18+rand()*58,h,15+rand()*35);',`const w=18+rand()*58,d=15+rand()*35;
  cube(town,i%3?wall:trim,x,h*.5,z,w,h,d);
  cube(town,roof,x,h,z,w+1,1,d+1);
  cube(town,roof,x,h+1,z,w*.4,2,d*.4);
  for(let floor=4;floor<h-1;floor+=5){
   cube(town,glazing,x-Math.sign(x)*w/2,floor,z,.3,2,d*.91);
   cube(town,glazing,x,floor,z+d/2,w*.91,2,.3);
  }`],
 ['size:6.8','size:9.8'],
 ['for(let z=15;z<=520;z+=25)','for(let z=15;z<=750;z+=25)'],
 ['for(let i=0;i<430;i++){',`for(let i=0;i<220;i++){
  const x=(rand()<.5?-1:1)*(55+rand()*10),z=540+rand()*583,h=4+rand()*8;
  tube(town,asphalt,x,h*.36,z,.18,.27,h*.72,5);
  tube(town,grass,x,h*.85,z,.7,2+rand()*1.65,h*.63,7);
 }
 for(let z=500;z<1100;z+=70){
  cube(town,roof,0,.01,z,107,.03,6);
  for(let x of [-38,38]){
   cube(town,wall,x,2.5,z+8,13,5,9);
   cube(town,roof,x,5,z+8,14,.6,10);
   cube(town,glazing,x,3,z+12.7,10,1,.42);
   bulb(x,5.5,z+8);
  }
 }
 for(let i=0;i<430;i++){`]);
