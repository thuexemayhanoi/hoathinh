import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC097',ten:'văn phòng khởi nghiệp',
 cho:{thuHa:[-14,20],vaiPhu:[20,20],mam:[42,24]},
 may:[{ten:'toàn cảnh',cam:[0,54,195],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[66,48,104],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-70,52,90],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-36,36,-1,-1,-26,22,(x,y,z)=>(Math.floor((x+90)/6)+Math.floor((z+90)/6))%2?'#c8d4d8':'#dde6e8');
  s.hop(-18,14,0,0,0,16,(x,y,z)=>Math.abs(x+2)===16||z===0||z===16?'#159a97':'#f2d8c9');G.add(s.ra({s:2}));
  const t=new K();t.hop(-36,36,0,42,-27,-27,(x,y)=>(x+y+99)%19===0?'#e4ecec':'#f4f7f5');
  t.hop(-37,-37,0,42,-27,4,(x,y)=>y>14&&y<36&&(x+y)%2===0?'#b8dce8':'#eef3f2');t.hop(37,37,0,42,-27,4,'#eef3f2');
  t.hop(-30,-4,16,36,-26,-26,(x,y)=>x===-30||x===-4||y===16||y===36?'#5a646c':'#ffffff');
  for(let i=0;i<6;i++)t.hop(-27+i*4,-25+i*4,18,20+i*2,-25,-25,['#159a97','#f2621b','#f3b83a','#2f6b8a','#e88ca0','#4f9a5a'][i]);
  for(let i=0;i<8;i++)t.set(-27+i*3,32+Math.round(Math.sin(i)*1.5),-25,'#c93a2a');
  for(let r=0;r<4;r++)for(let c=0;c<5;c++)t.hop(6+c*5,9+c*5,20+r*5,23+r*5,-26,-26,['#ffe97a','#f2b8c6','#a6efe4','#b8e0b0','#f6c98a'][(r+c)%5]);
  G.add(t.ra({s:2}));
  const d=new K();for(const[x,z]of[[-24,-10],[0,-12],[24,-10]]){
   d.hop(x-10,x+10,12,13,z-5,z+5,'#e8e2d2');for(const a of[x-9,x+9])for(const c of[z-4,z+4])d.hop(a,a,0,11,c,c,'#5a646c');
   for(const dx of[-5,4]){d.hop(x+dx-3,x+dx+3,14,14,z-2,z+2,'#3a3f47');d.hop(x+dx-3,x+dx+3,14,20,z-3,z-3,(a,b)=>a===x+dx-3||a===x+dx+3||b===20?'#23262f':'#a8d4e8');}
   d.cot(14,16,1.4,1.4,'#f6f1e2',3,x+8,z+3);}
  for(const[x,z,c]of[[-28,10,'#f2621b'],[-18,14,'#159a97'],[28,12,'#f3b83a']])d.cot(0,7,y=>7-Math.abs(y-3)*.8,y=>6-Math.abs(y-3)*.7,c,3,x,z);
  d.hop(16,32,0,7,8,14,'#2f7fa8');d.hop(16,32,7,14,13,14,'#3590bc');d.hop(16,18,7,12,8,14,'#256a8c');d.hop(30,32,7,12,8,14,'#256a8c');
  for(const[x,z]of[[-33,-20],[33,-20]]){d.cot(0,6,3,3,'#b56a42',3,x,z);d.cot(7,16,y=>5.4-Math.abs(y-12)*1,y=>5-Math.abs(y-12)*.9,(a,b,c)=>(a+b+c+90)%3===0?'#2f6b3a':'#4f9a5a',3,x,z);}
  G.add(d.ra({s:2}));
  return G;}};
