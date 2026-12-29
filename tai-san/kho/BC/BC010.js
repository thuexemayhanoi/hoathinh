// phòng phỏng vấn: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC010',ten:'phòng phỏng vấn',
 cho:{thuHa:[-12,18],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,59,218],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-78,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[80,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-40,40,-1,-1,-28,24,(x,y,z)=>(x%6===0||z%6===0)?'#dfe5e8':'#b9c2c8');
  nen1.hop(-40,40,0,42,-29,-29,(x,y)=>y<13?'#33404f':y===13?'#f4ead2':((x*5+y*3+90)%19===0?'#cfe0ea':'#e8f0f4'));
  nen1.hop(-41,-41,0,42,-29,4,(x,y)=>y<13?'#33404f'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#cfe0ea':'#e8f0f4'));
  nen1.hop(41,41,0,42,-29,4,(x,y)=>y<13?'#33404f'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#cfe0ea':'#e8f0f4'));
  nen1.hop(-41,41,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(16,36,19,36,-28,-28,'#f4ead2');
  cuaSo2.hop(17,35,20,35,-28,-28,(x,y)=>(x===26||y===27)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#bfe3f2'));
  cuaSo2.hop(15,37,17,18,-28,-27,'#2e6fb7');
  G.add(cuaSo2.ra({s:2}));
  const cua3=new K();
  cua3.hop(-36,-24,0,39,-28,-28,'#f4ead2');
  cua3.hop(-35,-25,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(-30))<4?'#bfe3f2':(x%4===0?'#33404f':'#33404f'));
  cua3.cot(18,19,1.1,1.1,'#f2c67a',2.4,-27,-27);
  G.add(cua3.ra({s:2}));
  const bien4=new K();
  bien4.hop(-15,15,34,41,-28,-28,(x,y)=>y===34||y===41||Math.abs(x-(0))===15?'#ffffff':'#2e6fb7');
  for(let i=0;i<26;i++)if((i*6+278)%7<4)bien4.hop(-13+i,-13+i,36,39,-28+1,-28+1,'#ffffff');
  G.add(bien4.ra({s:2}));
  const ban5=new K();
  ban5.hop(-36,36,24,26,14,14,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban5.hop(-36,-36,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban5.hop(36,36,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban5.hop(-35,35,26,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban5.hop(-34,-33,0,23,-12,-11,'#33404f');
  ban5.hop(-34,-33,0,23,11,12,'#33404f');
  ban5.hop(33,34,0,23,-12,-11,'#33404f');
  ban5.hop(33,34,0,23,11,12,'#33404f');
  {const m=ban5.ra();m.position.copy(nh([0,0,-30]).position);G.add(m);}
  const ghe6=new K();
  ghe6.hop(-8,8,15,17,8,8,'#33404f');
  ghe6.hop(-8,-8,15,17,-7,7,'#33404f');
  ghe6.hop(8,8,15,17,-7,7,'#33404f');
  ghe6.hop(-7,7,17,17,-7,7,'#33404f');
  ghe6.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe6.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe6.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe6.hop(6,7,0,14,6,7,'#5a4632');
  ghe6.hop(-8,8,28,32,-9,-8,'#33404f');
  ghe6.hop(-8,-7,18,27,-9,-8,'#33404f');
  ghe6.hop(7,8,18,27,-9,-8,'#33404f');
  ghe6.hop(-8,8,21,23,-9,-8,'#33404f');
  {const m=ghe6.ra();m.position.copy(nh([-20,0,-8]).position);G.add(m);}
  const ghe7=new K();
  ghe7.hop(-8,8,15,17,8,8,'#33404f');
  ghe7.hop(-8,-8,15,17,-7,7,'#33404f');
  ghe7.hop(8,8,15,17,-7,7,'#33404f');
  ghe7.hop(-7,7,17,17,-7,7,'#33404f');
  ghe7.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe7.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe7.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe7.hop(6,7,0,14,6,7,'#5a4632');
  ghe7.hop(-8,8,28,32,-9,-8,'#33404f');
  ghe7.hop(-8,-7,18,27,-9,-8,'#33404f');
  ghe7.hop(7,8,18,27,-9,-8,'#33404f');
  ghe7.hop(-8,8,21,23,-9,-8,'#33404f');
  {const m=ghe7.ra();m.position.copy(nh([20,0,-8]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe8.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe8.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe8.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe8.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe8.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe8.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe8.hop(6,7,0,14,6,7,'#7a2a20');
  ghe8.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe8.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe8.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe8.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe8.ra();m.position.copy(nh([0,0,-52]).position);G.add(m);}
  const bang9=new K();
  bang9.hop(-24,24,28,66,0,0,'#7a5a38');
  bang9.hop(-24,-24,28,66,-1,-1,'#7a5a38');
  bang9.hop(24,24,28,66,-1,-1,'#7a5a38');
  bang9.hop(-23,23,66,66,-1,-1,'#7a5a38');
  bang9.hop(-22,22,30,64,1,1,(i,j)=>j>57?'#f2b83a':(j%7===0&&i>-16&&i<12&&((i*3+j+90)%13<8))?'#33404f':'#f7f9f7');
  bang9.hop(-22,22,25,27,0,4,'#7a5a38');
  {const m=bang9.ra();m.position.copy(nh([-46,0,-52]).position);G.add(m);}
  const cay10=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33404f';if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#33404f',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay10.ra();m.position.copy(nh([66,0,-40]).position);G.add(m);}
  const gia11=new K();
  gia11.hop(-9,-8,0,29,-4,4,'#6e7a86');
  gia11.hop(8,8,0,29,-4,4,'#6e7a86');
  gia11.hop(-9,9,2,2,-4,4,'#9fb2c0');
  gia11.cot(2,6,1.8,1.8,'#c93a2a',2.8,-5,-2);
  gia11.cot(2,7,1.8,1.8,'#f2b83a',2.8,0,2);
  gia11.cot(2,8,1.8,1.8,'#159a97',2.8,4,-2);
  gia11.cot(2,8,1.8,1.8,'#e8e2d2',2.8,8,2);
  gia11.cot(2,6,1.8,1.8,'#c93a2a',2.8,13,-2);
  gia11.hop(-9,9,10,10,-4,4,'#9fb2c0');
  gia11.cot(10,14,1.8,1.8,'#f2b83a',2.8,-5,-2);
  gia11.cot(10,15,1.8,1.8,'#159a97',2.8,0,2);
  gia11.cot(10,16,1.8,1.8,'#e8e2d2',2.8,4,-2);
  gia11.cot(10,14,1.8,1.8,'#c93a2a',2.8,8,2);
  gia11.cot(10,14,1.8,1.8,'#f2b83a',2.8,13,-2);
  gia11.hop(-9,9,17,17,-4,4,'#9fb2c0');
  gia11.cot(18,22,1.8,1.8,'#159a97',2.8,-5,-2);
  gia11.cot(18,23,1.8,1.8,'#e8e2d2',2.8,0,2);
  gia11.cot(18,22,1.8,1.8,'#c93a2a',2.8,4,-2);
  gia11.cot(18,22,1.8,1.8,'#f2b83a',2.8,8,2);
  gia11.cot(18,22,1.8,1.8,'#159a97',2.8,13,-2);
  {const m=gia11.ra({s:2});m.position.copy(nh([70,0,-6]).position);G.add(m);}
  const dh12=new K();
  dh12.cot(53,79,yy=>Math.sqrt(Math.max(1,169-(yy-66)*(yy-66))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh12.set(Math.round(Math.cos(a)*11),66+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh12.hop(0,0,66,74,3,3,'#26303c');
  dh12.hop(0,6,66,66,3,3,'#c93a2a');
  {const m=dh12.ra();m.position.copy(nh([34,0,-52]).position);G.add(m);}
  const tham13=new K();
  tham13.hop(-32,32,0,0,-13,13,(i,j,k)=>Math.abs(i)>29||Math.abs(k)>10?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#33404f':'#7fc4e8');
  {const m=tham13.ra();m.position.copy(nh([0,0,-4]).position);G.add(m);}
  return G;}};
