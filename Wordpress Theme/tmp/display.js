// Fit instruments around the usable viewport. All distances below are logical pixels.
let width,height,unit,centerY,compact,short;
function resize(){
 const dpr=Math.min(2,window.devicePixelRatio||1);
 width=root.clientWidth;height=root.clientHeight;
 screen.width=Math.round(width*dpr);screen.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 short=height<=490;compact=width<760||short;
 const top=short&&width>530?52:compact?94:125;
 const bottom=($('.controls').offsetHeight||88)+32;
 centerY=(top+height-bottom)/2;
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
  ctx.fillStyle=['#897d94','#635e7d','#444d6b'][j];
  ctx.beginPath();ctx.moveTo(-span,horizon+90);
  for(let x=-span;x<=span+20;x+=20){
   const d=x+f.hdg*5;
   const peak=(Math.sin(d/92+j*2)*28+Math.sin(d/22+j)*7+Math.sin(d/11)*4-28)*Math.min(1,Math.abs(d)/460);
   ctx.lineTo(x,horizon+peak+j*22);
  }
  ctx.lineTo(span,horizon+92);ctx.closePath();ctx.fill();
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
 const big=compact?1.37:1;
 box(-173,-222,346,50,glass);
 for(let i=-2;i<=2;i++){
  if(compact&&i%2)continue;
  text(String(((heading+i*10)%360+360)%360).padStart(3,'0')+'°',i*68,-197,(i?15:20)*big,i?white:yellow);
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
 tape(-391,f.speed,10,'KIAS');tape(391,Math.max(0,f.alt),100,'ALT');
 box(239,-116,60,232,glass);text('GS',269,-94,16*big);
 box(-153,123,306,43,glass);text('LOC',-119,145,14*big);
 for(let i=-2;i<=2;i++){box(i*38-2,143,4,4,white);box(267,i*35-2,4,4,white)}
 text('◆',loc*76,144,24*big,pink);text('◆',269,gs*70,24*big,pink);
 box(-299,-104,60,208,glass);text('AoA',-269,-80,15*big);
 const aoa=clamp(6+f.pitch*.35+(100-f.speed)*.2,1,14);
 for(let i=1;i<=14;i++)box(-284,88-i*10,30,7,i>aoa?'#52617c':i>10?'#ff735c':cyan);
 box(-388,184,776,50,glass);
 text('PWR '+Math.round(f.power)+'%',-295,209,17*big);
 text(Math.max(0,f.nm).toFixed(2)+' NM',-103,209,17*big);
 text(f.ap?'HDG / ALT':'ILS 360°',90,209,17*big,cyan);
 text('VS '+Math.round(f.vs),282,209,17*big);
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
