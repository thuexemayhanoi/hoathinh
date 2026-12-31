// tổng đài: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC074',ten:'tổng đài',
 cho:{thuHa:[-14,22],vaiPhu:[24,22]},
 may:[{ten:'toan canh',cam:[0,56,222],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-82,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[84,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-44,44,-1,-1,-28,24,(x,y,z)=>(x%6===0||z%6===0)?'#d4e2ec':'#b9c8d4');
  nen1.hop(-44,44,0,42,-29,-29,(x,y)=>y<13?'#2e6fb7':y===13?'#f4ead2':((x*5+y*3+90)%19===0?'#cfe4f2':'#e8f2f8'));
  nen1.hop(-45,-45,0,42,-29,4,(x,y)=>y<13?'#2e6fb7'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#cfe4f2':'#e8f2f8'));
  nen1.hop(45,45,0,42,-29,4,(x,y)=>y<13?'#2e6fb7'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#cfe4f2':'#e8f2f8'));
  nen1.hop(-45,45,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(21,39,19,36,-28,-28,'#f4ead2');
  cuaSo2.hop(22,38,20,35,-28,-28,(x,y)=>(x===30||y===27)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#bfe3f2'));
  cuaSo2.hop(20,40,17,18,-28,-27,'#f2b83a');
  G.add(cuaSo2.ra({s:2}));
  const bien3=new K();
  bien3.hop(-16,16,35,42,-28,-28,(x,y)=>y===35||y===42||Math.abs(x-(0))===16?'#ffffff':'#2e6fb7');
  for(let i=0;i<28;i++)if((i*6+288)%7<4)bien3.hop(-14+i,-14+i,37,40,-28+1,-28+1,'#ffffff');
  G.add(bien3.ra({s:2}));
  const ban4=new K();
  ban4.hop(-26,26,24,26,13,13,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban4.hop(-26,-26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban4.hop(26,26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban4.hop(-25,25,26,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban4.hop(-24,-23,0,23,-11,-10,'#7a5a38');
  ban4.hop(-24,-23,0,23,10,11,'#7a5a38');
  ban4.hop(23,24,0,23,-11,-10,'#7a5a38');
  ban4.hop(23,24,0,23,10,11,'#7a5a38');
  {const m=ban4.ra();m.position.copy(nh([-48,0,-36]).position);G.add(m);}
  const may5=new K();
  may5.hop(-16,2,30,46,-6,-6,'#26303c');
  may5.hop(-16,-16,30,46,-7,-7,'#26303c');
  may5.hop(2,2,30,46,-7,-7,'#26303c');
  may5.hop(-15,1,46,46,-7,-7,'#26303c');
  may5.hop(-15,1,31,45,-5,-5,(i,j)=>(j%5===0)?'#e8f2f8':(i+90)%11===0?'#7fc4e8':'#dff0fa');
  may5.hop(-9,-5,26,29,-7,-5,'#3a4654');
  may5.hop(-14,4,26,27,2,8,'#e8e2d2');
  may5.hop(-13,-12,28,28,3,7,'#9fb2c0');
  may5.hop(-10,-9,28,28,3,7,'#9fb2c0');
  may5.hop(-7,-6,28,28,3,7,'#9fb2c0');
  may5.hop(-4,-3,28,28,3,7,'#9fb2c0');
  may5.hop(-1,0,28,28,3,7,'#9fb2c0');
  may5.hop(2,3,28,28,3,7,'#9fb2c0');
  may5.cot(26,32,3,3,'#c93a2a',3,16,2);
  may5.hop(10,20,26,28,-6,4,'#f4ead2');
  may5.hop(11,19,29,29,-5,3,'#2e6fb7');
  {const m=may5.ra();m.position.copy(nh([-48,0,-36]).position);G.add(m);}
  const ban6=new K();
  ban6.hop(-26,26,24,26,13,13,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban6.hop(-26,-26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban6.hop(26,26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban6.hop(-25,25,26,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban6.hop(-24,-23,0,23,-11,-10,'#7a5a38');
  ban6.hop(-24,-23,0,23,10,11,'#7a5a38');
  ban6.hop(23,24,0,23,-11,-10,'#7a5a38');
  ban6.hop(23,24,0,23,10,11,'#7a5a38');
  {const m=ban6.ra();m.position.copy(nh([2,0,-40]).position);G.add(m);}
  const may7=new K();
  may7.hop(-16,2,30,46,-6,-6,'#26303c');
  may7.hop(-16,-16,30,46,-7,-7,'#26303c');
  may7.hop(2,2,30,46,-7,-7,'#26303c');
  may7.hop(-15,1,46,46,-7,-7,'#26303c');
  may7.hop(-15,1,31,45,-5,-5,(i,j)=>(j%5===0)?'#e8f2f8':(i+90)%11===0?'#7fc4e8':'#dff0fa');
  may7.hop(-9,-5,26,29,-7,-5,'#3a4654');
  may7.hop(-14,4,26,27,2,8,'#e8e2d2');
  may7.hop(-13,-12,28,28,3,7,'#9fb2c0');
  may7.hop(-10,-9,28,28,3,7,'#9fb2c0');
  may7.hop(-7,-6,28,28,3,7,'#9fb2c0');
  may7.hop(-4,-3,28,28,3,7,'#9fb2c0');
  may7.hop(-1,0,28,28,3,7,'#9fb2c0');
  may7.hop(2,3,28,28,3,7,'#9fb2c0');
  may7.cot(26,32,3,3,'#c93a2a',3,16,2);
  may7.hop(10,20,26,28,-6,4,'#f4ead2');
  may7.hop(11,19,29,29,-5,3,'#2e6fb7');
  {const m=may7.ra();m.position.copy(nh([2,0,-40]).position);G.add(m);}
  const ban8=new K();
  ban8.hop(-26,26,24,26,13,13,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban8.hop(-26,-26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban8.hop(26,26,24,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban8.hop(-25,25,26,26,-12,12,(i,j,k)=>(i+k+90)%7===0?'#7a5a38':'#c8a06a');
  ban8.hop(-24,-23,0,23,-11,-10,'#7a5a38');
  ban8.hop(-24,-23,0,23,10,11,'#7a5a38');
  ban8.hop(23,24,0,23,-11,-10,'#7a5a38');
  ban8.hop(23,24,0,23,10,11,'#7a5a38');
  {const m=ban8.ra();m.position.copy(nh([52,0,-36]).position);G.add(m);}
  const may9=new K();
  may9.hop(-16,2,30,46,-6,-6,'#26303c');
  may9.hop(-16,-16,30,46,-7,-7,'#26303c');
  may9.hop(2,2,30,46,-7,-7,'#26303c');
  may9.hop(-15,1,46,46,-7,-7,'#26303c');
  may9.hop(-15,1,31,45,-5,-5,(i,j)=>(j%5===0)?'#e8f2f8':(i+90)%11===0?'#7fc4e8':'#dff0fa');
  may9.hop(-9,-5,26,29,-7,-5,'#3a4654');
  may9.hop(-14,4,26,27,2,8,'#e8e2d2');
  may9.hop(-13,-12,28,28,3,7,'#9fb2c0');
  may9.hop(-10,-9,28,28,3,7,'#9fb2c0');
  may9.hop(-7,-6,28,28,3,7,'#9fb2c0');
  may9.hop(-4,-3,28,28,3,7,'#9fb2c0');
  may9.hop(-1,0,28,28,3,7,'#9fb2c0');
  may9.hop(2,3,28,28,3,7,'#9fb2c0');
  may9.cot(26,32,3,3,'#c93a2a',3,16,2);
  may9.hop(10,20,26,28,-6,4,'#f4ead2');
  may9.hop(11,19,29,29,-5,3,'#2e6fb7');
  {const m=may9.ra();m.position.copy(nh([52,0,-36]).position);G.add(m);}
  const ghe10=new K();
  ghe10.hop(-8,8,15,17,8,8,'#2e6fb7');
  ghe10.hop(-8,-8,15,17,-7,7,'#2e6fb7');
  ghe10.hop(8,8,15,17,-7,7,'#2e6fb7');
  ghe10.hop(-7,7,17,17,-7,7,'#2e6fb7');
  ghe10.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe10.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe10.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe10.hop(6,7,0,14,6,7,'#5a4632');
  ghe10.hop(-8,8,28,32,-9,-8,'#2e6fb7');
  ghe10.hop(-8,-7,18,27,-9,-8,'#2e6fb7');
  ghe10.hop(7,8,18,27,-9,-8,'#2e6fb7');
  ghe10.hop(-8,8,21,23,-9,-8,'#2e6fb7');
  {const m=ghe10.ra();m.position.copy(nh([-48,0,-14]).position);G.add(m);}
  const ghe11=new K();
  ghe11.hop(-8,8,15,17,8,8,'#f2b83a');
  ghe11.hop(-8,-8,15,17,-7,7,'#f2b83a');
  ghe11.hop(8,8,15,17,-7,7,'#f2b83a');
  ghe11.hop(-7,7,17,17,-7,7,'#f2b83a');
  ghe11.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe11.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe11.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe11.hop(6,7,0,14,6,7,'#5a4632');
  ghe11.hop(-8,8,28,32,-9,-8,'#f2b83a');
  ghe11.hop(-8,-7,18,27,-9,-8,'#f2b83a');
  ghe11.hop(7,8,18,27,-9,-8,'#f2b83a');
  ghe11.hop(-8,8,21,23,-9,-8,'#f2b83a');
  {const m=ghe11.ra();m.position.copy(nh([2,0,-18]).position);G.add(m);}
  const ghe12=new K();
  ghe12.hop(-8,8,15,17,8,8,'#2e6fb7');
  ghe12.hop(-8,-8,15,17,-7,7,'#2e6fb7');
  ghe12.hop(8,8,15,17,-7,7,'#2e6fb7');
  ghe12.hop(-7,7,17,17,-7,7,'#2e6fb7');
  ghe12.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe12.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe12.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe12.hop(6,7,0,14,6,7,'#5a4632');
  ghe12.hop(-8,8,28,32,-9,-8,'#2e6fb7');
  ghe12.hop(-8,-7,18,27,-9,-8,'#2e6fb7');
  ghe12.hop(7,8,18,27,-9,-8,'#2e6fb7');
  ghe12.hop(-8,8,21,23,-9,-8,'#2e6fb7');
  {const m=ghe12.ra();m.position.copy(nh([52,0,-14]).position);G.add(m);}
  const mh13=new K();
  mh13.hop(-26,26,44,74,0,0,'#26303c');
  mh13.hop(-26,-26,44,74,-1,-1,'#26303c');
  mh13.hop(26,26,44,74,-1,-1,'#26303c');
  mh13.hop(-25,25,74,74,-1,-1,'#26303c');
  mh13.hop(-24,24,46,72,1,1,(i,j)=>j>65?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#2e9fd8':'#bfe3f2');
  {const m=mh13.ra();m.position.copy(nh([-30,0,-54]).position);G.add(m);}
  const mh14=new K();
  mh14.hop(-26,26,44,74,0,0,'#26303c');
  mh14.hop(-26,-26,44,74,-1,-1,'#26303c');
  mh14.hop(26,26,44,74,-1,-1,'#26303c');
  mh14.hop(-25,25,74,74,-1,-1,'#26303c');
  mh14.hop(-24,24,46,72,1,1,(i,j)=>j>65?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#3f9e4d':'#bfe3f2');
  {const m=mh14.ra();m.position.copy(nh([34,0,-54]).position);G.add(m);}
  const dh15=new K();
  dh15.cot(67,93,yy=>Math.sqrt(Math.max(1,169-(yy-80)*(yy-80))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh15.set(Math.round(Math.cos(a)*11),80+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh15.hop(0,0,80,88,3,3,'#26303c');
  dh15.hop(0,6,80,80,3,3,'#c93a2a');
  {const m=dh15.ra();m.position.copy(nh([2,0,-54]).position);G.add(m);}
  const cay16=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2e6fb7';if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#2e6fb7',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay16.ra();m.position.copy(nh([80,0,8]).position);G.add(m);}
  const gia17=new K();
  gia17.hop(-8,-8,0,28,-4,4,'#6e7a86');
  gia17.hop(8,8,0,28,-4,4,'#6e7a86');
  gia17.hop(-8,8,2,2,-4,4,'#9fb2c0');
  gia17.cot(2,6,1.8,1.8,'#ffffff',2.8,-4,-2);
  gia17.cot(2,7,1.8,1.8,'#f2b83a',2.8,0,2);
  gia17.cot(2,8,1.8,1.8,'#7fc4e8',2.8,4,-2);
  gia17.cot(2,8,1.8,1.8,'#dfe5e8',2.8,9,2);
  gia17.cot(2,6,1.8,1.8,'#ffffff',2.8,14,-2);
  gia17.hop(-8,8,10,10,-4,4,'#9fb2c0');
  gia17.cot(10,14,1.8,1.8,'#f2b83a',2.8,-4,-2);
  gia17.cot(10,15,1.8,1.8,'#7fc4e8',2.8,0,2);
  gia17.cot(10,16,1.8,1.8,'#dfe5e8',2.8,4,-2);
  gia17.cot(10,14,1.8,1.8,'#ffffff',2.8,9,2);
  gia17.cot(10,14,1.8,1.8,'#f2b83a',2.8,14,-2);
  gia17.hop(-8,8,17,17,-4,4,'#9fb2c0');
  gia17.cot(18,22,1.8,1.8,'#7fc4e8',2.8,-4,-2);
  gia17.cot(18,23,1.8,1.8,'#dfe5e8',2.8,0,2);
  gia17.cot(18,22,1.8,1.8,'#ffffff',2.8,4,-2);
  gia17.cot(18,22,1.8,1.8,'#f2b83a',2.8,9,2);
  gia17.cot(18,22,1.8,1.8,'#7fc4e8',2.8,14,-2);
  {const m=gia17.ra({s:2});m.position.copy(nh([-80,0,-40]).position);G.add(m);}
  return G;}};
