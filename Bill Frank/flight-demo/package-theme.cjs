const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'),theme=path.join(root,'instrument-flight');
fs.copyFileSync(path.join(root,'Fly the Approach.html'),path.join(theme,'assets/approach.html'));
fs.copyFileSync(path.join(__dirname,'new.jpg'),path.join(theme,'assets/img/approach.jpg'));
execFileSync('tar.exe',['-a','-cf',path.join(root,'instrument-flight.zip'),'instrument-flight'],{cwd:root});
fs.copyFileSync(path.join(root,'instrument-flight.zip'),path.join(root,'instrument-flight-3d.zip'));
