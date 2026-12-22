import * as T from 'three';
import {course,explosion} from './course.js';
let gates,blast,free=false;
import {jet} from './jet.js';
import {airport} from './airport.js';
const $=id=>document.getElementById(id);
const rad=Math.PI/180,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(x,y,t)=>x+(y-x)*t;
const intro=$('intro'),hud=$('hud'),modal=$('modal'),world=$('world'),level=$('level'),power=$('power');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,1,29000);
const damp=(from,to,rate,dt)=>lerp(from,to,1-Math.exp(-rate*dt));
let renderer,aircraft,shadow,state='menu',f,view=0,last,frame,sound=false,audio,gain,engine,stick=[0,0],keys={},notice='',noticeUntil=0;
const instructions=()=>free?
 '<p>Fly through all five gold rings in order. The blue ring shows what comes next. Circle back if you miss.</p><p>Hold left or right to turn. Release to keep your new heading. Use up and down to climb or descend, or drag the stick. Adjust power with + / −. Stay within 6 km of the airport on each axis.</p><p>C changes camera, M toggles sound and P pauses.</p>':'<p>Use ← → to bank and ↑ ↓ to raise or lower the nose. WASD or dragging the stick works too. Adjust power with + / − or the slider.</p><p>Pass all five gold rings in order. Gear (G) and flaps (F) start down. Aim for 130 knots. Touching down above 150 knots or descending faster than 1,160 ft/min causes a crash. Release the stick to return to the approach attitude. Correct in small taps and level the wings before landing. Brake (B) after touchdown. Space starts a go-around.</p><p>C changes camera, M toggles sound and P pauses. This is an arcade game, not a training device.</p>';
