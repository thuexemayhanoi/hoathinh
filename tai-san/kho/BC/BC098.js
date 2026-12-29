import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC098',ten:'võ đài ngầm',
 cho:{thuHa:[-14,8],vaiPhu:[16,8],mam:[40,12]},
 may:[{ten:'toàn cảnh',cam:[0,58,200],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[70,52,110],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-74,60,98],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-38,38,-1,-1,-28,24,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#4a4048':'#5a4e58');G.add(s.ra({s:2}));
  const t=new K();t.hop(-38,38,0,42,-29,-29,(x,y)=>(x+Math.floor(y/3)*3+99)%8===0?'#332b38':y%3===0?'#241f2c':'#453a4d');
  t.hop(-39,-39,0,42,-29,6,(x,y)=>y%3===0?'#2c2434':'#3d3244');t.hop(39,39,0,42,-29,6,(x,y)=>y%3===0?'#2c2434':'#3d3244');
  t.hop(-20,20,30,38,-28,-28,(x,y)=>y===30||y===38||Math.abs(x)===20?'#f3b83a':'#6b1f2a');
  for(let i=-16;i<=16;i+=4)t.set(i,34+(i%8===0?1:0),-27,'#ffe9a8');
  for(const x of[-30,30]){t.hop(x-4,x+4,18,28,-28,-28,(a,b)=>b===18||b===28?'#f3b83a':'#2f4a6b');}
  G.add(t.ra({s:2}));
  const v=new K();v.hop(-20,20,0,1,-14,14,(x,y,z)=>y===1?(Math.abs(x)===20||Math.abs(z)===14?'#c93a2a':(x+z+90)%6===0?'#d8d2c4':'#e8e2d2'):'#5d4a6b');
  for(const[x,z]of[[-20,-14],[20,-14],[-20,14],[20,14]])v.cot(1,17,1.6,1.6,(a,b)=>b>17?'#f3b83a':'#c93a2a',3,x,z);
  for(const y of[8,12,16]){v.hop(-20,20,y,y,-14,-14,'#e8e2d2');v.hop(-20,20,y,y,14,14,y===12?'#159a97':'#c93a2a');
   v.hop(-20,-20,y,y,-14,14,'#2f6b8a');v.hop(20,20,y,y,-14,14,'#2f6b8a');}
  G.add(v.ra({s:2}));
  const d=new K();for(let r=0;r<3;r++){const y=r*5,z=19+r*2;
   d.hop(-34,-24,y,y+4,z,z+2,'#3d3244');d.hop(24,34,y,y+4,z,z+2,'#3d3244');
   for(let i=0;i<4;i++){d.cot(y+5,y+9,2.2,2,['#c94f42','#3a7fa8','#e8a13a','#4f9a5a'][(i+r)%4],3,-32+i*3,z+1);
    d.cot(y+5,y+9,2.2,2,['#e88ca0','#f6f1e2','#159a97','#f2621b'][(i+r)%4],3,26+i*3,z+1);}}
  for(const x of[-26,0,26]){d.hop(x-3,x+3,39,41,-20,-14,'#23262f');d.cot(38,38,2.4,2.4,'#ffe9a8',3,x,-17);
   for(let i=0;i<7;i++)d.hop(x-i,x+i,37-i*4,37-i*4,-17,-17,(a)=>Math.abs(a-x)===i?'#ffe9a8':undefined);}
  G.add(d.ra({s:2,phat:1}));
  return G;}};
