const fs=require('fs');
let a=fs.readFileSync('airport.js','utf8');
a=a.replace('const parked=model.clone();parked.rotation.y=1.55;',`const parked=new T.Group();parked.rotation.y=1.55;
   const body=tube(parked,trim,0,0,0,2,2,27,10);body.rotation.x=Math.PI/2;
   const nose=tube(parked,trim,0,-.25,-15.7,2,.38,4.5,10);nose.rotation.x=Math.PI/2;
   const aft=tube(parked,trim,0,.45,16,.42,2,5,10);aft.rotation.x=Math.PI/2;
   cube(parked,glazing,0,.3,-16,2.8,.68,1);
   for(const s of [-1,1]){
    const wing=cube(parked,trim,s*9,0,2,17,.37,3.7);wing.rotation.y=-s*.26;
    cube(parked,glazing,s*1.96,.45,0,.15,.29,23);
    tube(parked,roof,s*6,-1.9,-1,1.39,1.16,4,10).rotation.x=Math.PI/2;
    cube(parked,asphalt,s*2,-3.1,2,1,3.1,1.2);
   }
   cube(parked,trim,0,1,15,13,.34,2.8);
   `).replace('const paint=alt<.23?blue:alt<.52?orange:alt<.67?teal:null;',`const paint=alt<.23?blue:alt<.52?orange:alt<.67?teal:maroon;
   cube(parked,paint,0,4.1,14,.54,8,4.4).rotation.x=.43;`).replace("if(paint)parked.traverse(m=>{if(m.isMesh&&m.material.isMeshPhongMaterial&&m.material.color.r>.52&&m.material.color.g<.04)m.material=paint});","").replace('const blue=','const maroon=metal(0xdd2336),blue=');
a=a.replace('i<460','i<230').replace('i<220','i<115').replace('for(let z=500;z<1100;z+=70)','for(let z=500;z<1100;z+=190)').replace('const x=(rand()<.5?-1:1)*(55+rand()*10)','const x=(rand()<.5?-1:1)*(54+rand()*11)').replace('tube(town,grass,x,h*.85,z,.7,2+rand()*1.65,h*.63,7);',`for(let i=0;i<6;i++){
   const angle=i*1.047+z;
   const leaf=cube(town,grass,x+Math.sin(angle)*1.65,h*.74,z+Math.cos(angle)*1.65,.87,.24,4.3);
   leaf.rotation.order='YXZ';leaf.rotation.y=angle;leaf.rotation.x=rand()*.64-.16;
  }`).replace('function airport(scene,model)','function airport(scene)');
fs.writeFileSync('airport.js',a);
let s=fs.readFileSync('game.js','utf8').replace('const parked=aircraft.jet.clone();','').replace('airport(scene,parked)','airport(scene)').replace('f.time<4','f.time<2.75').replace('f.h<7','f.h<7').replace('const cam=view===0?[16,9.3,43]', 'const cam=view===0?[16,9,41]').replace('const horizon=new T.Vector3(0,0,-9000).project(camera);', 'const horizon=new T.Vector3(0,0,-9000).project(camera);');
fs.writeFileSync('game.js',s);
