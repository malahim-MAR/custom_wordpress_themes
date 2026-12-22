import * as T from 'three';
import {mesh,cube,tube,metal,bake} from './jet.js';
let seed=323;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
export function paint(w,h,draw){
 const el=document.createElement('canvas');el.width=w;el.height=h;const c=el.getContext('2d');
 draw(c);const t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
function surface(scene,tex,x,y,z,w,d){
 const mat=new T.MeshBasicMaterial({map:tex});const m=mesh(scene,new T.PlaneGeometry(w,d),mat,x,y,z);m.rotation.x=-Math.PI/2;return m;
}
function grain(c){
 const w=c.canvas.width,h=c.canvas.height,im=c.getImageData(0,0,w,h),d=im.data;
 for(let i=0;i<d.length;i+=4){
  const v=(rand()-.5)*29;
  d[i]+=v;d[i+1]+=v;d[i+2]+=v;
 }
 c.putImageData(im,0,0);
}
function path(c,pts,color,width){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function airportMap(c){
 c.fillStyle='#737641';c.fillRect(0,0,2048,4096);
 for(let i=0;i<23000;i++){c.fillStyle=rand()<.5?'#4044161a':'#bfac6220';c.fillRect(rand()*2048,rand()*4096,2+rand()*18,2+rand()*85)}
 c.scale(2,1.5);c.translate(512,1500);
 c.fillStyle='#777372';c.fillRect(-501,-1470,325,2630);
 c.strokeStyle='#544f4d';c.lineWidth=.37;
 for(let i=-500;i<-176;i+=13)path(c,[[i,-1470],[i,1160]],'#514c4b',.34);
 for(let i=-1470;i<1161;i+=12)path(c,[[-501,i],[-176,i]],'#514c4b',.34);
 const roads=[];
 for(let x of [-148,-85,104,343])roads.push([[x,-1500],[x,1160]]);
 for(let z=-1410;z<1160;z+=200){
  roads.push([[-216,z],[-175,z],[-110,z],[-66,z-29],[-26,z-42],[26,z-42],[114,z-60],[354,z+10]]);
  roads.push([[-193,z+70],[-85,z+70]]);
 }
 roads.push([[-460,1120],[365,1120]]);
 roads.forEach(r=>path(c,r,'#4f4d4b',28));
 roads.forEach(r=>path(c,r,'#e2b95a',.84));
 for(let z=-1400;z<1100;z+=69){
  path(c,[[-240,z],[-193,z],[-148,z+26]],'#f8c155',1);
  c.strokeStyle='#d7d0be';c.lineWidth=.55;c.strokeRect(-263,z-23,52,46)
 }
 c.fillStyle='#585453';c.fillRect(170,-1500,62,2700);
 for(let z=-1500;z<1160;z+=25){c.fillStyle='#f5ede4';c.fillRect(200,z,1,12)}
 c.setTransform(1,0,0,1,0,0);grain(c);
}
function runway(c){
 c.fillStyle='#515058';c.fillRect(0,0,384,4096);
 for(let i=0;i<3900;i++){
  c.fillStyle=rand()<.6?'#16172311':'#ceb89e0a';c.fillRect(rand()*384,rand()*4096,rand()*3,rand()*365)
 }
 for(let i=0;i<4096;i+=39)path(c,[[0,i],[384,i]],'#322f36',.65);
 c.fillStyle='#efe6d6';
 for(const x of [15,365])c.fillRect(x,0,4,4096);
 for(let j=0;j<4010;j+=134)c.fillRect(189,j,6,72);
 for(let j=0;j<12;j++)c.fillRect(37+j*26+(j>5?10:0),3920,17,140);
 c.fillRect(16,4084,351,9);
 c.font='bold 135px sans-serif';c.textAlign='center';c.fillText('36',192,3830);
 for(let y=690;y<3470;y+=590){
  for(let x of [71,275])c.fillRect(x,y,38,145);
 }
 for(let j=0;j<430;j++){
  c.fillStyle='rgba(12,11,21,'+rand()*.09+')';c.fillRect(192+(rand()<.5?-1:1)*(8+rand()*45),2500+rand()*830,1+rand()*6,rand()*290);
 }
 grain(c)
}
export function airport(scene){
 const town=new T.Group();scene.add(town);
 const field=paint(512,512,c=>{
  c.fillStyle='#7a764b';c.fillRect(0,0,512,512);
  for(let i=0;i<200;i++){c.fillStyle=['#756d43','#636337','#635932','#969051','#887449'][i%5];c.fillRect(rand()*512,rand()*512,rand()*80,rand()*65)}
  grain(c)
 });
 field.wrapS=field.wrapT=T.RepeatWrapping;field.repeat.set(36,36);
 surface(scene,field,0,-.32,0,34000,34000);
 surface(scene,paint(2048,4096,airportMap),0,-.05,-134.66667,1024,2730.66667);
 surface(scene,paint(384,4096,runway),0,.02,-745,60,1490);
 const maroon=metal(0xdd2336),blue=metal(0x31518a),orange=metal(0xff5c22),teal=metal(0x098385);
 const wall=metal(0xb2ac9f),roof=metal(0x88898a),trim=metal(0xe7daca),glazing=metal(0x354552),asphalt=metal(0x555762);
 const glow=new T.MeshBasicMaterial({color:0xffebaf}),grass=metal(0x464b20);
 const lights=[],colors=[];
 function bulb(x,y,z,color=0xffe4ae){lights.push(x,y,z);colors.push(...new T.Color(color).toArray())}
 for(let z=-1475;z<=0;z+=20){
  for(let s of [-1,1]){
   bulb(31*s,.55,z);bulb(201+31*s,.6,z,0xffbd73);
   cube(town,asphalt,31*s,.23,z,.29,.46,.29);
  }
  bulb(0,.16,z);
 }
 for(let z=15;z<=750;z+=25){
  for(let side of [-1,1]){
   bulb(side*13,.92,z,0xff7853);bulb(side*2,.92,z);bulb(side*5,.92,z);
   cube(town,roof,side*4,.48,z,.16,.92,.16);
  }
 }
 for(let x=-30;x<=30;x+=3)bulb(x,.48,0,0x73ffc8);
 for(let x of [-163,-102,90,118,331])for(let z=-1420;z<1160;z+=32)bulb(x,.48,z,0x89ceff);
 function tower(x,z,h){
  cube(town,wall,x,4,z,27,8,22);tube(town,wall,x,h*.5,z,4.4,7.1,h,12);
  for(let y=12;y<h-5;y+=5)tube(town,roof,x,y,z,7-y/h*2.4,7-y/h*2.4,.32,12);
  tube(town,trim,x,h-1,z,10.5,5.2,5,12);
  tube(town,glazing,x,h+4,z,12,9,6,12);
  for(let i=0;i<12;i++)cube(town,trim,x+Math.sin(i*Math.PI/6)*10,h+4,z+Math.cos(i*Math.PI/6)*10,.32,6,.32);
  tube(town,trim,x,h+7.5,z,11.7,12.7,1.2,12);
  tube(town,roof,x,h+9,z,5.4,7,2);tube(town,trim,x,h+14,z,.17,.26,10,6);
  bulb(x,h+19,z,0xff301d);
 }
 tower(-121,520,53);tower(-324,-775,38);
 for(let z=-1350;z<1080;z+=138){
  cube(town,wall,-338,8,z,88,16,139);
  cube(town,glazing,-294,10,z,4,10,137);
  cube(town,trim,-337,16.6,z,100,1.4,140);
  cube(town,roof,-337,18,z,51,2,115);
  for(let dz=-65;dz<67;dz+=5){
   cube(town,trim,-291,10,z+dz,.55,11,.4);
   if(rand()>.25)cube(town,glow,-291.5,11,z+dz+1.9,.35,.76,3.4)
  }
  for(const dz of [-34,35]){
   const Z=z+dz;
   cube(town,roof,-274,5,Z,36,3,3.5);cube(town,trim,-255,5,Z,8,4,6);
   if(rand()<.16)continue;
   const parked=new T.Group();parked.rotation.y=1.55;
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
   
   const alt=rand();
   const paint=alt<.23?blue:alt<.52?orange:alt<.67?teal:maroon;
   cube(parked,paint,0,4.1,14,.54,8,4.4).rotation.x=.43;
   
   parked.scale.setScalar(.78+rand()*.19);
   cube(town,asphalt,-237,.01,Z+2,32,.06,4);cube(town,asphalt,-239,.01,Z+2,5,.06,30);
   parked.position.set(-235,4.6,Z);town.add(parked);
   tube(town,roof,-208,9,Z-21,.22,.42,18,6);
   cube(town,trim,-208,18,Z-21,4,1,.8);bulb(-208,18,Z-21);
   for(let k=0;k<3;k++)cube(town,k===1?glow:trim,-232+k*6,1.18,Z+23,4.5,2.36,2);
  }
 }
 for(let i=0;i<230;i++){
  const x=(rand()<.5?1:-1)*(494+rand()*1700),z=rand()*2800-1900,h=6+rand()*37;
  const w=18+rand()*58,d=15+rand()*35;
  cube(town,i%3?wall:trim,x,h*.5,z,w,h,d);
  cube(town,roof,x,h,z,w+1,1,d+1);
  cube(town,roof,x,h+1,z,w*.4,2,d*.4);
  for(let floor=4;floor<h-1;floor+=5){
   cube(town,glazing,x-Math.sign(x)*w/2,floor,z,.3,2,d*.91);
   cube(town,glazing,x,floor,z+d/2,w*.91,2,.3);
  }
  if(i%4===0)bulb(x,h+.6,z,0xff5050)
 }
 for(let i=0;i<115;i++){
  const x=(rand()<.5?-1:1)*(54+rand()*11),z=540+rand()*583,h=4+rand()*8;
  tube(town,asphalt,x,h*.36,z,.18,.27,h*.72,5);
  for(let i=0;i<6;i++){
   const angle=i*1.047+z;
   const leaf=cube(town,grass,x+Math.sin(angle)*1.65,h*.74,z+Math.cos(angle)*1.65,.87,.24,4.3);
   leaf.rotation.order='YXZ';leaf.rotation.y=angle;leaf.rotation.x=rand()*.64-.16;
  }
 }
 for(let z=500;z<1100;z+=190){
  cube(town,roof,0,.01,z,107,.03,6);
  for(let x of [-38,38]){
   cube(town,wall,x,2.5,z+8,13,5,9);
   cube(town,roof,x,5,z+8,14,.6,10);
   cube(town,glazing,x,3,z+12.7,10,1,.42);
   bulb(x,5.5,z+8);
  }
 }
 for(let i=0;i<430;i++){
  const x=(rand()<.5?1:-1)*(380+rand()*1000),z=rand()*2800-1800;
  tube(town,grass,x,4,z,1,5,8+rand()*6,6);
 }
 // Outlying districts, road grid and lakes beyond the airport.
 const water=metal(0x39748b),road=metal(0x555558);
 for(let i=-3;i<=3;i++){
  const p=i*1850;
  if(i){
   cube(town,road,p,-.24,0,16,.1,14600);
   cube(town,road,0,-.23,p,14600,.1,16);
  }
  for(let j=-3;j<=3;j++){
   if(!i&&Math.abs(j)<2)continue;
   const z=j*1850;
   if((i+j+6)%4===0){
    const lake=tube(town,water,p+630,-.27,z+590,440,440,.1,38);
    lake.scale.z=1.8;lake.rotation.y=.4;
   }
   for(let k=0;k<32;k++){
    const x=p-380+(k%8)*47,depth=z-250+Math.floor(k/8)*56;
    const height=8+rand()*34;
    cube(town,k%3?wall:glazing,x,height/2,depth,30,height,34);
   }
   for(let k=0;k<28;k++)tube(town,grass,p-100-rand()*740,7,z+rand()*550,1,7,15,6);
  }
 }
 const ridge=new T.MeshLambertMaterial({color:0x916764,flatShading:true,fog:false});
 for(let i=0;i<96;i++){
  const a=i*Math.PI/48,r=8100+rand()*1500,h=130+rand()*350;
  tube(town,ridge,r*Math.cos(a),h/2-1,r*Math.sin(a),50,1350,h,7);
 }
 // Flatten parked aircraft before merging to keep the number of draw calls low.
 town.updateMatrixWorld(true);
 for(const child of [...town.children])if(child.isGroup){
  const list=[];child.traverse(o=>{if(o.isMesh)list.push(o)});
  for(const part of list)town.attach(part);town.remove(child);
 }
 // Index the main structures once, before geometry is merged.
 const blocks=new Map();
 town.updateMatrixWorld(true);
 town.traverse(m=>{
  if(!m.isMesh||m.material===ridge||m.material===grass)return;
  const box=new T.Box3().setFromObject(m);
  if(box.max.y<5||box.max.x-box.min.x<5)return;
  box.expandByScalar(2);
  for(let i=Math.floor(box.min.x/100);i<=Math.floor(box.max.x/100);i++)
   for(let j=Math.floor(box.min.z/100);j<=Math.floor(box.max.z/100);j++){
    const key=i*1000+j;
    if(!blocks.has(key))blocks.set(key,[]);
    blocks.get(key).push(box);
   }
 });
 bake(town);
 const glowMap=paint(64,64,c=>{
  const g=c.createRadialGradient(32,32,0,32,32,32);
  for(const [i,a]of [[0,1],[.14,1],[.22,.58],[.45,.15],[1,0]])g.addColorStop(i,'rgba(255,255,255,'+a+')');
  c.fillStyle=g;c.fillRect(0,0,64,64)
 });
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(lights,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 scene.add(new T.Points(geom,new T.PointsMaterial({map:glowMap,vertexColors:true,size:9.8,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false})));
 const shade=paint(256,256,c=>{
  c.shadowColor='#070711';c.shadowBlur=9;c.fillStyle='#070711';c.beginPath();c.ellipse(128,128,14,112,0,0,7);c.fill();
  for(let s of [-1,1]){
   path(c,[[128,126],[128+s*111,154]],'#070711',20);path(c,[[128,207],[128+s*40,222]],'#070711',12);
  }
 });
 const shadow=surface(scene,shade,0,.06,0,42,42);shadow.material.transparent=true;shadow.material.depthWrite=false;
 shadow.hitsBuilding=(x,h,z)=>{
  const nearby=blocks.get(Math.floor(x/100)*1000+Math.floor(z/100));
  return nearby?.some(b=>h+4.6<b.max.y&&x>b.min.x&&x<b.max.x&&z>b.min.z&&z<b.max.z);
 };
 return shadow;
}
