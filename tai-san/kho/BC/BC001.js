import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC001',ten:'tiệm phở',
 cho:{thuHa:[-18,14],vaiPhu:[18,14],mam:[44,20]},
 may:[{ten:'toàn cảnh',cam:[0,52,190],nhin:[0,34,0],fov:38},{ten:'bàn ăn',cam:[60,46,96],nhin:[-10,30,6],fov:34},{ten:'quầy bếp',cam:[-70,50,80],nhin:[20,34,-30],fov:36}],
 dung(){const G=nh(null);
  const san=new K();san.hop(-35,35,-1,-1,-25,20,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#c98f63':'#e3b98c');G.add(san.ra({s:2}));
  const tuong=new K();tuong.hop(-35,35,0,42,-26,-26,(x,y)=>y<14?'#4f8f7a':y===14?'#f4ead2':(x*3+y+99)%13===0?'#f3dfb4':'#f7e8c6').hop(-36,-36,0,42,-26,4,(x,y)=>y<14?'#47836f':y===14?'#f4ead2':'#f0deb8');G.add(tuong.ra({s:2}));
  const quay=new K();quay.hop(6,32,0,13,-20,-13,(x,y)=>y===13?'#d9dde0':(x+y)%6===0?'#8a5a34':'#a56b3e');quay.cot(14,20,4.4,4.4,(x,y)=>y===20?'#f2c67a':'#b9c2c8',2.4,13,-16);quay.cot(14,18,3.4,3.4,'#aab4bb',2.4,24,-16);G.add(quay.ra({s:2}));
  const bien=new K();bien.hop(-20,20,33,40,-25,-25,(x,y)=>y===33||y===40||Math.abs(x)===20?'#f3b83a':'#c93a2a');G.add(bien.ra({s:2}));
  for(const[x,z]of[[-40,-14],[-52,16]]){const b=new K();b.hop(-13,13,22,23,-9,9,(i,j,k)=>(i+k+90)%5===0?'#c8d0d4':'#dfe5e8');for(const a of[-11,11])for(const c of[-7,7])b.hop(a,a,0,21,c,c,'#8d99a5');b.cot(24,28,2,2,'#c93a2a',3,-4,0);b.cot(24,27,1.6,1.6,'#efe6d2',3,3,2);const m=b.ra();m.position.copy(nh([x,0,z]).position);G.add(m);}
  return G;}};
