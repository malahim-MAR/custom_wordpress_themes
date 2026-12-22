const fs=require('fs'),esbuild=require('esbuild');
const b64=f=>fs.readFileSync(f).toString('base64');
let code=esbuild.buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false,legalComments:'none',target:'es2020',define:{SKY:JSON.stringify('data:image/webp;base64,'+b64('sky.webp'))}}).outputFiles[0].text;
let html=fs.readFileSync('index.html','utf8')
.replace('LANDING',b64('landing.webp'))
.replace('INTER',b64('../instrument-flight/assets/fonts/inter.woff2'))
.replace('BARLOW',b64('../instrument-flight/assets/fonts/barlow.woff2'))
.replace('SCRIPT',()=>code.replace(/<\/script/gi,'<\\/script'))
.replace('CREDITS',()=>['node_modules/three/LICENSE','../instrument-flight/assets/fonts/Inter-OFL.txt','../instrument-flight/assets/fonts/OFL.txt'].map(p=>fs.readFileSync(p,'utf8')).join('\n'));
fs.writeFileSync('../Fly the Approach.html',html);
console.log(html.length);
