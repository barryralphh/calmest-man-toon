import http from 'http';import fs from 'fs';import path from 'path';import{spawn}from'child_process';import puppeteer from 'puppeteer';
const[part,total]=process.argv.slice(2).map(Number);
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const srv=http.createServer((q,r)=>{const p=path.join('.',q.url.split('?')[0]);fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(8080);
const b=await puppeteer.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],protocolTimeout:600000});
const pg=await b.newPage();pg.on('pageerror',e=>{console.error(e);process.exit(1)});pg.on('console',m=>console.log(m.text()));
await pg.goto('http://localhost:8080/index.html',{waitUntil:'networkidle0'});await pg.waitForFunction('window.init');
const n=await pg.evaluate(()=>init());const a=Math.floor(n*part/total),z=Math.floor(n*(part+1)/total);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20',`part_${String(part).padStart(2,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let f=a;f<z;f++){const u=await pg.evaluate(x=>frame(x),f);if(!ff.stdin.write(Buffer.from(u.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if(f%100==0)console.log(f,'/',z)}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();
