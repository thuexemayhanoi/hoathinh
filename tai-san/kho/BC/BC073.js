import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC073',ten:'phố ngập nước',
 cho:{thuHa:[-24,24],vaiPhu:[24,24],mam:[46,26]},
 may:[{ten:'toàn cảnh',cam:[0,58,202],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[70,52,110],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-74,56,98],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-40,40,-1,0,-30,26,(x,y,z)=>y<0?'#5d7d84':(x*2+z+90)%6===0?'#a8e0f0':(x+z+90)%3===0?'#4fa8c9':'#63bcd8');
  for(let i=0;i<16;i++)s.hop(-36+i*5,-33+i*5,1,1,14-(i%4)*7,14-(i%4)*7,'#d8f2fa');
  G.add(s.ra({s:2}));
  const n=new K();for(const[x0,x1,h,c]of[[-40,-20,34,'#f2c94c'],[-16,4,42,'#f6e3b8'],[8,28,30,'#e8a87c'],[30,40,38,'#cfe0d8']]){
   n.hop(x0,x1,0,h,-30,-23,(x,y)=>y<4?'#7a8a8a':y%10===9?'#e0cfa8':c);
   for(let y=0;y<4;y++)n.hop(x0-1+y,x1+1-y,h+y,h+y,-31+y,-22-y,(x)=>x%3===0?'#8a3a2e':'#b5543e');
   for(let f=0;f<3;f++)for(let w=x0+3;w<x1-3;w+=7)if(8+f*11<h)n.hop(w,w+3,8+f*11,15+f*11,-22,-22,(x,y)=>y%2===0?'#2f7a6b':'#dceef2');
   n.hop(x0+2,x1-2,2,8,-22,-22,'#5d7d84');}
  G.add(n.ra({s:2}));
  const d=new K();for(let i=0;i<7;i++){const w=10-Math.abs(i-3)*2;d.hop(-w,w,2,4,-2+i*2,-1+i*2,(x,y)=>y===4?'#a56b3e':'#7a5230');}
  d.hop(-6,6,5,5,2,8,'#96683e');d.hop(8,8,4,16,4,4,'#6b4a2f');d.hop(8,13,13,16,4,4,'#f2b8c6');
  for(const[x,z]of[[-30,-12],[34,-12],[-14,16]]){d.cot(0,24,1,1,'#5a4632',3,x,z);d.hop(x-5,x+5,22,22,z,z,'#5a4632');
   for(let i=-5;i<=5;i++)d.set(x+i,21-Math.round(Math.abs(i)/3),z,'#2b2f36');}
  for(let i=0;i<8;i++)d.cot(2,4,3.4,3.4,(a,b)=>b===4?'#d8c49c':'#b8a078',3,-34+i*4,-14+(i%2)*3);
  for(const[x,z]of[[-26,10],[28,12]]){d.cot(2,4,4,4,'#c93a2a',2,x,z);d.cot(3,3,2.4,2.4,'#f6f1e2',2,x,z);}
  G.add(d.ra({s:2}));
  return G;}};
