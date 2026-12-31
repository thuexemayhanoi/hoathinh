import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC032',ten:'ngã tư phố',
 cho:{thuHa:[-24,26],vaiPhu:[24,26],mam:[46,28]},
 may:[{ten:'toàn cảnh',cam:[0,64,215],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[74,54,116],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-78,60,104],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-40,40,-1,-1,-30,26,(x,y,z)=>{
   if(Math.abs(x)<13||z>-2&&z<16)return (x+z+90)%7===0?'#7d838a':'#8d9299';
   return (Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c9a877':'#dec09a';});
  for(let i=-11;i<=11;i+=4){s.hop(i,i+2,0,0,-6,-3,'#f6f1e2');s.hop(i,i+2,0,0,17,20,'#f6f1e2');}
  for(let i=-1;i<=14;i+=4){s.hop(-18,-15,0,0,i,i+2,'#f6f1e2');s.hop(15,18,0,0,i,i+2,'#f6f1e2');}
  s.hop(0,0,0,0,-30,-8,'#f3b83a');s.hop(-40,-20,0,0,7,7,'#f3b83a');s.hop(20,40,0,0,7,7,'#f3b83a');
  G.add(s.ra({s:2}));
  const n=new K();for(const[x0,x1,h,c]of[[-40,-16,36,'#f2c94c'],[16,40,42,'#f6e3b8'],[-40,-18,26,'#e8a87c']]){
   n.hop(x0,x1,0,h,-30,-20,(x,y)=>y%10===9?'#e0cfa8':c);
   for(let y=0;y<4;y++)n.hop(x0-1+y,x1+1-y,h+y,h+y,-31+y,-22-y,(x)=>x%3===0?'#8a3a2e':'#b5543e');
   for(let f=0;f<3;f++)for(let w=x0+3;w<x1-3;w+=7)if(8+f*11<h)n.hop(w,w+3,8+f*11,15+f*11,-22,-22,(x,y)=>y%2===0?'#2f7a6b':'#dceef2');}
  n.hop(18,38,0,30,-30,-22,(x,y)=>y%8===7?'#d8c49c':'#cfe0d8');
  for(let f=0;f<3;f++)for(let w=21;w<36;w+=6)n.hop(w,w+3,6+f*9,12+f*9,-21,-21,'#7fb8c9');
  G.add(n.ra({s:2}));
  const d=new K();for(const[x,z,den]of[[-15,-8,0],[15,18,1]]){
   d.cot(0,26,1.1,1.1,'#3a3f47',3,x,z);d.hop(x,x+(x<0?8:-8),26,26,z,z,'#3a3f47');
   const hx=x+(x<0?8:-8);d.hop(hx-2,hx+2,18,26,z-1,z+1,'#23262f');
   d.set(hx,24,z+2,den?'#3a3f47':'#ff3b30');d.set(hx,21,z+2,'#f3b83a');d.set(hx,18,z+2,den?'#2ecc71':'#3a3f47');}
  for(const[x,z]of[[-28,22],[30,22],[-32,-14]]){d.cot(0,11,1.2,1.2,'#6b4a2f',3,x,z);d.cot(12,22,y=>7.4-Math.abs(y-17)*1.05,y=>6.6-Math.abs(y-17)*.9,(a,b,c)=>(a+b+c+90)%4===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  d.hop(-9,9,4,8,2,6,'#2f6b8a');d.hop(-6,5,8,12,2,6,(x,y)=>x===-6||x===5||y===12?'#2f6b8a':'#c4e4f2');
  for(const x of[-6,6]){d.cot(0,4,3.6,3.6,'#23262f',2,x,4);d.cot(1,3,1.6,1.6,'#c8d0d4',2,x,4);}
  d.hop(20,26,9,12,-16,-16,'#2f7a4f');for(let i=0;i<4;i++)d.set(21+i,10,-15,'#ffffff');
  G.add(d.ra({s:2}));
  return G;}};
