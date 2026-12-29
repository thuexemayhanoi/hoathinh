import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC002',ten:'phòng cấp phép',
 cho:{thuHa:[-16,20],vaiPhu:[20,20],mam:[42,24]},
 may:[{ten:'toàn cảnh',cam:[0,54,195],nhin:[0,32,-6],fov:38},{ten:'trung cảnh',cam:[64,48,100],nhin:[-8,28,0],fov:34},{ten:'góc phụ',cam:[-72,50,86],nhin:[14,30,-14],fov:36}],
 dung(){const G=nh(null);

  const s=new K();s.hop(-36,36,-1,-1,-26,22,(x,y,z)=>(Math.floor((x+90)/3)+Math.floor((z+90)/3))%2?'#b9c4c9':'#d7dee0');G.add(s.ra({s:2}));
  const t=new K();t.hop(-36,36,0,42,-27,-27,(x,y)=>y<12?'#7fa8a0':y===12?'#f4ead2':(x+y+99)%17===0?'#e8dcc0':'#f2e7cd');
  t.hop(-37,-37,0,42,-27,2,(x,y)=>y<12?'#729a92':'#eadfc6');t.hop(37,37,0,42,-27,2,(x,y)=>y<12?'#729a92':'#eadfc6');
  for(let i=0;i<3;i++){const x=-24+i*24;t.hop(x-7,x+7,20,34,-26,-26,(a,b)=>b===20||b===34||Math.abs(a-x)===7?'#5d7d84':(a+b)%5===0?'#a8c8d8':'#c4dde8');t.hop(x,x,20,34,-26,-26,'#5d7d84');}
  G.add(t.ra({s:2}));
  const q=new K();q.hop(-30,30,0,13,-18,-12,(x,y)=>y===13?'#e8e2d2':x%12===0?'#6b4a2f':y<3?'#7a5a38':'#96683e');
  for(let i=0;i<4;i++){const x=-22+i*15;q.hop(x-4,x+4,14,24,-17,-17,(a,b)=>b===24?'#c93a2a':(a+b)%4===0?'#9fd8d2':'#eef4f2');q.hop(x-3,x+3,15,16,-13,-13,'#f6f1e2');q.cot(14,15,1.6,1.6,'#b3202a',3,x+5,-14);}
  G.add(q.ra({s:2}));
  const b=new K();b.hop(-14,14,33,40,-26,-26,(x,y)=>y===33||y===40||Math.abs(x)===14?'#f3b83a':'#20303c');
  for(const[dx,dy]of[[-8,36],[-7,37],[-7,35],[2,38],[3,37],[4,36],[5,35],[10,38],[10,36],[10,34]])b.set(dx,dy,-25,'#ff5a3c');
  b.cot(28,32,3.2,3.2,(x,y)=>y===32?'#f6f1e2':'#8a5a34',3,28,-24);b.set(28,32,-20,'#20303c');G.add(b.ra({s:2}));
  const g=new K();for(let i=0;i<5;i++){const x=-28+i*7;g.hop(x,x+5,7,8,-2,3,'#2f7fa8');g.hop(x,x+5,8,15,3,3,(a,bb)=>bb%3===0?'#256a8c':'#3590bc');g.hop(x,x,0,6,0,0,'#5a646c');g.hop(x+5,x+5,0,6,0,0,'#5a646c');}
  for(let i=0;i<3;i++){const x=16+i*8;g.hop(x,x+6,7,8,-4,1,'#c95a3a');g.hop(x,x+6,8,15,1,1,'#d96b47');g.hop(x,x,0,6,-2,-2,'#5a646c');g.hop(x+6,x+6,0,6,-2,-2,'#5a646c');}
  g.hop(-34,-30,0,26,-24,-14,(x,y)=>y%6===5?'#6b4a2f':['#c94f42','#e8a13a','#3a7fa8','#4f9a5a','#e8e2d2'][(x+y+90)%5]);
  g.cot(0,9,3,3,(x,y)=>y===9?'#3f7a4a':'#b56a42',3,33,-6);g.cot(10,16,y=>5-(y-10)*.5,y=>5-(y-10)*.5,(x,y,z)=>(x+z+90)%3===0?'#2f6b3a':'#4f9a5a',3,33,-6);
  G.add(g.ra({s:2}));
  return G;}};
