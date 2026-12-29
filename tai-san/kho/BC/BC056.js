import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC056',ten:'phố ngập dung nham',
 cho:{thuHa:[-26,24],vaiPhu:[26,24],mam:[46,26]},
 may:[{ten:'toàn cảnh',cam:[0,60,205],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[72,52,112],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-76,56,100],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-40,40,-1,-1,-30,26,(x,y,z)=>{
   const song=Math.abs(z-Math.round(Math.sin(x/9)*5)-2)<6;
   if(song)return (x*3+z+90)%5===0?'#ffd23c':(x+z+90)%3===0?'#ff7a1a':'#e8480c';
   return (x*2+z+90)%9===0?'#4a3a36':'#5d4a42';});
  G.add(s.ra({s:2,phat:1}));
  const n=new K();for(const[x0,x1,h,c,ng]of[[-40,-18,34,'#8a7a72',2],[-14,8,28,'#9a8478',-2],[12,34,38,'#7a6a68',3]]){
   n.hop(x0,x1,0,h,-30,-23,(x,y)=>y%10===9?'#5d4a42':(x+y+ng+99)%13===0?'#4a3a36':c);
   for(let y=0;y<4;y++)n.hop(x0-1+y+ng,x1+1-y+ng,h+y,h+y,-31+y,-22-y,'#3a2f2c');
   for(let f=0;f<3;f++)for(let w=x0+3;w<x1-3;w+=7)if(7+f*10<h)n.hop(w,w+3,7+f*10,14+f*10,-22,-22,(x,y)=>(x+y)%4===0?'#ffb03a':'#2b2320');}
  G.add(n.ra({s:2}));
  const d=new K();for(const[x,z,r]of[[-30,14,6],[-8,18,4],[22,16,7],[34,-12,5],[-34,-14,5]]){
   d.cot(0,r,r,r,(a,b,c)=>b===r&&(a+c+90)%3===0?'#ff7a1a':(a+b+c+90)%4===0?'#332825':'#4a3a36',2.2,x,z);}
  for(let i=0;i<9;i++)d.hop(-4,4,2+Math.round(Math.sin(i/8*Math.PI)*3),2+Math.round(Math.sin(i/8*Math.PI)*3),-8+i*3,-6+i*3,(x)=>x%3===0?'#6b4a2f':'#96683e');
  for(const[x,z]of[[-22,-6],[14,10],[28,-4]]){d.cot(0,13,1,1,'#332825',3,x,z);d.cot(14,20,y=>5-(y-14)*.7,y=>5-(y-14)*.7,(a,b,c)=>(a+b+c+90)%3===0?'#6b625e':'#8a7f7a',3,x,z);}
  for(let i=0;i<26;i++){const x=-36+((i*29)%72),z=-24+((i*17)%44);d.set(x,3+((i*7)%16),z,i%3?'#ffb03a':'#ff7a1a');}
  G.add(d.ra({s:2,phat:1}));
  return G;}};
