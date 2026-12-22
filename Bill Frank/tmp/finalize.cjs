const fs=require('fs'),dir='../instrument-flight/';
function edit(file,fn){const path=dir+file;fs.writeFileSync(path,fn(fs.readFileSync(path,'utf8')))}
edit('assets/js/simulator.js',s=>s.replace('let width,height,unit,centerY,compact,short;','let width,height,unit,centerY,compact,short,portrait;').replace(' centerY=(top+height-bottom)/2;', ' centerY=(top+height-bottom)/2;\n portrait=width<700 && height-bottom-top>width*.9;').replace("const big=compact?1.36:1;","const big=compact?1.36:1;").replace(" const big=compact?1.37:1;",` if(portrait){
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
 if(!portrait){`).replace(' for(let i=-4;i<=4;i++){',' }\n for(let i=-4;i<=4;i++){').replace(' tape(-391',' if(!portrait){\n tape(-391').replace(" box(239,-116"," }\n box(239,-116").replace(" box(-299,-104", " if(!portrait){\n box(-299,-104").replace(" ctx.restore();\n}\nfunction loop"," }\n ctx.restore();\n}\nfunction loop").replace("$('#guide').open=false;","$('#guide').open=false;resize();").replace("  ctx.lineTo(span,horizon+92);ctx.lineTo(-span,horizon+92);", "  ctx.lineTo(span,span);ctx.lineTo(-span,span);").replace("ctx.lineTo(span,horizon+92);ctx.lineTo(-span,horizon+92);","ctx.lineTo(span,span);ctx.lineTo(-span,span);").replace("ctx.lineTo(span,horizon+92);ctx.closePath();ctx.fill();","ctx.lineTo(span,span);ctx.lineTo(-span,span);ctx.closePath();ctx.fill();").replace("ctx.moveTo(-span,horizon+90)","ctx.moveTo(-span,span)").replace("ctx.fillStyle=['#897d94','#635e7d','#444d6b'][j]","ctx.fillStyle=j===2?gradient(horizon,height/unit*.53,['#444d6b','#142443']):['#897d94','#635e7d'][j]"));
edit('functions.php',s=>s.replace("add_action('wp_enqueue_scripts',function(){",`function iflight_game_view(){
    return is_page_template('page-flight-simulator.php') || (is_page('flight-simulator') && !get_page_template_slug());
}
add_action('wp',function(){
    if(iflight_game_view()) show_admin_bar(false);
});
add_action('wp_enqueue_scripts',function(){`).replace("    $game = is_page_template('page-flight-simulator.php') || (is_page('flight-simulator') && !get_page_template_slug());","    $game = iflight_game_view();"));
edit('page-flight-simulator.php',s=>s.replace('show_admin_bar(false);',''));
edit('assets/css/main.css',s=>s.replace('.game canvas{display:block;outline-offset:-4px;', '.game canvas{display:block;outline-offset:-2px;').replace('.game:not(.playing) canvas', '.game canvas:focus-visible{outline:1px solid #ffffff55;box-shadow:none}\n.game:not(.playing) canvas'));
