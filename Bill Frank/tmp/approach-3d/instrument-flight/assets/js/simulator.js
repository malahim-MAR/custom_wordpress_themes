(() => {
// Arcade model. Feet, knots, nautical miles and simulated seconds.
const root=document.querySelector('.game');
const $=s=>root.querySelector(s);
const screen=$('canvas'),ctx=screen.getContext('2d'),brief=$('.brief'),level=$('#level');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,l,h)=>Math.max(l,Math.min(x,h));
const rad=Math.PI/180;
let state='ready',f,keys={},stick=[0,0],pad=[0,0,0],lastButtons=[],tap=null,frame=0,last=0;
let sound=false,audio,engine,gain,shareText='';
const storeKey=()=> 'iflight-best-'+level.selectedIndex;
function best(score=0){
 try{
  const record=Math.max(score,Number(localStorage.getItem(storeKey()))||0);
  if(score)localStorage.setItem(storeKey(),String(record));
  $('#best').textContent='Personal best · '+record+' / 100';
 }catch{$('#best').textContent='Score storage unavailable'}
}
level.onchange=()=>best();
best();
function speak(text){if($('.console span').textContent!==text)$('.console span').textContent=text}
function hum(){
 if(!gain)return;
 gain.gain.setTargetAtTime(sound && state==='flying'?.042:0,audio.currentTime,.04);
}
$('#sound').onclick=()=>{
 try{
  if(!audio){
   audio=new AudioContext();engine=audio.createOscillator();gain=audio.createGain();
   engine.type='triangle';engine.frequency.value=70;gain.gain.value=0;
   engine.connect(gain).connect(audio.destination);engine.start();
  }
  audio.resume();sound=!sound;hum();
  $('#sound').textContent=sound?'Mute':'Sound off';
  $('#sound').setAttribute('aria-pressed',String(sound));
 }catch{$('#sound').textContent='Audio unavailable'}
};
function warning(){
 if(!audio||!sound)return;
 const beep=audio.createOscillator(),volume=audio.createGain();
 beep.frequency.value=620;volume.gain.value=.06;
 beep.connect(volume).connect(audio.destination);beep.start();beep.stop(audio.currentTime+.35);
}
function clearInput(){
 keys={};tap=null;pad=[0,0,0];stick=[0,0];$('.stick i').style.transform='';
}
function labels(){
 for(const k of ['gear','flaps','ap']){
  const btn=$('[data-key='+k+']');
  btn.setAttribute('aria-pressed',String(f[k]));
  btn.textContent={gear:'Gear '+(f.gear?'↓':'↑'),flaps:'Flaps '+(f.flaps?'↓':'↑'),ap:'AP '+(f.ap?'on':'off')}[k];
 }
}
function run(){
 root.classList.add('playing');$('#guide').open=false;resize();
 state='flying';brief.hidden=true;$('#pause').disabled=false;
 screen.focus({preventScroll:true});hum();last=performance.now();
 cancelAnimationFrame(frame);frame=requestAnimationFrame(loop);
}
$('#start').onclick=()=>{
 if(state==='paused'){run();return}
 clearInput();
 f={level:level.selectedIndex,time:0,nm:3,alt:900,x:0,hdg:0,pitch:0,bank:0,speed:100,power:50,
  vs:-500,gear:false,flaps:false,ap:false,error:0,samples:0,minimum:false,configured:false,go:false,call:'IAF',warned:false};
 labels();speak('IAF · Follow the gates');run();
};
function pause(){
 if(state!=='flying')return;
 root.classList.remove('playing');
 state='paused';cancelAnimationFrame(frame);clearInput();hum();
 brief.hidden=false;$('#pause').disabled=true;
 $('.brief h1').textContent='Flight paused';$('.brief p').textContent='Take your time. Slow is fast.';
 $('#start').textContent='Resume flight';level.parentElement.hidden=true;$('#share').hidden=true;
 $('#start').focus({preventScroll:true});speak('Paused');
}
$('#pause').onclick=pause;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('blur',pause);
function finish(success,message){
 root.classList.remove('playing');
 state='done';clearInput();hum();brief.hidden=false;$('#pause').disabled=true;
 const tracking=55*(1-f.error/Math.max(f.samples,.01));
 const score=Math.round(tracking+(f.configured?15:0)+(success?30:0));
 const grade=success?(score>=93?'A':score>=83?'B':'C'):'D';
 $('.brief h1').textContent=grade+' · '+score+' / 100';
 $('.brief p').textContent=message+' '+(f.configured?'':'Set gear and flaps before minimums. ')+(success?'“Slow is fast.”':'“Push no button before its time.”');
 shareText='Fly the Approach · '+level.options[f.level].text+' · '+grade+' · '+score+'/100';
 level.parentElement.hidden=false;$('#start').textContent='Fly again';$('#share').hidden=false;$('#share').textContent='Share score';
 best(score);speak(message);$('#start').focus({preventScroll:true});
}
$('#share').onclick=async()=>{
 try{
  if(navigator.share)await navigator.share({text:shareText,url:location.href});
  else{await navigator.clipboard.writeText(shareText+' '+location.href);$('#share').textContent='Copied'}
 }catch(e){if(e.name!=='AbortError')prompt('Share score',shareText+' '+location.href)}
};
function command(k){
 if(state!=='flying')return;
 if(k==='pause'){pause();return}
 if(f.go)return;
 if(k==='go'){
  if(!f.minimum){finish(false,'Go-around selected before the game decision point.');return}
  f.go=true;f.ap=false;f.power=100;f.goTime=f.time;f.call='Go around';speak(f.call);
 }else if(k==='ap'){
  f.ap=!f.ap;f.hold=f.alt;f.course=f.hdg;
 }else if(k==='gear'||k==='flaps') f[k]=!f[k];
 labels();
}
const mapping={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Equal:'more',NumpadAdd:'more',ShiftLeft:'more',ShiftRight:'more',ControlLeft:'less',ControlRight:'less',Minus:'less',NumpadSubtract:'less',KeyG:'gear',KeyF:'flaps',KeyP:'pause',Space:'go'};
window.addEventListener('keydown',e=>{
 if(e.target.closest('button,a') && ['Enter','Space'].includes(e.code))return;
 const k=mapping[e.code];if(!k||state!=='flying'||e.metaKey)return;
 e.preventDefault();if(e.repeat)return;
 if(e.code==='KeyA'){tap=performance.now();return}
 keys[k]=true;command(k);
});
window.addEventListener('keyup',e=>{
 if(e.code==='KeyA'&&tap!==null){
  if(performance.now()-tap<200)command('ap');
  tap=null;
 }
 delete keys[mapping[e.code]];
});
screen.addEventListener('blur',clearInput);
root.addEventListener('click',event=>{if(state==='flying' && event.target.closest('button') && event.detail)screen.focus({preventScroll:true})});
const joystick=$('.stick');
function steer(e){
 const box=joystick.getBoundingClientRect();
 stick=[e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2].map(v=>clamp(v/(box.width*.4),-1,1));
 $('.stick i').style.transform='translate('+stick.map(x=>x*70+'%').join(',')+')';
}
joystick.onpointerdown=e=>{joystick.setPointerCapture(e.pointerId);steer(e)};
joystick.onpointermove=e=>{if(joystick.hasPointerCapture(e.pointerId))steer(e)};
joystick.onlostpointercapture=()=>{stick=[0,0];$('.stick i').style.transform=''};
root.querySelectorAll('[data-key]').forEach(btn=>{
 const k=btn.dataset.key;
 if(k==='more'||k==='less'){
  btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);keys[k]=true};
  btn.onlostpointercapture=()=>delete keys[k];
  btn.onclick=()=>{if(state==='flying')f.power=clamp(f.power+(k==='more'?2:-2),0,100)};
 }else btn.onclick=()=>command(k);
});
function gamepad(){
 let g;
 try{g=navigator.getGamepads?.()[0]}catch{return}
 if(!g){pad=[0,0,0];lastButtons=[];return}
 const dead=x=>Math.abs(x)>.12?x:0;
 pad=[dead(g.axes[0]),dead(g.axes[1]),(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0)];
 ['gear','flaps','ap','go','','','','','','pause'].forEach((k,i)=>{
  if(k&&g.buttons[i]?.pressed&&!lastButtons[i])command(k);
 });
 lastButtons=g.buttons.map(b=>b.pressed);
}
const input=k=>keys[k]?1:0;
function step(dt){
 const t=f.time+=dt;
 const wind=[0,4,7][f.level],gust=f.level===2?Math.sin(t*.83)*4+Math.sin(t*1.6)*2:0;
 const roll=input('right')-input('left')-Number(tap!==null&&performance.now()-tap>=200)+stick[0]+pad[0];
 const pitch=input('up')-input('down')-stick[1]-pad[1];
 f.power=clamp(f.power+(input('more')-input('less')+pad[2])*dt*8,0,100);
 const bankTarget=f.ap?clamp((f.course-f.hdg)*3,-18,18):clamp(roll,-1,1)*19;
 f.bank+=((f.go?0:bankTarget+gust)-f.bank)*Math.min(1,dt*1.8);
 f.hdg+=1091*Math.tan(f.bank*rad)/f.speed*dt;
 const pitchTarget=f.go?9:f.ap?clamp(3.33+(f.hold-f.alt)*.08,-6,9):clamp(pitch,-1,1)*7;
 f.pitch+=(pitchTarget+gust*.1-f.pitch)*Math.min(1,dt*1.75);
 const target=100+(f.power-50)*.84-Number(f.gear)*3-Number(f.flaps)*3-f.pitch*1.1;
 f.speed+=(target-f.speed)*dt*.23;
 f.vs=-f.speed*5+f.pitch*150;
 f.alt+=f.vs*dt/60;
 f.nm-=f.speed*Math.cos(f.hdg*rad)*dt/3600;
 f.x+=(Math.sin(f.hdg*rad)*f.speed+wind+gust)*1.688*dt;
 if(engine)engine.frequency.value=45+f.power*.6;
 if(f.go){
  if(t-f.goTime>7)finish(f.level===2,f.level===2?'Correct missed approach.':'Runway visible. Try a landing on this level.');
  return;
 }
 const v=Math.abs(f.alt-f.nm*300);
 f.error+=dt*(.4*Math.min(1,Math.abs(f.x)/175)+.35*Math.min(1,v/110)+.25*Math.min(1,Math.abs(f.speed-100)/22));
 f.samples+=dt;
 if(f.alt<=400&&!f.gear&&!f.warned){warning();f.warned=true}
 if(f.alt<=200&&!f.minimum){
  f.minimum=true;f.decision=t;f.configured=f.gear&&f.flaps;warning();
 }
 f.call=f.minimum?'Minimums':f.alt<=310?'Approaching minimums':f.ap?'HDG / ALT HOLD':t<6?'IAF':'';
 speak(f.minimum?(f.level===2?'Minimums · No runway · Go around':'Minimums · Runway visible'):f.call||(!f.gear&&f.alt<400?'Check gear':'Track the magenta gates'));
 if(f.speed<69||Math.abs(f.x)>650||v>360||t>165){finish(false,'Outside the game approach limits.');return}
 if(f.minimum&&f.level===2&&t-f.decision>10){finish(false,'No runway in sight. Select TO/GA at minimums.');return}
 if(f.alt<=0||f.nm<-.12){
  const ok=f.level!==2&&f.gear&&f.flaps&&Math.abs(f.x)<85&&Math.abs(f.nm)<.12&&Math.abs(f.vs)<730&&Math.abs(f.speed-100)<16&&Math.abs(f.bank)<10;
  finish(ok,ok?'Touchdown on centerline.':'Landing missed. Check speed, alignment and descent.');
 }
}
// Fit instruments around the usable viewport. All distances below are logical pixels.
let width,height,unit,centerY,compact,short,portrait;
function resize(){
 const dpr=Math.min(2,window.devicePixelRatio||1);
 width=root.clientWidth;height=root.clientHeight;
 screen.width=Math.round(width*dpr);screen.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 short=height<=490;compact=width<760||short;
 const top=short&&width>530?52:compact?94:125;
 const bottom=($('.controls').offsetHeight||88)+32;
 centerY=(top+height-bottom)/2;
 portrait=width<700 && height-bottom-top>width*.9;
 unit=Math.max(.26,Math.min(width/960,(height-top-bottom)/510,1.55));
}
window.addEventListener('resize',resize);
const observer=new ResizeObserver(resize);
observer.observe(root);observer.observe($('.controls'));
const white='#f8fbff',pink='#ff67ca',yellow='#ffdf76',glass='rgba(6,19,42,.78)',cyan='#9ef8ff';
function box(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function line(x,y,u,v,color=white,w=1){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
}
function text(value,x,y,size=17,color=white){
 ctx.font='600 '+size+'px Inter, sans-serif';ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,x,y);
}
function gradient(y,h,colors){
 const g=ctx.createLinearGradient(0,y,0,h);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
}
function tape(x,value,inc,label){
 const big=compact?1.36:1;
 box(x-68,-144,136,288,glass);
 text(label,x,-116,17*big,cyan);
 for(let i=-2;i<=2;i++){
  const n=Math.round(value/inc)+i,y=(value/inc-n)*49;
  if(n<0||Math.abs(y)>91||Math.abs(y)<29)continue;
  text(n*inc,x,y,17*big);
  line(x-68,y,x-55,y);line(x+55,y,x+68,y);
 }
 box(x-72,-25,144,50,'#061128');text(Math.round(value),x,0,compact?36:29,white);
 text(label==='KIAS'?'KT':'FT',x,118,16*big,cyan);
}
// A moving horizon and layered ridges sit behind the fixed instrument overlay.
function world(){
 const stable=reduced.matches, runway=f.minimum&&f.level<2;
 const span=Math.hypot(width,height)/unit+300;
 ctx.save();
 if(!stable)ctx.rotate(-f.bank*rad);
 const horizon=-52+(stable?0:f.pitch*7);
 box(-span,-span,2*span,span+horizon,gradient(-height/unit*.58,horizon,['#102752','#4b74a6','#8eb0ca','#ffd0ac']));
 box(-span,horizon,2*span,span,gradient(horizon,height/unit*.65,['#a48a96','#364561','#0b1832']));
 const sun=ctx.createRadialGradient(220,horizon-32,0,220,horizon-32,225);
 sun.addColorStop(0,'#ffefd4');sun.addColorStop(.22,'#ffb379a3');sun.addColorStop(1,'#ffaf7200');
 box(-5,horizon-257,450,450,sun);
 ctx.fillStyle='#fff5d3';ctx.beginPath();ctx.arc(220,horizon-32,17,0,2*Math.PI);ctx.fill();
 for(let j=0;j<3;j++){
  ctx.fillStyle=j===2?gradient(horizon,height/unit*.53,['#444d6b','#142443']):['#897d94','#635e7d'][j];
  ctx.beginPath();ctx.moveTo(-span,span);
  for(let x=-span;x<=span+20;x+=20){
   const d=x+f.hdg*5;
   const peak=(Math.sin(d/92+j*2)*28+Math.sin(d/22+j)*7+Math.sin(d/11)*4-28)*Math.min(1,Math.abs(d)/460);
   ctx.lineTo(x,horizon+peak+j*22);
  }
  ctx.lineTo(span,span);ctx.lineTo(-span,span);ctx.closePath();ctx.fill();
 }
 if(runway){
  const x=-f.x*1.3-f.hdg*6;
  const depth=height/unit+420;
  ctx.fillStyle='#192638';ctx.beginPath();ctx.moveTo(x-17,horizon);ctx.lineTo(x+17,horizon);ctx.lineTo(x+depth*.48,depth);ctx.lineTo(x-depth*.48,depth);ctx.fill();
  const phase=stable?0:(f.time*.9)%1;
  for(let i=0;i<36;i++){
   const d=((i+phase)/36)**2*depth,y=horizon+d,w=16+d*.45;
   line(x,y,x,y+d*.048,white,1+d*.013);
   for(const side of [-1,1])box(x+side*w-2,y,4+d*.01,3+d*.008,yellow);
  }
 }else{
  const fog=ctx.createLinearGradient(0,horizon-80,0,horizon+145);
  fog.addColorStop(0,'#dce6ff00');fog.addColorStop(.48,'#efe1dfc9');fog.addColorStop(1,'#b1c0dc35');
  box(-span,horizon-80,2*span,span+80,fog);
  for(let i=0;i<12;i++){
   const x=((i*163+(stable?0:f.time*4))%1750)-875,y=25+Math.cos(i*10)*73;
   const cloud=ctx.createRadialGradient(x,y,0,x,y,166);
   cloud.addColorStop(0,'#ffffff69');cloud.addColorStop(1,'#ffffff00');
   box(x-166,y-166,332,332,cloud);
  }
 }
 if(!f.go){
  ctx.shadowColor='#fc1688';ctx.shadowBlur=9;
  for(let i=5;i>=0;i--){
   const z=i+(stable?.5:(f.nm*4+4)%1),w=207/(1+z*.85);
   const x=-f.x*w/130-f.hdg*6,y=(f.alt-f.nm*300)*w/115+horizon+52;
   ctx.strokeStyle='#fa269d';ctx.lineWidth=4;
   ctx.strokeRect(x-w,y-w*.52,w*2,w*1.04);
  }
  ctx.shadowBlur=0;
 }
 ctx.restore();
}
function draw(){
 ctx.save();ctx.translate(width/2,centerY);ctx.scale(unit,unit);world();
 const heading=Math.round(f.hdg);
 if(portrait){
  // Group the readouts above and below the gates on a tall, narrow display.
  const dy=Math.min(470,(height-225)/unit*.39);
  function strip(y,values){
   box(-450,y-49,900,98,glass);
   values.forEach(([label,value],i)=>{
    const x=900*((i+.5)/values.length-.5);
    text(label,x,y-19,26,cyan);
    text(value,x,y+17,36);
   });
  }
  strip(-dy,[['KIAS',Math.round(f.speed)],['HDG',String(((heading%360)+360)%360).padStart(3,'0')+'°'],['ALT FT',Math.max(0,Math.round(f.alt))]]);
  strip(dy,[['POWER',Math.round(f.power)+'%'],['NM',Math.max(0,f.nm).toFixed(2)],['VS',Math.round(f.vs)],['AoA',Math.round(6+f.pitch*.35+(100-f.speed)*.2)+'°']]);
  ctx.scale(1.39,1.39);
 }
 const big=compact?1.37:1;
 if(!portrait){
 box(-173,-222,346,50,glass);
 for(let i=-2;i<=2;i++){
  if(compact&&i%2)continue;
  text(String(((heading+i*10)%360+360)%360).padStart(3,'0')+'°',i*68,-197,(i?15:20)*big,i?white:yellow);
 }
 }
 for(let i=-4;i<=4;i++){
  const a=i*10*rad;
  line(134*Math.sin(a),-134*Math.cos(a),147*Math.sin(a),-147*Math.cos(a),white,2);
 }
 text('▼',146*Math.sin(f.bank*rad),-146*Math.cos(f.bank*rad),19*big,yellow);
 const loc=clamp(-f.x/150,-1,1),gs=clamp((f.alt-f.nm*300)/100,-1,1);
 const fdX=clamp(loc*80-f.hdg*6,-104,104),fdY=clamp(gs*90+f.pitch*6,-86,86);
 ctx.shadowColor='#0c143c';ctx.shadowBlur=5;
 line(fdX,-48,fdX,48,pink,6);line(-76,fdY,76,fdY,pink,6);
 line(-123,0,-29,0,yellow,6);line(29,0,123,0,yellow,6);box(-6,-6,12,12,yellow);
 ctx.shadowBlur=0;
 if(!portrait){
 tape(-391,f.speed,10,'KIAS');tape(391,Math.max(0,f.alt),100,'ALT');
 }
 box(239,-116,60,232,glass);text('GS',269,-94,16*big);
 box(-153,123,306,43,glass);text('LOC',-119,145,14*big);
 for(let i=-2;i<=2;i++){box(i*38-2,143,4,4,white);box(267,i*35-2,4,4,white)}
 text('◆',loc*76,144,24*big,pink);text('◆',269,gs*70,24*big,pink);
 if(!portrait){
 box(-299,-104,60,208,glass);text('AoA',-269,-80,15*big);
 const aoa=clamp(6+f.pitch*.35+(100-f.speed)*.2,1,14);
 for(let i=1;i<=14;i++)box(-284,88-i*10,30,7,i>aoa?'#52617c':i>10?'#ff735c':cyan);
 box(-388,184,776,50,glass);
 text('PWR '+Math.round(f.power)+'%',-295,209,17*big);
 text(Math.max(0,f.nm).toFixed(2)+' NM',-103,209,17*big);
 text(f.ap?'HDG / ALT':'ILS 360°',90,209,17*big,cyan);
 text('VS '+Math.round(f.vs),282,209,17*big);
 }
 ctx.restore();
}
function loop(now){
 if(state!=='flying')return;
 gamepad();
 let remaining=Math.min(.1,(now-last)/1000)*3;last=now;
 while(remaining>0&&state==='flying'){
  const dt=Math.min(.025,remaining);step(dt);remaining-=dt;
 }
 if(state==='flying'){draw();frame=requestAnimationFrame(loop)}
}
$('#start').disabled=false;
resize();
})();
