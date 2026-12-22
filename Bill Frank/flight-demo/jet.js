import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export function mesh(parent,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;
}
export function cube(p,m,x,y,z,w,h,d){
 return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
}
export function tube(p,m,x,y,z,a,b,h,s=24){
 return mesh(p,new T.CylinderGeometry(a,b,h,s),m,x,y,z)
}
export function metal(color,shine=25){
 return new T.MeshPhongMaterial({color,shininess:shine,specular:0x383330,side:T.DoubleSide})
}
// Batch immobile parts by finish, retaining separate groups for pivots.
export function bake(g){
 const parts=new Map();
 for(const obj of [...g.children]){
  if(!obj.isMesh)continue;
  obj.updateMatrix();
  const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry.clone();
  geo.applyMatrix4(obj.matrix);
  if(!geo.attributes.uv)geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
  if(!parts.has(obj.material))parts.set(obj.material,[]);
  parts.get(obj.material).push(geo);g.remove(obj);
 }
 for(const [m,geos] of parts)mesh(g,mergeGeometries(geos),m);
}
function shell(p,mat,sections,x=0,y=0,n=48){
 let v=[],ind=[];
 sections.forEach(([z,r,dy=0],i)=>{
  for(let j=0;j<n;j++){
   const a=j*2*Math.PI/n;v.push(Math.cos(a)*r,dy+Math.sin(a)*r,z);
   let k=i*n+j,l=i*n+(j+1)%n;
   if(i)ind.push(k-n,l-n,k,l-n,l,k);
  }
 });
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ind);geo.computeVertexNormals();return mesh(p,geo,mat,x,y,0);
}
// Cross sections run along the span, with a rounded nose and tapered trailing edge.
function foil(parent,mat,rows,vertical=false){
 const points=[],index=[];
 for(const [span,y,z,chord,t] of rows){
  for(let j=0;j<16;j++){
   const theta=j*Math.PI/8,f=(1-Math.cos(theta))/2,h=Math.sin(theta)*t*(1-.68*f);
   if(vertical)points.push(y+h,span,z+chord*f);else points.push(span,y+h,z+chord*f);
   let a=points.length/3-1,b=j===15?a-15:a+1;
   if(a>=16)index.push(a-16,b-16,a,a,b-16,b);
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(index);geo.computeVertexNormals();
 mesh(parent,geo,mat);
}
function rod(p,m,from,to,r){
 const a=new T.Vector3(...from),b=new T.Vector3(...to),mid=a.clone().lerp(b,.5);
 const part=tube(p,m,mid.x,mid.y,mid.z,r,r,a.distanceTo(b),8);part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return part
}
export function jet(){
 const jet=new T.Group(),gear=new T.Group(),flaps=new T.Group();jet.add(gear,flaps);
 const white=metal(0xfff9f0,65),red=metal(0xd41123,55),silver=metal(0xaeb4bf,72),dark=metal(0x272938),black=metal(0x11131b,6),seam=metal(0x92939b),glass=metal(0x132333,80);
 shell(jet,white,[[-19,.02,-.55],[-18.7,.61,-.47],[-18.1,1.13,-.33],[-17,1.55,-.21],[-15.8,1.87,-.05],[-14,2.01],[-12,2.05],[10,2.05],[12,2.01,.04],[13.3,1.87,.16],[14.1,1.75,.23]]);
 shell(jet,red,[[14.08,1.754,.23],[15.2,1.43,.47],[17,1.03,.76],[18.5,.61,1.02],[19.4,.35,1.11]]);
 shell(jet,silver,[[19.39,.35,1.11],[19.68,.27,1.13]]);
 shell(jet,black,[[19.68,.27,1.13],[19.69,0,1.13]]);
 const fin=(y)=>[y,0,9.1+.85*(y-1.5),8-.58*(y-1.5),.38-.029*(y-1.5)];
 foil(jet,red,[fin(.95),fin(4.2)],true);foil(jet,white,[fin(4.2),fin(5.25)],true);foil(jet,red,[fin(5.25),fin(9),[9.16,0,15.8,2.3,.01]],true);
 for(const s of [-1,1]){
  for(let j=0;j<38;j++){
   const z=-12.7+j*.65;if(Math.abs(z-1)<.65||Math.abs(z+9)<.5)continue;
   const w=mesh(jet,new T.SphereGeometry(1,8,6),glass,2.01*s,.405,z);w.scale.set(.055,.225,.144);
  }
  for(const z of [-13.3,-1,11.65]){
   for(const dz of [-.44,.44])for(let a=-.48;a<.56;a+=.13){
    const pt=t=>[s*(z>11?2.038:2.063)*Math.cos(t),2.066*Math.sin(t),z+dz];
    rod(jet,seam,pt(a),pt(a+.13),.014);
   }
   for(const a of [-.48,.56])rod(jet,seam,[1.826*s,2.06*Math.sin(a),z-.44],[1.826*s,2.06*Math.sin(a),z+.44],.014);
  }
  for(let i=0;i<4;i++){
   const w=cube(jet,glass,(.3+.38*i)*s,.52,-17.42+i*.37,.55,.58,.21);
   w.rotation.y=-s*(.3+i*.24);w.rotation.x=-.55;
  }
  const wing=[[1.28,-.56,-4.4,10.1,.52],[6,-.47,-2.1,6.9,.38],[11,.02,.37,4.9,.24],[17.5,1.03,3.7,1.54,.1]].map(([x,...rest])=>[x*s,...rest]);
  foil(jet,white,wing);
  foil(jet,red,[[s*17.49,1.03,3.7,1.54,.105],[s*18,1.45,4.1,1.36,.09],[s*18.63,3.19,5.3,.71,.04],[s*18.65,3.23,5.43,.57,.003]]);
  foil(jet,white,[[s*.7,.76,11.4,5.4,.25],[s*6.9,1.68,16.2,1.5,.102],[s*7.18,1.72,16.54,1.06,.01]]);
  for(const [x,y] of [[4,-.68],[7.5,-.45],[11,-.1],[14,.4]]){
   const fairing=mesh(jet,new T.SphereGeometry(1,10,8),white,x*s,y,4.38);fairing.scale.set(.16,.23,1.92);
  }
  for(let i=0;i<wing.length-1;i++){
   const [x,y,z,d,t]=wing[i],[x2,y2,z2,d2,t2]=wing[i+1];
   rod(jet,silver,[x,y,z],[x2,y2,z2],.052);
   rod(jet,seam,[x,y+t*.43,z+d*.79],[x2,y2+t2*.43,z2+d2*.79],.018);
  }
  flaps.position.z=4.8;
  foil(flaps,silver,[[s*2.7,-.61,-.5,1.48,.11],[s*6,-.51,-.48,1.23,.1],[s*12.8,.26,-.22,.89,.07]]);
  const ex=5.8*s;
  cube(jet,silver,ex,-1.08,-1.85,.46,1.7,3.8);
  shell(jet,red,[[-5.37,1.24],[-4.95,1.34],[-3.3,1.39],[-2.16,1.26],[-1.35,1.05]],ex,-2.14);
  shell(jet,silver,[[-5.36,1.25],[-5.55,1.17],[-5.46,1.06]],ex,-2.14);
  shell(jet,dark,[[-5.44,1.07],[-5.42,0]],ex,-2.14);
  shell(jet,silver,[[-1.36,1.07],[-1.15,1.03],[-1.12,.95]],ex,-2.14);
  shell(jet,black,[[-1.13,.96],[-1.1,0]],ex,-2.14);
  shell(jet,dark,[[-1.11,.68],[-.64,.57],[-.3,.3],[-.15,0]],ex,-2.14);
  for(let j=0;j<6;j++){
   const t=j/7;
   const x=6+11.5*t,y=-.47+1.5*t,z=-2.1+t*5.8;
   rod(jet,seam,[s*x,y+.22*(1-t),z+6.1*(1-t)+1.25*t],[s*(x-.08),y+.31*(1-t),z+4*(1-t)+.88*t],.014);
  }
  const nav=new T.MeshBasicMaterial({color:s>0?0x64ffbb:0xff3426});
  mesh(jet,new T.SphereGeometry(.116,8,6),nav,17.72*s,1.32,4.6);
 }
 for(const [x,z,r] of [[-2.75,2.5,.62],[2.75,2.5,.62],[0,-13.2,.48]]){
  const y=-4.6+r;
  rod(gear,silver,[x,-.8,z],[x,y,z],.14);
  rod(gear,dark,[x*.5,-1.35,z-1.15],[x,y+.45,z],.1);
  for(const side of [-1,1]){
   const tire=tube(gear,black,x+side*.31,y,z,r,r,.44);tire.rotation.z=Math.PI/2;
   tube(gear,seam,x+side*.31,y,z,r*.5,r*.5,.47).rotation.z=Math.PI/2;
   tube(gear,dark,x+side*.31,y,z,r*.28,r*.28,.5).rotation.z=Math.PI/2;
  }
 }
 bake(jet);bake(gear);bake(flaps);
 return {jet,gear,flaps};
}
