// bếp nhà Thu Hà: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC014',ten:'bếp nhà Thu Hà',
 cho:{thuHa:[-14,20],vaiPhu:[22,22]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>(x%6===0||z%6===0)?'#f4ead2':'#e8dcc4');
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#159a97':y===13?'#f4ead2':((Math.floor((x+90)/4)+Math.floor(y/4))%2?'#f7ecd4':'#f0dcae'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#159a97'.trim():y===13?'#f4ead2'.trim():((Math.floor((x+90)/4)+Math.floor(y/4))%2?'#f7ecd4':'#f0dcae'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#159a97'.trim():y===13?'#f4ead2'.trim():((Math.floor((x+90)/4)+Math.floor(y/4))%2?'#f7ecd4':'#f0dcae'));
  nen1.hop(-43,43,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(19,37,19,36,-28,-28,'#f4ead2');
  cuaSo2.hop(20,36,20,35,-28,-28,(x,y)=>(x===28||y===27)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo2.hop(18,38,17,18,-28,-27,'#f2621b');
  G.add(cuaSo2.ra({s:2}));
  const cua3=new K();
  cua3.hop(-38,-26,0,39,-28,-28,'#f4ead2');
  cua3.hop(-37,-27,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(-32))<4?'#bfe3f2':(x%4===0?'#7a4a26':'#7a4a26'));
  cua3.cot(18,19,1.1,1.1,'#f2c67a',2.4,-29,-27);
  G.add(cua3.ra({s:2}));
  const bep4=new K();
  bep4.hop(-22,22,0,12,6,6,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep4.hop(-22,-22,0,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep4.hop(22,22,0,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep4.hop(-21,21,12,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep4.hop(-22,22,12,14,6,6,'#8d99a5');
  bep4.hop(-22,-22,12,14,-5,5,'#8d99a5');
  bep4.hop(22,22,12,14,-5,5,'#8d99a5');
  bep4.hop(-21,21,14,14,-5,5,'#8d99a5');
  bep4.cot(14,14,3.0,3.0,'#26303c',3,-15,0);
  bep4.cot(14,18,2.7,2.7,'#c8d0d4',3,-15,0);
  bep4.cot(18,19,2.9,2.9,'#9fb2c0',3,-15,0);
  bep4.cot(14,14,3.0,3.0,'#26303c',3,-7,0);
  bep4.cot(14,18,2.7,2.7,'#c8d0d4',3,-7,0);
  bep4.cot(18,19,2.9,2.9,'#9fb2c0',3,-7,0);
  bep4.hop(4,15,14,15,-4,4,'#5a6a76');
  bep4.cot(16,17,2.3,2.3,'#f2f2f2',3,7,0);
  bep4.cot(16,16,1.8,1.8,'#f2b83a',3,12,1);
  bep4.hop(-22,22,26,27,-6,-4,'#a56b3e');
  bep4.cot(28,31,1.3,1.3,'#c93a2a',3,-18,-5);
  bep4.cot(28,32,1.3,1.3,'#f2b83a',3,-12,-5);
  bep4.cot(28,33,1.3,1.3,'#3f9e4d',3,-7,-5);
  bep4.cot(28,31,1.3,1.3,'#e8e2d2',3,-2,-5);
  bep4.cot(28,32,1.3,1.3,'#c93a2a',3,4,-5);
  bep4.cot(28,33,1.3,1.3,'#f2b83a',3,10,-5);
  bep4.cot(28,31,1.3,1.3,'#3f9e4d',3,15,-5);
  {const m=bep4.ra({s:2});m.position.copy(nh([-6,0,-42]).position);G.add(m);}
  const tl5=new K();
  tl5.hop(-13,13,0,64,11,11,(i,j)=>j===44?'#159a97':(i+90)%13===0?'#c8d0d4':'#dfe5e8');
  tl5.hop(-13,-13,0,64,-10,10,(i,j)=>j===44?'#159a97':(i+90)%13===0?'#c8d0d4':'#dfe5e8');
  tl5.hop(13,13,0,64,-10,10,(i,j)=>j===44?'#159a97':(i+90)%13===0?'#c8d0d4':'#dfe5e8');
  tl5.hop(-12,12,64,64,-10,10,(i,j)=>j===44?'#159a97':(i+90)%13===0?'#c8d0d4':'#dfe5e8');
  tl5.hop(9,10,30,42,12,13,'#8d99a5');
  tl5.hop(9,10,48,58,12,13,'#8d99a5');
  tl5.hop(-7,-4,54,58,12,12,'#f2b83a');
  tl5.hop(-2,1,50,54,12,12,'#d94f7a');
  tl5.hop(3,6,56,60,12,12,'#7fc4e8');
  tl5.hop(-5,-2,36,40,12,12,'#a6efe4');
  tl5.hop(2,5,32,36,12,12,'#ffa02c');
  {const m=tl5.ra();m.position.copy(nh([66,0,-40]).position);G.add(m);}
  const ban6=new K();
  ban6.hop(-24,24,24,26,15,15,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#c8a06a');
  ban6.hop(-24,-24,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#c8a06a');
  ban6.hop(24,24,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#c8a06a');
  ban6.hop(-23,23,26,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#c8a06a');
  ban6.hop(-22,-21,0,23,-13,-12,'#6e4525');
  ban6.hop(-22,-21,0,23,12,13,'#6e4525');
  ban6.hop(21,22,0,23,-13,-12,'#6e4525');
  ban6.hop(21,22,0,23,12,13,'#6e4525');
  {const m=ban6.ra();m.position.copy(nh([-52,0,2]).position);G.add(m);}
  const ghe7=new K();
  ghe7.hop(-8,8,15,17,8,8,'#159a97');
  ghe7.hop(-8,-8,15,17,-7,7,'#159a97');
  ghe7.hop(8,8,15,17,-7,7,'#159a97');
  ghe7.hop(-7,7,17,17,-7,7,'#159a97');
  ghe7.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe7.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe7.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe7.hop(6,7,0,14,6,7,'#5a4632');
  ghe7.hop(-8,8,28,32,-9,-8,'#159a97');
  ghe7.hop(-8,-7,18,27,-9,-8,'#159a97');
  ghe7.hop(7,8,18,27,-9,-8,'#159a97');
  ghe7.hop(-8,8,21,23,-9,-8,'#159a97');
  {const m=ghe7.ra();m.position.copy(nh([-70,0,24]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#f2621b');
  ghe8.hop(-8,-8,15,17,-7,7,'#f2621b');
  ghe8.hop(8,8,15,17,-7,7,'#f2621b');
  ghe8.hop(-7,7,17,17,-7,7,'#f2621b');
  ghe8.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe8.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe8.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe8.hop(6,7,0,14,6,7,'#5a4632');
  ghe8.hop(-8,8,28,32,-9,-8,'#f2621b');
  ghe8.hop(-8,-7,18,27,-9,-8,'#f2621b');
  ghe8.hop(7,8,18,27,-9,-8,'#f2621b');
  ghe8.hop(-8,8,21,23,-9,-8,'#f2621b');
  {const m=ghe8.ra();m.position.copy(nh([-34,0,24]).position);G.add(m);}
  const gia9=new K();
  gia9.hop(-9,-8,0,30,-4,4,'#6e7a86');
  gia9.hop(8,8,0,30,-4,4,'#6e7a86');
  gia9.hop(-9,9,2,2,-4,4,'#9fb2c0');
  gia9.cot(2,6,1.8,1.8,'#e8e2d2',2.8,-5,-2);
  gia9.cot(2,7,1.8,1.8,'#f2b83a',2.8,0,2);
  gia9.cot(2,8,1.8,1.8,'#c93a2a',2.8,4,-2);
  gia9.cot(2,8,1.8,1.8,'#3f9e4d',2.8,8,2);
  gia9.cot(2,6,1.8,1.8,'#e8e2d2',2.8,13,-2);
  gia9.hop(-9,9,10,10,-4,4,'#9fb2c0');
  gia9.cot(10,14,1.8,1.8,'#f2b83a',2.8,-5,-2);
  gia9.cot(10,15,1.8,1.8,'#c93a2a',2.8,0,2);
  gia9.cot(10,16,1.8,1.8,'#3f9e4d',2.8,4,-2);
  gia9.cot(10,14,1.8,1.8,'#e8e2d2',2.8,8,2);
  gia9.cot(10,14,1.8,1.8,'#f2b83a',2.8,13,-2);
  gia9.hop(-9,9,17,17,-4,4,'#9fb2c0');
  gia9.cot(18,22,1.8,1.8,'#c93a2a',2.8,-5,-2);
  gia9.cot(18,23,1.8,1.8,'#3f9e4d',2.8,0,2);
  gia9.cot(18,22,1.8,1.8,'#e8e2d2',2.8,4,-2);
  gia9.cot(18,22,1.8,1.8,'#f2b83a',2.8,8,2);
  gia9.cot(18,22,1.8,1.8,'#c93a2a',2.8,13,-2);
  gia9.hop(-9,9,24,24,-4,4,'#9fb2c0');
  gia9.cot(25,30,1.8,1.8,'#3f9e4d',2.8,-5,-2);
  gia9.cot(25,29,1.8,1.8,'#e8e2d2',2.8,0,2);
  gia9.cot(25,30,1.8,1.8,'#f2b83a',2.8,4,-2);
  gia9.cot(25,30,1.8,1.8,'#c93a2a',2.8,8,2);
  gia9.cot(25,30,1.8,1.8,'#3f9e4d',2.8,13,-2);
  {const m=gia9.ra({s:2});m.position.copy(nh([-72,0,-42]).position);G.add(m);}
  const cay10=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f2621b';if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#f2621b',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay10.ra();m.position.copy(nh([80,0,8]).position);G.add(m);}
  const dh11=new K();
  dh11.cot(53,79,yy=>Math.sqrt(Math.max(1,169-(yy-66)*(yy-66))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh11.set(Math.round(Math.cos(a)*11),66+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh11.hop(0,0,66,74,3,3,'#26303c');
  dh11.hop(0,6,66,66,3,3,'#c93a2a');
  {const m=dh11.ra();m.position.copy(nh([-20,0,-52]).position);G.add(m);}
  const tham12=new K();
  tham12.hop(-29,29,0,0,-19,19,(i,j,k)=>Math.abs(i)>26||Math.abs(k)>16?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#159a97':'#f2d8a0');
  {const m=tham12.ra();m.position.copy(nh([-56,0,0]).position);G.add(m);}
  const quat13=new K();
  quat13.hop(0,0,87,100,0,0,'#5a4632');
  quat13.cot(84,87,5,5,'#33404f',3,0,0);
  quat13.hop(5,39,85,86,-4,4,'#c8a06a');
  quat13.hop(-39,-5,85,86,-4,4,'#c8a06a');
  quat13.hop(-4,4,85,86,5,39,'#c8a06a');
  quat13.hop(-4,4,85,86,-39,-5,'#c8a06a');
  {const m=quat13.ra();m.position.copy(nh([30,0,0]).position);G.add(m);}
  return G;}};
