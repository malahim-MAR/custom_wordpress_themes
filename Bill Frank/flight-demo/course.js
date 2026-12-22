import * as T from 'three';

// Each route starts facing north. Coordinates are east, altitude and south in metres.
const routes=[
 [[0,180,1750],[0,210,850],[0,170,-100],[0,210,-1100],[0,260,-2200]],
 [[0,180,1550],[230,240,550],[700,260,-450],[950,180,-1500],[920,150,-2650]],
 [[0,180,1650],[-270,280,650],[-680,210,-550],[-790,140,-1700],[-370,240,-2900]],
 [[0,180,1500],[450,290,300],[1450,220,-550],[2690,130,-750],[3900,260,-300]],
 [[0,180,1550],[-480,305,250],[-1750,200,-450],[-3150,350,-100],[-4070,170,1140]]
];
export function course(scene){
 const rings=[];
 const arc=new T.TorusGeometry(1,.029,8,14,Math.PI/4-.056);
 const rim=new T.TorusGeometry(.946,.006,5,96);
 const gold=new T.MeshBasicMaterial({color:0xffbd39});
 const next=new T.MeshBasicMaterial({color:0x63e4ed,transparent:true,opacity:.52,depthWrite:false});
 const white=new T.MeshBasicMaterial({color:0xfff4ce});
 for(let i=0;i<5;i++){
  const ring=new T.Group();
  for(let j=0;j<8;j++){
   const part=new T.Mesh(arc,gold);part.rotation.z=j*Math.PI/4+.028;ring.add(part);
  }
  ring.add(new T.Mesh(rim,white));scene.add(ring);rings.push(ring);
 }
 function refresh(f){
  rings.forEach((ring,i)=>{
   ring.visible=i>=f.passed&&i<=f.passed+1;
   ring.children.forEach((m,j)=>m.material=i===f.passed?(j===8?white:gold):next);
  });
 }
 function load(f){
  f.passed=0;
  const points=f.free?routes[f.level]:[2230,1770,1310,850,390].map(z=>[0,(z+210)*.0524,z]);
  let prev=f;
  f.gates=points.map(([x,h,z],i)=>{
   const angle=Math.atan2(x-prev.x,prev.z-z);
   const radius=f.free?85-f.level*8:32-f.level*3;
   const ring=rings[i];ring.position.set(x,h+4.6,z);ring.rotation.y=-angle;ring.scale.setScalar(radius);
   prev={x,h,z,radius,nx:Math.sin(angle),nz:-Math.cos(angle)};
   return prev;
  });
  refresh(f);
 }
 function check(f,oldX,oldZ){
  const g=f.gates[f.passed];if(!g)return;
  const side=(x,z)=>(x-g.x)*g.nx+(z-g.z)*g.nz;
  if((side(oldX,oldZ)<0)===(side(f.x,f.z)<0))return;
  if(Math.hypot(f.x-g.x,f.h-g.h,f.z-g.z)>g.radius)return 'miss';
  f.passed++;refresh(f);return 'hit';
 }
 return {load,check};
}

// Recycle the same particles between impacts.
export function explosion(scene){
 const group=new T.Group();scene.add(group);group.visible=false;
 const geo=new T.IcosahedronGeometry(1,2);
 // Bright cores and cooler, irregular edges on each expanding flame.
 const flame=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{age:{value:0},seed:{value:0}},
  vertexShader:`varying vec3 p;
   void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 p;
   uniform float age,seed;
   float noise(vec3 q){
    return sin(q.x+cos(q.y))*sin(q.y+sin(q.z))*cos(q.z+sin(q.x));
   }
   void main(){
    vec3 q=p*4.+vec3(seed,age*-7.,seed*2.);
    float n=noise(q)+.5*noise(q*2.3)+.25*noise(q*5.1);
    float heat=clamp(1.12-age+.43*n-.16*p.y,0.,1.);
    vec3 color=mix(vec3(.14,.065,.04),vec3(1.,.25,.018),smoothstep(.05,.5,heat));
    color=mix(color,vec3(1.,.98,.6),smoothstep(.52,.98,heat));
    gl_FragColor=vec4(color,(1.-smoothstep(.57,1.,age))*.9);
   }`
 });
 const particles=Array.from({length:78},(_,i)=>{
  const smoke=i<18,ember=i>=41;
  const mat=!smoke&&!ember?flame.clone():new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:ember?T.AdditiveBlending:T.NormalBlending});
  if(mat.uniforms)mat.uniforms.seed.value=i*2.7;
  const mesh=new T.Mesh(geo,mat);group.add(mesh);
  const a=i*2.4,v=(ember?48:smoke?9:20)*(.4+Math.random());
  return {mesh,mat,smoke,ember,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:(ember?37:smoke?14:19)*(.4+Math.random()),delay:smoke?Math.random()*.36:Math.random()*.12};
 });
 const hot=new T.Color(0xffea85),red=new T.Color(0xff3606);
 function update(f,t){
  group.visible=true;group.position.set(f.x,2+f.h,f.z);
  for(const {mesh,mat,smoke,ember,vx,vz,vy,delay} of particles){
   const u=t-delay,life=u/(smoke?2.5:ember?1.55:.94);
   mesh.visible=life>=0&&life<1;if(!mesh.visible)continue;
   const d=ember?u:1-Math.exp(-2*u);
   mesh.position.set(vx*d,Math.max(0,vy*(smoke?u:d)-(ember?15*u*u:0)),vz*d);
   mesh.scale.setScalar(ember?.47*(1-life):smoke?3+life*14:2+7*Math.sin(life*Math.PI));
   mat.opacity=(smoke?.78:1)*(1-life);
   if(mat.uniforms)mat.uniforms.age.value=life;else if(smoke)mat.color.setHex(0x383643);else mat.color.copy(hot).lerp(red,Math.min(1,life*1.55));
  }
 }
 return {update,reset(){group.visible=false}};
}
