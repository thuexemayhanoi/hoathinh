// Quay phim thành từng khúc PNG/JPEG → H.264 không tiếng. Mỗi khung chỉ phụ thuộc thời gian nên chia khúc cho nhiều máy vẫn khớp.
// node phim/render.mjs H06 --rong 1080 --khuc 3/16 --ra out/      hoặc --tu 40 --den 52 (giây)
import{mo}from'./may/trinh-duyet.mjs';import{spawn}from'node:child_process';import{once}from'node:events';import fs from'node:fs';import path from'node:path';
const A=process.argv.slice(2),ma=A[0]||'H06',lay=(k,m)=>{const i=A.indexOf('--'+k);return i<0?m:A[i+1];};
const W=+lay('rong',1080),H=Math.round(W*16/9/2)*2,FPS=+lay('fps',30),ra=lay('ra','out'),crf=lay('crf','15'),ms=+lay('ms',4);fs.mkdirSync(ra,{recursive:true});
const{pg,loi,dong}=await mo('phim/phim.html');const r=await pg.evaluate(([m,w,h,ms])=>khoiDong(m,w,h,{ms}),[ma,W,H,ms]);const tong=Math.round(r.dai*FPS);
let a=0,b=tong,ten='phim';const k=lay('khuc');if(k){const[i,n]=k.split('/').map(Number);a=Math.round(tong*(i-1)/n);b=Math.round(tong*i/n);ten='khuc-'+String(i).padStart(2,'0');}
if(lay('tu')){a=Math.round(+lay('tu')*FPS);b=Math.min(tong,Math.round(+lay('den',r.dai)*FPS));ten=`doan-${a}-${b}`;}
const f=path.join(ra,ten+'.mp4'),tam=f+'.dang.mp4';if(fs.existsSync(f)){console.log('đã có',f);await dong();process.exit(0);}
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',String(FPS),'-i','-','-c:v','libx264','-preset',lay('preset','medium'),'-crf',crf,'-pix_fmt','yuv420p','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g',String(FPS),'-r',String(FPS),tam],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();for(let i=a;i<b;i++){const u=await pg.evaluate(t=>khung(t,{chat:.96}),(i+.5)/FPS);const d=Buffer.from(u.slice(u.indexOf(',')+1),'base64');if(!ff.stdin.write(d))await once(ff.stdin,'drain');if((i-a)%60===59)console.log(`${ten} ${i-a+1}/${b-a} · ${((Date.now()-t0)/(i-a+1)).toFixed(0)} ms/khung`);if(loi.length){console.log('LỖI ở khung',i,loi.join('\n'));ff.kill();await dong();process.exit(1);}}
ff.stdin.end();const[m]=await once(ff,'close');await dong();if(m){process.exit(m);}fs.renameSync(tam,f);console.log('xong',f,b-a,'khung');
