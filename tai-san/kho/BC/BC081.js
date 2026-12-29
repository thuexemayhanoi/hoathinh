// phòng pha thuốc: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC081',ten:'phòng pha thuốc',
 cho:{thuHa:[-14,20],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>(x%6===0||z%6===0)?'#e4f0e8':'#cfe0d4');
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#2e7f5a':y===13?'#f4ead2':((x*3+y*5+90)%13===0?'#cfe8d8':'#e8f4ec'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#2e7f5a'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#cfe8d8':'#e8f4ec'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#2e7f5a'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#cfe8d8':'#e8f4ec'));
  nen1.hop(-43,43,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(20,36,19,36,-28,-28,'#f4ead2');
  cuaSo2.hop(21,35,20,35,-28,-28,(x,y)=>(x===28||y===27)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#c8f0d8'));
  cuaSo2.hop(19,37,17,18,-28,-27,'#7a4fa3');
  G.add(cuaSo2.ra({s:2}));
  const bien3=new K();
  bien3.hop(-30,-2,35,42,-28,-28,(x,y)=>y===35||y===42||Math.abs(x-(-16))===14?'#ffffff':'#2e7f5a');
  for(let i=0;i<24;i++)if((i*4+286)%7<4)bien3.hop(-28+i,-28+i,37,40,-28+1,-28+1,'#ffffff');
  G.add(bien3.ra({s:2}));
  const vac4=new K();
  {const rxF=10.450000000000001,rzF=10.450000000000001;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#5a4632';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  vac4.cot(5,5,10.450000000000001,10.450000000000001,'#5a4632',3.4,0,0);
  {const rxF=y=>13.68+(y-6)*.5,rzF=y=>13.68+(y-6)*.5;for(let y=6;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%6===0)?'#7fe8a8':'#33404f')(x,y,z);if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  {const rxF=19.38,rzF=19.38;for(let y=25;y<=27;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7fe8a8';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  {const rxF=15.200000000000001,rzF=15.200000000000001;for(let y=30;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7fe8a8';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  vac4.cot(32,34,2.2,2.2,'#a6efe4',2.4,-8,-5);
  vac4.cot(35,37,1.9000000000000001,1.9000000000000001,'#a6efe4',2.4,-4,0);
  vac4.cot(38,40,1.6,1.6,'#a6efe4',2.4,0,5);
  vac4.cot(41,43,1.3000000000000003,1.3000000000000003,'#a6efe4',2.4,4,-5);
  vac4.cot(44,46,1.0000000000000002,1.0000000000000002,'#a6efe4',2.4,8,0);
  {const m=vac4.ra();m.position.copy(nh([-48,0,-32]).position);G.add(m);}
  const gia5=new K();
  gia5.hop(-13,-12,0,33,-4,4,'#6e7a86');
  gia5.hop(12,12,0,33,-4,4,'#6e7a86');
  gia5.hop(-13,13,2,2,-4,4,'#9fb2c0');
  gia5.cot(2,6,1.8,1.8,'#7fe8a8',2.8,-9,-2);
  gia5.cot(2,7,1.8,1.8,'#d94f7a',2.8,-4,2);
  gia5.cot(2,8,1.8,1.8,'#7fc4e8',2.8,0,-2);
  gia5.cot(2,8,1.8,1.8,'#f2b83a',2.8,4,2);
  gia5.cot(2,6,1.8,1.8,'#7fe8a8',2.8,9,-2);
  gia5.hop(-13,13,10,10,-4,4,'#9fb2c0');
  gia5.cot(10,14,1.8,1.8,'#d94f7a',2.8,-9,-2);
  gia5.cot(10,15,1.8,1.8,'#7fc4e8',2.8,-4,2);
  gia5.cot(10,16,1.8,1.8,'#f2b83a',2.8,0,-2);
  gia5.cot(10,14,1.8,1.8,'#7fe8a8',2.8,4,2);
  gia5.cot(10,14,1.8,1.8,'#d94f7a',2.8,9,-2);
  gia5.hop(-13,13,17,17,-4,4,'#9fb2c0');
  gia5.cot(18,22,1.8,1.8,'#7fc4e8',2.8,-9,-2);
  gia5.cot(18,23,1.8,1.8,'#f2b83a',2.8,-4,2);
  gia5.cot(18,22,1.8,1.8,'#7fe8a8',2.8,0,-2);
  gia5.cot(18,22,1.8,1.8,'#d94f7a',2.8,4,2);
  gia5.cot(18,22,1.8,1.8,'#7fc4e8',2.8,9,-2);
  gia5.hop(-13,13,24,24,-4,4,'#9fb2c0');
  gia5.cot(25,30,1.8,1.8,'#f2b83a',2.8,-9,-2);
  gia5.cot(25,29,1.8,1.8,'#7fe8a8',2.8,-4,2);
  gia5.cot(25,30,1.8,1.8,'#d94f7a',2.8,0,-2);
  gia5.cot(25,30,1.8,1.8,'#7fc4e8',2.8,4,2);
  gia5.cot(25,30,1.8,1.8,'#f2b83a',2.8,9,-2);
  {const m=gia5.ra({s:2});m.position.copy(nh([8,0,-46]).position);G.add(m);}
  const gia6=new K();
  gia6.hop(-10,-10,0,30,-4,4,'#6e7a86');
  gia6.hop(9,10,0,30,-4,4,'#6e7a86');
  gia6.hop(-10,10,2,2,-4,4,'#9fb2c0');
  gia6.cot(2,6,1.8,1.8,'#b49ae8',2.8,-6,-2);
  gia6.cot(2,7,1.8,1.8,'#ffa02c',2.8,-2,2);
  gia6.cot(2,8,1.8,1.8,'#a6efe4',2.8,3,-2);
  gia6.cot(2,8,1.8,1.8,'#ffffff',2.8,8,2);
  gia6.cot(2,6,1.8,1.8,'#b49ae8',2.8,12,-2);
  gia6.hop(-10,10,10,10,-4,4,'#9fb2c0');
  gia6.cot(10,14,1.8,1.8,'#ffa02c',2.8,-6,-2);
  gia6.cot(10,15,1.8,1.8,'#a6efe4',2.8,-2,2);
  gia6.cot(10,16,1.8,1.8,'#ffffff',2.8,3,-2);
  gia6.cot(10,14,1.8,1.8,'#b49ae8',2.8,8,2);
  gia6.cot(10,14,1.8,1.8,'#ffa02c',2.8,12,-2);
  gia6.hop(-10,10,17,17,-4,4,'#9fb2c0');
  gia6.cot(18,22,1.8,1.8,'#a6efe4',2.8,-6,-2);
  gia6.cot(18,23,1.8,1.8,'#ffffff',2.8,-2,2);
  gia6.cot(18,22,1.8,1.8,'#b49ae8',2.8,3,-2);
  gia6.cot(18,22,1.8,1.8,'#ffa02c',2.8,8,2);
  gia6.cot(18,22,1.8,1.8,'#a6efe4',2.8,12,-2);
  gia6.hop(-10,10,24,24,-4,4,'#9fb2c0');
  gia6.cot(25,30,1.8,1.8,'#ffffff',2.8,-6,-2);
  gia6.cot(25,29,1.8,1.8,'#b49ae8',2.8,-2,2);
  gia6.cot(25,30,1.8,1.8,'#ffa02c',2.8,3,-2);
  gia6.cot(25,30,1.8,1.8,'#a6efe4',2.8,8,2);
  gia6.cot(25,30,1.8,1.8,'#ffffff',2.8,12,-2);
  {const m=gia6.ra({s:2});m.position.copy(nh([62,0,-44]).position);G.add(m);}
  const ban7=new K();
  ban7.hop(-27,27,24,26,14,14,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#e8f4ec');
  ban7.hop(-27,-27,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#e8f4ec');
  ban7.hop(27,27,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#e8f4ec');
  ban7.hop(-26,26,26,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#e8f4ec');
  ban7.hop(-25,-24,0,23,-12,-11,'#2e7f5a');
  ban7.hop(-25,-24,0,23,11,12,'#2e7f5a');
  ban7.hop(24,25,0,23,-12,-11,'#2e7f5a');
  ban7.hop(24,25,0,23,11,12,'#2e7f5a');
  {const m=ban7.ra();m.position.copy(nh([36,0,-8]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#2e7f5a');
  ghe8.hop(-8,-8,15,17,-7,7,'#2e7f5a');
  ghe8.hop(8,8,15,17,-7,7,'#2e7f5a');
  ghe8.hop(-7,7,17,17,-7,7,'#2e7f5a');
  ghe8.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe8.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe8.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe8.hop(6,7,0,14,6,7,'#5a4632');
  ghe8.hop(-8,8,28,32,-9,-8,'#2e7f5a');
  ghe8.hop(-8,-7,18,27,-9,-8,'#2e7f5a');
  ghe8.hop(7,8,18,27,-9,-8,'#2e7f5a');
  ghe8.hop(-8,8,21,23,-9,-8,'#2e7f5a');
  {const m=ghe8.ra();m.position.copy(nh([44,0,14]).position);G.add(m);}
  const cay9=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2e7f5a';if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#2e7f5a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay9.ra();m.position.copy(nh([-76,0,12]).position);G.add(m);}
  const bang10=new K();
  bang10.hop(-22,22,38,72,0,0,'#7a5a38');
  bang10.hop(-22,-22,38,72,-1,-1,'#7a5a38');
  bang10.hop(22,22,38,72,-1,-1,'#7a5a38');
  bang10.hop(-21,21,72,72,-1,-1,'#7a5a38');
  bang10.hop(-20,20,40,70,1,1,(i,j)=>j>63?'#f2b83a':(j%7===0&&i>-14&&i<10&&((i*3+j+90)%13<8))?'#2e7f5a':'#f7f9f7');
  bang10.hop(-20,20,35,37,0,4,'#7a5a38');
  {const m=bang10.ra();m.position.copy(nh([-52,0,-54]).position);G.add(m);}
  const tham11=new K();
  tham11.hop(-26,26,0,0,-14,14,(i,j,k)=>Math.abs(i)>23||Math.abs(k)>11?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#2e7f5a':'#cfe8d8');
  {const m=tham11.ra();m.position.copy(nh([-6,0,-2]).position);G.add(m);}
  return G;}};
