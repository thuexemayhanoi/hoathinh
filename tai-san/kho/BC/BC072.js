import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC072',ten:'nhà bà',
 cho:{thuHa:[-14,22],vaiPhu:[18,22],mam:[42,24]},
 may:[{ten:'toàn cảnh',cam:[0,56,198],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[68,50,108],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-72,54,96],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-38,38,-1,-1,-28,24,(x,y,z)=>Math.abs(x)<10&&z>0?'#d8b98a':(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#6db06a':'#82c47c');
  for(let i=0;i<34;i++){const x=-36+((i*31)%72),z=-4+((i*19)%26);if(Math.abs(x)>11)s.set(x,0,z,['#f2621b','#e88ca0','#f6f1e2','#f3b83a'][i%4]);}
  G.add(s.ra({s:2}));
  const n=new K();n.hop(-28,28,0,26,-28,-18,(x,y)=>y<6?'#c9a877':(x*2+y+99)%17===0?'#e8d9b8':'#f2e2bc');
  for(let y=0;y<7;y++)n.hop(-31+y,31-y,27+y,27+y,-30+y,-15-y,(x)=>x%3===0?'#8a3a2e':'#b5543e');
  n.hop(-28,28,20,20,-8,-8,'#8a5a34');for(const x of[-26,-9,9,26])n.hop(x,x,0,19,-8,-8,'#6b4a2f');
  n.hop(-6,6,0,18,-17,-17,(x,y)=>x===0?'#4a2f1e':y%5===0?'#5d3d24':'#7a5230');
  for(const x of[-20,14])n.hop(x,x+8,9,19,-17,-17,(a,b)=>a===x||a===x+8||b===9||b===19?'#2f7a6b':(a+b)%4===0?'#ffe9a8':'#a8d4e8');
  n.hop(-24,24,21,24,-17,-17,(x,y)=>y===21||y===24?'#f3b83a':'#7a2f2a');
  G.add(n.ra({s:2}));
  const d=new K();for(const[x,z]of[[-32,-2],[32,-4],[-34,14]]){d.cot(0,12,1.4,1.4,'#6b4a2f',3,x,z);
   d.cot(13,23,y=>7.6-Math.abs(y-18)*1.15,y=>6.8-Math.abs(y-18), (a,b,c)=>(a+b+c+90)%5===0?'#f2a65a':(a+b+c+90)%3===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  for(const x of[-18,-13,16,21]){d.cot(0,7,3,3,(a,b)=>b===7?'#8a5a34':'#a56b3e',3,x,-4);d.cot(8,9,2.2,2.2,'#6b4a2f',3,x,-4);}
  d.hop(8,14,6,7,-6,-2,'#96683e');d.hop(8,14,7,13,-2,-2,'#a56b3e');d.hop(8,8,0,5,-4,-4,'#6b4a2f');d.hop(14,14,0,5,-4,-4,'#6b4a2f');
  d.hop(7,15,0,0,-7,-1,'#6b4a2f');
  for(let x=-30;x<=-12;x++)d.set(x,17-Math.round(Math.sin((x+30)/18*Math.PI)*2),6,'#5a646c');
  for(const[x,c]of[[-28,'#f2b8c6'],[-22,'#a6efe4'],[-16,'#f6f1e2']])d.hop(x,x+4,11,15,6,6,c);
  d.cot(0,4,3,3,'#b56a42',3,-10,-4);d.cot(5,9,y=>4.4-Math.abs(y-7),y=>4-Math.abs(y-7),'#4f9a5a',3,-10,-4);
  G.add(d.ra({s:2}));
  return G;}};
