import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC033',ten:'công viên nhỏ',
 cho:{thuHa:[-14,22],vaiPhu:[18,22],mam:[42,24]},
 may:[{ten:'toàn cảnh',cam:[0,58,200],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[68,50,108],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-72,54,96],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-38,38,-1,-1,-28,24,(x,y,z)=>{
   if(Math.hypot(x-18,(z+8)*1.5)<13)return (x+z+90)%4===0?'#5fb8d8':'#7fcbe8';
   if(Math.abs(z-Math.round(Math.sin(x/11)*6)-8)<3)return (x+z+90)%5===0?'#d8b98a':'#e8d0a4';
   return (Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#5da85e':'#74bd6d';});
  for(let i=0;i<40;i++){const x=-36+((i*37)%72),z=-26+((i*23)%48);if(Math.hypot(x-18,(z+8)*1.5)>=14)s.set(x,0,z,['#f2621b','#f6f1e2','#e88ca0','#f3b83a'][i%4]);}
  G.add(s.ra({s:2}));
  const d=new K();for(const[x,z,h]of[[-30,-18,26],[-14,-22,21],[2,-20,29],[32,-20,23],[-34,4,19],[34,14,20]]){
   d.cot(0,h-9,1.5,1.5,'#6b4a2f',3,x,z);d.cot(h-8,h,y=>8.4-Math.abs(y-(h-4))*1.25,y=>7.6-Math.abs(y-(h-4))*1.1,(a,b,c)=>(a*2+b+c+90)%5===0?'#f2a65a':(a+b+c+90)%3===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  for(const[x,z]of[[-24,14],[8,16],[-6,-12]]){d.hop(x-6,x+6,6,7,z-2,z+2,'#8d99a5');d.hop(x-6,x+6,7,12,z+2,z+2,(a,b)=>b%2===0?'#7a8894':'#9aa8b4');d.hop(x-5,x-4,0,5,z,z,'#6b7680');d.hop(x+4,x+5,0,5,z,z,'#6b7680');}
  for(const[x,z]of[[-20,-4],[26,8]]){d.cot(0,20,1,1,'#2f4a44',3,x,z);d.cot(21,24,2.6,2.6,'#ffe9a8',3,x,z);d.hop(x-3,x+3,25,25,z-3,z+3,'#2f4a44');}
  d.hop(-32,-24,0,14,-14,-8,'#c93a2a');for(let i=0;i<8;i++)d.hop(-24+i*2,-23+i*2,13-i*2,14-i*2,-13,-9,'#f3b83a');
  d.hop(24,24,0,16,16,16,'#5a646c');d.hop(34,34,0,16,16,16,'#5a646c');d.hop(24,34,16,16,16,16,'#5a646c');
  for(const x of[27,31]){d.hop(x,x,6,15,16,16,'#8d99a5');d.hop(x-2,x+2,5,5,14,18,'#2f7fa8');}
  d.cot(0,3,2.2,2.2,'#f6f1e2',3,14,-6);d.set(16,4,-6,'#f6f1e2');d.set(17,5,-6,'#f3b83a');
  G.add(d.ra({s:2}));
  return G;}};
