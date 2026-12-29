import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC071',ten:'lâu đài bóng tối',
 cho:{thuHa:[-14,24],vaiPhu:[18,24],mam:[44,26]},
 may:[{ten:'toàn cảnh',cam:[0,66,215],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[74,56,116],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-78,62,104],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-40,40,-1,-1,-30,26,(x,y,z)=>Math.abs(x)<7&&z>-18?'#6b625e':(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#3f4a42':'#4d5a4c');
  s.hop(-40,40,0,0,20,24,(x,y,z)=>(x+z+90)%4===0?'#2f6b8a':'#3a7fa8');G.add(s.ra({s:2}));
  const n=new K();n.hop(-26,26,0,34,-30,-22,(x,y)=>(x+y+99)%11===0?'#2e2a3a':y%8===7?'#45405c':'#3a3550');
  for(let x=-26;x<=26;x+=6)n.hop(x,x+3,35,38,-30,-22,'#45405c');
  n.hop(-8,8,0,22,-21,-21,(x,y)=>Math.abs(x)<6&&y<18?(y%4===0?'#1c1826':'#4a2f1e'):'#5d5678');
  for(let i=0;i<6;i++){n.set(-5+i*2,18,-20,'#c8d0d4');n.set(-5+i*2,2,-20,'#c8d0d4');}
  n.hop(-11,11,24,28,-21,-21,(x,y)=>y===24||y===28||Math.abs(x)===11?'#f3b83a':'#241f38');
  for(const x of[-18,-12,12,18])n.hop(x,x+2,24,30,-21,-21,(a,b)=>(a+b)%3===0?'#ffb03a':'#6b4a8a');
  for(const x of[-32,32]){n.cot(0,40,7,7,(a,b,c)=>(a+b+c+99)%9===0?'#2e2a3a':'#403a58',3,x,-24);
   for(let y=0;y<8;y++)n.cot(41+y,41+y,8-y,8-y,(a,b)=>b%3===0?'#241f38':'#332b4d',3,x,-24);
   n.hop(x,x,49,55,-24,-24,'#c8d0d4');n.hop(x,x+5,53,55,-24,-24,'#6b2f8a');
   n.hop(x-2,x+2,28,35,-16,-16,(a,b)=>(a+b)%3===0?'#ffb03a':'#8a5ab8');}
  n.cot(0,46,8,8,(a,b,c)=>(a+b+c+99)%10===0?'#2e2a3a':'#453e62',3,0,-28);
  for(let y=0;y<10;y++)n.cot(47+y,47+y,9-y*.9,9-y*.9,'#2b2444',3,0,-28);
  n.hop(0,0,57,64,-28,-28,'#c8d0d4');n.hop(0,6,61,63,-28,-28,'#8a2f4a');
  G.add(n.ra({s:2}));
  const d=new K();for(const x of[-14,14]){d.cot(0,12,1,1,'#4a2f1e',3,x,-12);d.cot(13,16,2.6,2.6,(a,b)=>b===16?'#ffd23c':'#ff7a1a',3,x,-12);}
  for(const[x,z]of[[-30,8],[30,6]]){d.cot(0,16,1.4,1.4,'#332825',3,x,z);
   for(let i=0;i<5;i++){d.set(x+(i%2?i:-i),16+i,z,'#332825');d.set(x-(i%2?i:-i),15+i,z,'#40342e');}}
  d.cot(38,46,6,6,(a,b,c)=>Math.hypot(a,b-42)>4?'#f6ecd2':undefined,2,-34,-28);
  for(let i=0;i<18;i++)d.set(-36+((i*23)%72),34+((i*11)%22),-29,'#f6f1e2');
  G.add(d.ra({s:2,phat:1}));
  return G;}};