function resize(){
 if(!renderer)return;
 const w=innerWidth,h=innerHeight,ratio=w/h;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(1850000/(w*h))));
 renderer.setSize(w,h);
 camera.aspect=ratio;
 camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(.349,.55/ratio)));
 camera.updateProjectionMatrix();
 if(f)draw();
}
function boot(){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 world.append(renderer.domElement);
 world.style.backgroundImage='url('+SKY+')';
 scene.fog=new T.FogExp2(0xf8c5a1,.00048);
 scene.add(new T.HemisphereLight(0xd4ddff,0x615260,1.19));
 const sun=new T.DirectionalLight(0xffd9aa,3.5);sun.position.set(-14,32,-70);scene.add(sun);
 const rim=new T.DirectionalLight(0xffdec3,1.28);rim.position.set(60,32,4);scene.add(rim);
 aircraft=jet();
 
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
 });
 shadow=airport(scene);gates=course(scene);blast=explosion(scene);scene.add(aircraft.jet);
 resize();
 $('launch').disabled=false;$('launch').textContent='Start flight  →';
}
function record(score){
 try{
  const k='sunset-rings-'+free+'-'+level.selectedIndex;
  const high=Math.max(Number(localStorage.getItem(k))||0,score||0);
  if(score)localStorage.setItem(k,high);
  $('best').textContent=high?'Personal best · '+high+' / 100':'';
 }catch{}
}
function choose(value){
 free=value;
 const current=Math.max(0,level.selectedIndex);
 const names=free?['Skyway','East bank','West valley','Lake turn','Grand circuit']:['Calm','Light breeze','Crosswind','Gusts','Strong gusts'];
 level.replaceChildren(...names.map((name,i)=>new Option((i+1)+' · '+name,i)));
 level.selectedIndex=current;
 $('free').setAttribute('aria-pressed',free);
 $('landing').setAttribute('aria-pressed',!free);
 $('brief').textContent=free?'Explore the valley. Fly through five gold rings in order to finish the route.':'Fly through five gold rings, land at 130 knots and brake to a stop on runway 36.';
 record();
}
$('free').onclick=()=>choose(true);
$('landing').onclick=()=>choose(false);
choose(false);level.onchange=()=>record();
function centerStick(){stick=[0,0];$('stick').firstElementChild.style.transform=''}
let remainder=0;
function resetInput(){keys={};centerStick();remainder=0}
function start(){
 resetInput();power.value=45;
 f={x:0,free,z:2690,h:2900*.0524,rollInput:0,pitchInput:0,heading:0,bank:0,pitch:1.6,speed:130,vs:-3.51,power:45,time:0,level:level.selectedIndex,gear:true,flaps:true,brake:false,ground:false,climb:false,offset:0};
 if(free)Object.assign(f,{h:180,speed:155,gear:false,flaps:false,vs:0});
 gates.load(f);blast.reset();hud.classList.toggle('free',free);
 view=1;noticeUntil=0;aircraft.gear.scale.y=free?.1:1;aircraft.flaps.rotation.x=free?0:.32;
 intro.hidden=true;hud.hidden=false;
 $('go').disabled=false;labels();resume();
}
function resume(){
 modal.hidden=true;hud.inert=false;intro.inert=false;
 state='flight';last=performance.now();hum();cancelAnimationFrame(frame);frame=requestAnimationFrame(loop);
}
function panel(mode,top,title,description,button){
 state=mode;cancelAnimationFrame(frame);resetInput();hum();
 modal.hidden=false;hud.inert=true;intro.inert=true;
 $('status').textContent=top;$('title').textContent=title;$('description').innerHTML=description;
 $('next').textContent=button;$('restart').hidden=mode!=='paused';$('exit').hidden=mode==='guide';
 $('next').focus();
}
function pause(){if(state==='flight')panel('paused',free?'Freestyle':'Runway 36','Flight paused',instructions(),'Resume')}
function menu(){
 state='menu';f=null;modal.hidden=true;hud.hidden=true;intro.hidden=false;intro.inert=false;hud.inert=false;hum();$('launch').focus();
}
function end(msg,reason,score=0){
 if(score)record(score);
 const advance=score&&f.level<4;
 f.advance=!!advance;
 panel('result',score?'Level '+(f.level+1)+' complete · '+score+' / 100':'Flight ended',msg,'<p>'+reason+'</p>',advance?'Next level':'Fly again');
}
$('guide').onclick=()=>panel('guide','Flight controls','How to fly',instructions(),'Back');
$('launch').onclick=start;$('pause').onclick=pause;$('restart').onclick=start;$('exit').onclick=menu;
$('next').onclick=()=>state==='paused'?resume():state==='guide'?menu():retry();
function retry(){
 if(f.advance)level.selectedIndex=f.level+1;
 record();start();
}
function crash(title,reason){
 f.impact={title,reason:reason+' Impact speed '+Math.round(f.speed)+' knots · descent '+Math.round(Math.max(0,-f.vs)*196.85)+' ft/min.',age:0};
 view=1;resetInput();hum();
 if(sound&&audio){
  const buffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate),samples=buffer.getChannelData(0);
  let low=0;
  for(let i=0;i<samples.length;i++){low=.91*low+.09*(Math.random()*2-1);samples[i]=low*1.6*Math.exp(-5*i/samples.length)}
  const src=audio.createBufferSource();src.buffer=buffer;src.connect(audio.destination);src.start();
 }
}
function checkGate(x,z){
 const result=gates.check(f,x,z);
 if(result==='miss'&&!free)return end('Missed a checkpoint','Pass through each gold ring before landing. You cleared '+f.passed+' of 5.');
 if(result==='hit'){
  if(f.passed===5&&free)return end('Route complete','All five checkpoints cleared in '+f.time.toFixed(1)+' seconds.',Math.max(10,Math.round(100-Math.max(0,f.time-[55,59,64,74,83][f.level])*.6)));
  notify(f.passed===5?'5 / 5 · Line up for landing':'Checkpoint '+f.passed+' / 5',1.2);
 }
}
function notify(text,duration=2){notice=text;noticeUntil=f.time+duration}
function labels(){
 for(const [k,yes,no] of [['gear','Down','Up'],['flaps','Full','Up'],['brake','On','Off']]){
  $(k).querySelector('strong').textContent=f[k]?yes:no;$(k).setAttribute('aria-pressed',f[k]);
 }
}
function hum(){
 if(gain)gain.gain.setTargetAtTime(sound&&state==='flight'&&!f?.impact?.056:0,audio.currentTime,.08);
}
function audioToggle(){
 try{
  if(!audio){
   audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination);
   engine=audio.createOscillator();engine.type='triangle';engine.frequency.value=86;engine.connect(gain);engine.start();
   const buffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
   const n=buffer.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
   const wind=audio.createBufferSource(),filter=audio.createBiquadFilter();wind.buffer=buffer;wind.loop=true;filter.frequency.value=1300;
   wind.connect(filter);filter.connect(gain);wind.start();
  }
  audio.resume();sound=!sound;hum();$('wave').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'m16 9 6 6m0-6-6 6');
 }catch{notify('Audio is unavailable')}
}
function action(id){
 if(state!=='flight')return;
 if(id==='pause')return pause();
 if(id==='audio')return audioToggle();
 if(f.impact||(free&&id!=='camera'))return;
 if(id==='camera'){view=(view+1)%3;notify(['Chase view','Tail view','Pilot view'][view],1);return}
 if(id==='brake'){
  if(!f.ground)return notify('Apply the brakes after touchdown');
  f.brake=!f.brake;
 }else if(f.ground||f.climb)return;
 else if(id==='go'){
  f.climb=true;f.goTime=f.time;power.value=100;f.brake=false;notify('Going around · Positive climb',5)
 }else f[id]=!f[id];
 labels();
}
for(const id of ['gear','flaps','brake','audio','camera','go'])$(id).onclick=()=>action(id);
const bindings={KeyG:'gear',KeyF:'flaps',KeyB:'brake',KeyM:'audio',KeyC:'camera',Space:'go',KeyP:'pause'};
addEventListener('keydown',e=>{
 if(state!=='flight'){
  if(e.code==='Escape')state==='paused'?resume():menu();
  if(state==='paused'&&e.code==='KeyP'&&!e.repeat)resume();
  return;
 }
 if(e.code==='Escape')return pause();
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(bindings[e.code]||e.code.startsWith('Arrow'))e.preventDefault();
 if(!e.repeat&&bindings[e.code])action(bindings[e.code]);
 keys[e.code]=true;
});
addEventListener('keyup',e=>delete keys[e.code]);
const joy=$('stick');
function steer(e){
 const r=joy.getBoundingClientRect();
 const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 const distance=Math.hypot(x,y)||1;
 const magnitude=clamp((distance/(r.width*.4)-.05)/.95,0,1);
 stick=[x,y].map(v=>v/distance*magnitude);
 joy.firstElementChild.style.transform='translate('+stick.map(a=>a*80+'%').join(',')+')';
}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);steer(e)};
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))steer(e)};
joy.onlostpointercapture=centerStick;
function response(input){
 const v=clamp(input,-1,1);
 return v*(.48+.52*v*v);
}
addEventListener('resize',resize);addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
const press=(...codes)=>Number(codes.some(c=>keys[c]));
function simulate(dt){
 if(f.impact){
  f.impact.age+=dt;
  if(f.impact.age>=2.15)end(f.impact.title,f.impact.reason);
  return;
 }
 const t=f.time+=dt;
 const oldX=f.x,oldZ=f.z;
 // Ramp keyboard taps and give the stick finer resolution near its center.
 f.rollInput=damp(f.rollInput,press('ArrowRight','KeyD')-press('ArrowLeft','KeyA'),10,dt);
 f.pitchInput=damp(f.pitchInput,press('ArrowUp','KeyW')-press('ArrowDown','KeyS'),11,dt);
 const lateral=response(f.rollInput+stick[0]);
 const vertical=response(f.pitchInput-stick[1]);
 if(f.ground){
  f.speed=Math.max(0,f.speed-dt*(f.brake?19:2.4));f.vs=0;
  f.bank*=Math.exp(-5*dt);f.pitch*=Math.exp(-1.8*dt);
  f.heading=damp(f.heading,lateral*.07,3,dt);
  f.x+=dt*f.speed*.5144*Math.sin(f.heading);
  f.z-=dt*f.speed*.5144;
  if(Math.abs(f.x)>27||f.z<-1480)return crash('Runway excursion','Keep the jet centered and apply the brakes after landing.');
  if(f.speed<=0)return end('Welcome to Sunset', 'Stopped on runway 36. Touchdown at '+Math.round(f.touchSpeed)+' knots, '+Math.round(Math.abs(f.touchX))+' m from center. Try the other wind conditions for a new challenge.',f.score);
  return;
 }
 if(f.climb&&t-f.goTime>5)return end('Go-around complete','You climbed away from the runway. Fly another approach when you’re ready.');
 const wind=[0,.75,1.6,-1.9,2.35][f.level];
 const gust=[0,0,.26,.65,1][f.level]*(Math.sin(t*1.55)*1.35+Math.cos(t*.85));
 const throttleInput=press('Equal','NumpadAdd','ShiftLeft')-press('Minus','NumpadSubtract','ShiftRight');
 if(throttleInput){f.accum=clamp((f.accum??+power.value)+throttleInput*dt*42,0,100);power.value=f.accum}else f.accum=null;
 f.power=f.climb?100:+power.value;
 if(free){
  f.bank=damp(f.bank,lateral*52,3.8,dt);
  f.pitch=damp(f.pitch,1.6+vertical*19,4,dt);
  f.speed=damp(f.speed,110+f.power-(f.pitch-1.6)*.45,.52,dt);
  const v=f.speed*.5144;
  f.heading+=dt*9.81*Math.tan(f.bank*rad)/v;
  f.vs=damp(f.vs,v*Math.sin((f.pitch-1.6)*rad),3.8,dt);
  const travel=dt*Math.sqrt(Math.max(0,v*v-f.vs*f.vs));
  f.x+=travel*Math.sin(f.heading);f.z-=travel*Math.cos(f.heading);f.h+=dt*f.vs;
  if(f.h<80&&shadow.hitsBuilding(f.x,f.h,f.z))return crash('Building impact','Climb above the rooftops before turning.');
  if(f.h<=0){f.h=0;return crash('Ground impact','Pull up earlier to stay airborne.')}
  if(Math.max(Math.abs(f.x),Math.abs(f.z))>6000||f.h>1500)return end('Outside the valley','Turn back when you see the map warning. Stay below 4,920 feet.');
  return checkGate(oldX,oldZ);
 }
 const targetBank=f.climb?0:lateral*22+gust*1.65;
 const flare=f.h<6&&f.speed>108&&f.speed<151?1.75*(1-f.h/6):0;
 const targetPitch=f.climb?12:1.6+vertical*7+flare;
 f.bank=damp(f.bank,targetBank,4.6,dt);
 f.pitch=damp(f.pitch,targetPitch,4.8,dt);
 f.heading+=dt*(9.81*Math.tan(f.bank*rad)/(f.speed*.5144)-f.heading*.85);
 const targetSpeed=130+(f.power-45)*.96+(!f.gear?5:0)+(!f.flaps?9:0)-(f.pitch-1.6)*.85;
 f.speed=lerp(f.speed,targetSpeed,dt*.4);
 f.vs=lerp(f.vs,-3.51+(f.pitch-1.6)*1.05+(f.speed-130)*.093+gust*.25,dt*3);
 f.x+=dt*(f.speed*.5144*Math.sin(f.heading)+wind+gust);
 f.z-=dt*f.speed*.5144*Math.cos(f.heading);
 f.h+=dt*f.vs;
 if(!f.climb)checkGate(oldX,oldZ);
 if(state!=='flight')return;
 f.offset+=dt*Math.min(1,Math.abs(f.x)/30);
 if(f.speed<98&&!f.climb)return end('Airspeed too low','Increase power and keep your speed near 130 knots.');
 if(Math.abs(f.x)>155||f.z<-1100)return end('Missed the runway','Watch the correction at the top. Use short steering inputs to stay near the centerline.');
 if(f.h<=0){
  f.h=0;
  if(f.vs < -5.9||Math.abs(f.bank)>12||f.speed>150)return crash('Hard landing','Aim for 130 knots, level the wings and ease the nose up before touchdown.');
  if(f.z>0||f.z<-900||Math.abs(f.x)>26)return crash('Outside the landing zone','Touch down between the runway edges, beyond the green threshold lights. Aim just past the runway number.');
  if(!f.gear||!f.flaps)return crash('Check the configuration','Lower the landing gear and set full flaps before touching down.');
  if(f.passed!==5)return end('Incomplete approach','Pass all five rings before landing.');
  f.ground=true;f.touchSpeed=f.speed;f.touchX=f.x;
  f.score=Math.max(15,Math.round(100-Math.abs(f.x)*1.2-Math.abs(f.speed-130)*.7-Math.abs(f.vs)*1.3-Math.abs(f.z+210)*.04-f.offset*.75));
  power.value=f.power=0;f.vs=0;noticeUntil=0;
 }
}
function readouts(){
 const h=Math.round(f.h*3.28084),s=Math.round(f.speed);
 $('alt').textContent=h;$('spd').textContent=s;
 $('alt').parentElement.style.setProperty('--val',clamp(h/(free?1600:500)*280,0,280)+'deg');
 $('spd').parentElement.style.setProperty('--val',clamp(s/(free?220:180)*280,0,280)+'deg');
 $('vs').textContent=Math.round(f.vs*196.85);$('pct').textContent=f.power+'%';
 $('ball').style.transform='rotate('+f.bank+'deg) translateY('+(f.pitch*1.2)+'px)';
 $('stage').textContent=f.ground?'Runway 36 · Rollout':f.climb?'Go-around':'RWY 36  ·  '+Math.round(Math.max(0,f.z+210))+' m';
 const dev=f.h-(f.z+210)*.0524;
 $('message').textContent=f.ground?(f.brake?'Braking':'Apply brakes · B'):f.climb?'Climbing':Math.abs(f.x)>3?(f.x>0?'← Left ':'Right → ')+Math.round(Math.abs(f.x))+' m':dev>7?'High · Lower nose':dev< -7?'Low · Raise nose':'On approach';
 let tip='';
 if(f.time<2.75)tip='Arrows or stick to steer  ·  G gear  ·  F flaps';
 if(!f.gear||!f.flaps)tip='Set gear down and full flaps';
 if(f.speed<114||f.speed>146)tip=f.speed<114?'Increase power':'Reduce power';
 if(f.h<7&&!f.climb&&f.gear&&f.flaps)tip=Math.abs(f.bank)>4?'Level the wings':f.vs< -3?'Ease the nose up':'Hold steady';
 if(f.ground)tip=f.brake?'Braking to a stop':'Press B or tap Brakes';
 const gate=f.gates[f.passed];
 if(gate&&!f.climb){
  const dx=gate.x-f.x,dz=gate.z-f.z,dh=gate.h-f.h;
  const a=Math.atan2(dx,-dz)-f.heading;
  const turn=Math.atan2(Math.sin(a),Math.cos(a))/rad;
  $('stage').textContent='L'+(f.level+1)+' · Ring '+(f.passed+1)+'/5 · '+Math.round(Math.hypot(dx,dz,dh))+' m';
  if(free){
   const steer=Math.abs(turn)<2?'Ahead':(turn<0?'← ':'→ ')+Math.round(Math.abs(turn))+'°';
   $('message').textContent=steer+' · '+(Math.abs(dh)<6?'Level':(dh>0?'↑ ':'↓ ')+Math.round(Math.abs(dh)*3.28)+' ft');
   tip='';
   if(Math.max(Math.abs(f.x),Math.abs(f.z))>5200||f.h>1320)tip='Map edge · Return to the route';
   if(f.h<55)tip='Terrain · Pull up';
  }
 }
 if(f.time<noticeUntil)tip=notice;
 if(!free&&!f.ground&&!f.climb&&f.speed>150)tip='Too fast · Reduce power below 150 knots';
 if(f.impact){$('stage').textContent='Impact';$('message').textContent=f.impact.title;tip=''}
 $('tip').hidden=!tip;$('tip').textContent=tip;
}
const focus=new T.Vector3();
function draw(dt=0){
 scene.fog.density=free?.00019:.00048-.00017*clamp((f.z-950)/940,0,1);
 const {jet,gear,flaps}=aircraft;
 jet.position.set(f.x,4.6+f.h+2.5*Math.sin(f.pitch*rad),f.z);jet.rotation.set(f.pitch*rad,-f.heading,-f.bank*rad,'YXZ');
 jet.visible=view!==2&&!f.impact;
 shadow.visible=!f.impact;
 if(f.impact)blast.update(f,f.impact.age);
 gear.scale.y=damp(gear.scale.y,f.gear?1:.1,7.6,dt);gear.visible=gear.scale.y>.13;
 flaps.rotation.x=damp(flaps.rotation.x,f.flaps?.32:0,5.6,dt);
 shadow.position.set(f.x-f.h*.57,.09,f.z+f.h*.55);
 shadow.rotation.z=-f.heading;shadow.material.opacity=.63*Math.exp(-f.h/50);
 const cam=view===0?[16,9,41]:view===1?[0,9.3,55]:[0,1.4,-14];
 camera.position.copy(jet.position).add(new T.Vector3(...cam));
 if(view===2)focus.set(f.x+f.heading*200,jet.position.y-14+(f.pitch-1.6)*2,f.z-215);
 else focus.copy(jet.position).add(new T.Vector3(view===0?1.7:0,1.7,-2));
 if(free){
  const yaw=new T.Vector3(0,1,0);
  const rotate=point=>point.sub(jet.position).applyAxisAngle(yaw,-f.heading).add(jet.position);
  if(view===2)focus.set(f.x,jet.position.y+(f.pitch-1.6)*3.3,f.z-215);
  else {
   const rise=clamp((f.pitch-1.6)*.58,-10,9);
   camera.position.y+=4-rise;
   focus.y+=.55;
   camera.position.z+=5;
  }
  rotate(camera.position);rotate(focus);
 }
 if(f.impact){
  const distance=73+f.impact.age*15;
  camera.position.set(f.x-Math.sin(f.heading)*distance,f.h+19,f.z+Math.cos(f.heading)*distance);
  focus.set(f.x,f.h+10,f.z);
 }
 camera.lookAt(focus);
 if(view===2)camera.rotateZ(f.bank*rad*.42);
 const horizon=camera.getWorldDirection(new T.Vector3());
 horizon.y=0;horizon.multiplyScalar(8000).add(camera.position).project(camera);
 const y=innerHeight*(1-horizon.y)*.5;
 const skyW=Math.max(innerWidth*1.18,(y+24)*2.85);
 world.style.backgroundSize=skyW+'px auto';world.style.backgroundPosition=(innerWidth-skyW)*.44+'px '+(y-skyW*763/2061*.981)+'px';
 renderer.render(scene,camera);
}
function loop(now){
 if(state!=='flight')return;
 let elapsed=Math.max(0,Math.min((now-last)/1000,.15));last=now;
 remainder+=elapsed;
 const step=1/120;
 while(remainder>=step&&state==='flight'){remainder-=step;simulate(step)}
 if(engine)engine.frequency.value=42+f.power*1.28;
 draw(elapsed);readouts();
 if(state==='flight')frame=requestAnimationFrame(loop);
}
try{boot()}catch(e){
 console.error(e);$('launch').textContent='3D unavailable';$('best').textContent='Open this file in Chrome or Edge with hardware acceleration enabled for WebGL 2.';
}
