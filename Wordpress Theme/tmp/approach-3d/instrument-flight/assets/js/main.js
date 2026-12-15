(() => {
'use strict';
const $ = s => document.querySelector(s);
const body=document.body, toggle=$('#toggle'), drawer=$('#drawer');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const save=navigator.connection?.saveData;
drawer.querySelectorAll('li').forEach((li,i)=>li.style.setProperty('--i',Math.min(i,9)));
function menu(open){
 body.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.firstElementChild.textContent=open?'Close':'Menu';
 drawer.inert=!open;
 drawer.setAttribute('aria-hidden',String(!open));
 for(const node of document.querySelectorAll('main,.sitefoot,.bar .brand,body>.screen-reader-text,#wpadminbar')) node.inert=open;
 toggle.focus({preventScroll:true});
}
toggle.onclick=()=>menu(drawer.inert);
drawer.onclick=e=>{if(e.target.closest('a'))menu(false)};
document.addEventListener('keydown',e=>{
 if(drawer.inert)return;
 if(e.key==='Escape') menu(false);
 if(e.key==='Tab'){
  const links=drawer.querySelectorAll('a[href]');
  const last=links[links.length-1]||toggle;
  if(e.shiftKey && document.activeElement===toggle){e.preventDefault();last.focus()}
  else if(!e.shiftKey && document.activeElement===last){e.preventDefault();toggle.focus()}
 }
});
const progress=$('.progress'), article=$('.single .entry');
function scroll(){
 const end=article?article.getBoundingClientRect().bottom+scrollY:document.documentElement.scrollHeight;
 body.classList.toggle('scrolled',scrollY>25);
 progress.style.setProperty('--read',Math.min(1,scrollY/Math.max(1,end-innerHeight)));
}
addEventListener('scroll',scroll,{passive:true});
addEventListener('resize',scroll);
addEventListener('pageshow',scroll);
const hero=$('.hero'), video=$('.sky video'), control=$('#motion');
if(hero){
 let paused=false;
 function playback(){
  const stop=paused||motion.matches||document.hidden;
  hero.classList.toggle('paused',stop);
  control.textContent=paused?'▷':'Ⅱ';
  control.setAttribute('aria-label',paused?'Play animation':'Pause animation');
  if(!video)return;
  if(stop||save){video.pause();if(motion.matches)hero.classList.remove('video');return}
  if(!video.src)video.src=video.dataset.src;
  video.muted=true;
  video.play().then(()=>hero.classList.add('video')).catch(()=>hero.classList.remove('video'));
 }
 control.onclick=()=>{paused=!paused;playback()};
 motion.addEventListener('change',playback);
 document.addEventListener('visibilitychange',playback);
 if(document.readyState==='complete')playback();else addEventListener('load',playback);
}
if('IntersectionObserver' in window && !motion.matches){
 const observer=new IntersectionObserver(entries=>{
  for(const {target:el,isIntersecting} of entries){
   if(!isIntersecting) continue;
   observer.unobserve(el);
   el.classList.remove('waiting');
   if(!el.hasAttribute('data-count')) continue;
   const original=el.textContent, value=parseInt(original),start=performance.now();
   function tick(now){
    const t=Math.min(1,(now-start)/950);
    el.textContent=Math.round(value*(1-(1-t)**3))+(original.endsWith('+')?'+':'');
    if(t<1 && !motion.matches)requestAnimationFrame(tick);else el.textContent=original;
   }
   requestAnimationFrame(tick);
  }
 },{rootMargin:'0px 0px 40px'});
 document.querySelectorAll('.postcard,.chapters details,.stats div,.cta>.row,.reading .entry>figure').forEach(el=>el.classList.add('reveal'));
 const observed=Array.from(document.querySelectorAll('.reveal,[data-count]'));

 observed.forEach(el=>{
  if(el.classList.contains('reveal')){
   el.style.setProperty('--delay',Array.from(el.parentNode.children).indexOf(el)%3*.08+'s');
   el.classList.add('waiting');
   el.addEventListener('focusin',()=>el.classList.remove('waiting'));
  }
  observer.observe(el);
 });
}
function chapter(){
 if(!/^#chapter-\d+$/.test(location.hash))return;
 const el=$(location.hash);
 if(el)el.open=true;
}
chapter();addEventListener('hashchange',chapter);
const nav=$('#contents');
if(nav){
 document.querySelectorAll('.entry h2,.entry h3').forEach((h,i)=>{
  h.id=h.id||'heading-'+i;
  const a=document.createElement('a');
  a.href='#'+encodeURIComponent(h.id);a.textContent=h.textContent;
  if(h.tagName==='H3')a.className='nested';
  nav.append(a);nav.hidden=false;
 });
 $('[data-copy]').onclick=async e=>{
  const button=e.currentTarget;
  try{await navigator.clipboard.writeText(location.href);button.textContent='Copied'}catch{prompt('Copy link',location.href)}
 };
}
})();
