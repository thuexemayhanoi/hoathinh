import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC031',ten:'ban công nhà Thu Hà',
 cho:{thuHa:[-12,8],vaiPhu:[16,8],mam:[38,12]},
 may:[{ten:'toàn cảnh',cam:[0,52,185],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[60,46,96],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-64,56,88],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-34,34,-1,-1,-16,18,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c98f63':'#e3b98c');
  s.hop(-34,34,-6,-2,17,18,'#a56b3e');s.hop(-34,34,-6,-2,-17,-16,'#a56b3e');G.add(s.ra({s:2}));
  const t=new K();t.hop(-34,34,0,40,-17,-17,(x,y)=>y<8?'#e8d9b8':'#f6e8c6');
  t.hop(-16,16,0,32,-16,-16,(x,y)=>x===-16||x===16||x===0||y===32?'#5d7d84':(x+y)%7===0?'#9fd0dc':'#c4e4f2');
  t.hop(-30,-22,16,28,-16,-16,(x,y)=>x===-30||x===-22||y===16||y===28?'#2f7a6b':'#dceef2');
  for(let i=0;i<7;i++){const x=-30+i*10;t.hop(x,x+4,34,39,-15,-15,['#f2b8c6','#a6efe4','#f6f1e2','#f3b83a','#c4e4f2','#e88ca0','#b8e0b0'][i]);}
  for(let x=-33;x<=33;x++)t.set(x,40-Math.round(Math.sin((x+33)/66*Math.PI)*2),-15,'#5a646c');
  G.add(t.ra({s:2}));
  const r=new K();r.hop(-34,34,9,10,17,17,'#2f4a44');r.hop(-34,34,0,1,17,17,'#2f4a44');
  for(let x=-33;x<=33;x+=3)r.hop(x,x,1,8,17,17,'#3a6b62');
  for(const z of[-8,2,12]){r.hop(-34,-34,9,10,z,z+5,'#2f4a44');r.hop(34,34,9,10,z,z+5,'#2f4a44');}
  for(let z=-14;z<=16;z+=3){r.hop(-34,-34,1,8,z,z,'#3a6b62');r.hop(34,34,1,8,z,z,'#3a6b62');}
  G.add(r.ra({s:2}));
  const d=new K();for(const[x,z,c]of[[-28,12,'#e88ca0'],[-20,14,'#f2621b'],[26,12,'#f3b83a'],[30,-8,'#c93a2a'],[-30,-10,'#e8a13a']]){
   d.cot(0,5,3.6,3.6,'#b56a42',3,x,z);d.cot(6,13,y=>5.4-Math.abs(y-10)*.9,y=>5-Math.abs(y-10)*.8,(a,b,cc)=>(a+b+cc+90)%5===0?c:(a+cc+90)%3===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  d.cot(10,11,7,7,'#e8e2d2',3,18,-6);d.hop(18,18,0,9,-6,-6,'#5a646c');
  for(const[x,z]of[[8,-6],[28,-6]]){d.hop(x-3,x+3,7,8,z-3,z+3,'#c93a2a');d.hop(x-3,x+3,8,14,z+3,z+3,'#d94f42');d.hop(x-3,x-3,0,6,z,z,'#5a646c');d.hop(x+3,x+3,0,6,z,z,'#5a646c');}
  d.cot(12,15,1.8,1.8,'#f6f1e2',3,16,-6);d.cot(12,14,1.4,1.4,'#8a5a34',3,21,-4);
  G.add(d.ra({s:2}));
  return G;}};
