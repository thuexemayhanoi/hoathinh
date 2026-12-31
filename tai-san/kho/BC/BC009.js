// phòng khách nhà Thu Hà: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC009',ten:'phòng khách nhà Thu Hà',
 cho:{thuHa:[-14,20],vaiPhu:[20,22]},
 may:[{ten:'toan canh',cam:[0,56,222],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-82,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[84,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-44,44,-1,-1,-28,24,(x,y,z)=>Math.floor((z+90)/3)%2?'#c98f63':((x+90)%11===0?'#e3b98c':'#c98f63'));
  nen1.hop(-44,44,0,42,-29,-29,(x,y)=>y<13?'#4f8f7a':y===13?'#f4ead2':((x+y*2+90)%11===0||(x-y+90)%17===0?'#f0d9a8':'#f7e8c6'));
  nen1.hop(-45,-45,0,42,-29,4,(x,y)=>y<13?'#4f8f7a'.trim():y===13?'#f4ead2'.trim():((x+y*2+90)%11===0||(x-y+90)%17===0?'#f0d9a8':'#f7e8c6'));
  nen1.hop(45,45,0,42,-29,4,(x,y)=>y<13?'#4f8f7a'.trim():y===13?'#f4ead2'.trim():((x+y*2+90)%11===0||(x-y+90)%17===0?'#f0d9a8':'#f7e8c6'));
  nen1.hop(-45,45,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-37,-19,17,35,-28,-28,'#f4ead2');
  cuaSo2.hop(-36,-20,18,34,-28,-28,(x,y)=>(x===-28||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#bfe3f2'));
  cuaSo2.hop(-38,-18,15,16,-28,-27,'#c93a2a');
  G.add(cuaSo2.ra({s:2}));
  const cuaSo3=new K();
  cuaSo3.hop(22,38,17,35,-28,-28,'#f4ead2');
  cuaSo3.hop(23,37,18,34,-28,-28,(x,y)=>(x===30||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo3.hop(21,39,15,16,-28,-27,'#c93a2a');
  G.add(cuaSo3.ra({s:2}));
  const cua4=new K();
  cua4.hop(8,20,0,39,-28,-28,'#f4ead2');
  cua4.hop(9,19,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(14))<4?'#bfe3f2':(x%4===0?'#7a4a26':'#7a4a26'));
  cua4.cot(18,19,1.1,1.1,'#f2c67a',2.4,17,-27);
  G.add(cua4.ra({s:2}));
  const sofa5=new K();
  sofa5.hop(-29,-28,0,5,-8,-7,'#5a3a26');
  sofa5.hop(-29,-28,0,5,8,9,'#5a3a26');
  sofa5.hop(29,30,0,5,-8,-7,'#5a3a26');
  sofa5.hop(29,30,0,5,8,9,'#5a3a26');
  sofa5.hop(-32,32,6,15,10,10,'#2e7f86');
  sofa5.hop(-32,-32,6,15,-9,9,'#2e7f86');
  sofa5.hop(32,32,6,15,-9,9,'#2e7f86');
  sofa5.hop(-31,31,15,15,-9,9,'#2e7f86');
  sofa5.hop(-32,32,16,34,-7,-7,'#2e7f86');
  sofa5.hop(-32,-32,16,34,-10,-8,'#2e7f86');
  sofa5.hop(32,32,16,34,-10,-8,'#2e7f86');
  sofa5.hop(-31,31,34,34,-10,-8,'#2e7f86');
  sofa5.hop(-32,-26,16,26,10,10,'#2e7f86');
  sofa5.hop(-32,-32,16,26,-9,9,'#2e7f86');
  sofa5.hop(-26,-26,16,26,-9,9,'#2e7f86');
  sofa5.hop(-31,-27,26,26,-9,9,'#2e7f86');
  sofa5.hop(26,32,16,26,10,10,'#2e7f86');
  sofa5.hop(26,26,16,26,-9,9,'#2e7f86');
  sofa5.hop(32,32,16,26,-9,9,'#2e7f86');
  sofa5.hop(27,31,26,26,-9,9,'#2e7f86');
  sofa5.hop(-24,-8,16,19,9,9,'#f2c67a');
  sofa5.hop(-24,-24,16,19,-5,8,'#f2c67a');
  sofa5.hop(-8,-8,16,19,-5,8,'#f2c67a');
  sofa5.hop(-23,-9,19,19,-5,8,'#f2c67a');
  sofa5.hop(-24,-8,20,31,-6,-4,'#c93a2a');
  sofa5.hop(-8,8,16,19,9,9,'#c93a2a');
  sofa5.hop(-8,-8,16,19,-5,8,'#c93a2a');
  sofa5.hop(8,8,16,19,-5,8,'#c93a2a');
  sofa5.hop(-7,7,19,19,-5,8,'#c93a2a');
  sofa5.hop(-8,8,20,31,-6,-4,'#f2c67a');
  sofa5.hop(8,24,16,19,9,9,'#f2c67a');
  sofa5.hop(8,8,16,19,-5,8,'#f2c67a');
  sofa5.hop(24,24,16,19,-5,8,'#f2c67a');
  sofa5.hop(9,23,19,19,-5,8,'#f2c67a');
  sofa5.hop(8,24,20,31,-6,-4,'#c93a2a');
  {const m=sofa5.ra();m.position.copy(nh([-46,0,-34]).position);G.add(m);}
  const tham6=new K();
  tham6.hop(-30,30,0,0,-17,17,(i,j,k)=>Math.abs(i)>27||Math.abs(k)>14?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#b03a4a':'#2e6fb7');
  {const m=tham6.ra();m.position.copy(nh([-46,0,-8]).position);G.add(m);}
  const ban7=new K();
  ban7.hop(-20,20,14,16,11,11,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-20,-20,14,16,-10,10,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(20,20,14,16,-10,10,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-19,19,16,16,-10,10,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-18,-17,0,13,-9,-8,'#6e4525');
  ban7.hop(-18,-17,0,13,8,9,'#6e4525');
  ban7.hop(17,18,0,13,-9,-8,'#6e4525');
  ban7.hop(17,18,0,13,8,9,'#6e4525');
  {const m=ban7.ra();m.position.copy(nh([-46,0,2]).position);G.add(m);}
  const ke8=new K();
  ke8.hop(-12,-11,0,35,-3,3,'#7a4a26');
  ke8.hop(11,12,0,35,-3,3,'#7a4a26');
  ke8.hop(-12,12,34,35,-3,3,'#7a4a26');
  ke8.hop(-12,12,0,35,-4,-3,'#5f3a1e');
  ke8.hop(-10,10,2,2,-2,2,'#7a4a26');
  ke8.hop(-10,-10,2,7,0,2,'#3f9e4d');
  ke8.hop(-8,-8,2,7,0,2,'#7a4fa3');
  ke8.hop(-6,-6,2,7,0,2,'#c93a2a');
  ke8.hop(-4,-4,2,7,0,2,'#3f9e4d');
  ke8.hop(-2,-2,2,7,0,2,'#7a4fa3');
  ke8.hop(0,0,2,7,0,2,'#c93a2a');
  ke8.hop(2,2,2,7,0,2,'#7a4fa3');
  ke8.hop(4,4,2,7,0,2,'#3f9e4d');
  ke8.hop(6,6,2,7,0,2,'#c93a2a');
  ke8.hop(8,8,2,7,0,2,'#7a4fa3');
  ke8.hop(-10,10,10,10,-2,2,'#7a4a26');
  ke8.hop(-8,-8,10,16,0,2,'#2e6fb7');
  ke8.hop(-6,-6,10,16,0,2,'#f2b83a');
  ke8.hop(-4,-4,10,16,0,2,'#159a97');
  ke8.hop(-2,-2,10,16,0,2,'#2e6fb7');
  ke8.hop(0,0,10,16,0,2,'#f2b83a');
  ke8.hop(2,2,10,16,0,2,'#2e6fb7');
  ke8.hop(4,4,10,16,0,2,'#159a97');
  ke8.hop(6,6,10,16,0,2,'#f2b83a');
  ke8.hop(8,8,10,16,0,2,'#2e6fb7');
  ke8.hop(-10,10,18,18,-2,2,'#7a4a26');
  ke8.hop(-10,-10,18,22,0,2,'#3f9e4d');
  ke8.hop(-6,-6,18,22,0,2,'#c93a2a');
  ke8.hop(-4,-4,18,22,0,2,'#3f9e4d');
  ke8.hop(-2,-2,18,22,0,2,'#3f9e4d');
  ke8.hop(0,0,18,22,0,2,'#c93a2a');
  ke8.hop(2,2,18,22,0,2,'#7a4fa3');
  ke8.hop(4,4,18,22,0,2,'#3f9e4d');
  ke8.hop(6,6,18,22,0,2,'#c93a2a');
  ke8.hop(8,8,18,22,0,2,'#7a4fa3');
  ke8.hop(-10,10,26,26,-2,2,'#7a4a26');
  ke8.hop(-10,-10,26,30,0,2,'#159a97');
  ke8.hop(-8,-8,26,30,0,2,'#2e6fb7');
  ke8.hop(-4,-4,26,30,0,2,'#2e6fb7');
  ke8.hop(-2,-2,26,30,0,2,'#159a97');
  ke8.hop(0,0,26,30,0,2,'#f2b83a');
  ke8.hop(2,2,26,30,0,2,'#2e6fb7');
  ke8.hop(4,4,26,30,0,2,'#159a97');
  ke8.hop(6,6,26,30,0,2,'#f2b83a');
  ke8.hop(8,8,26,30,0,2,'#2e6fb7');
  {const m=ke8.ra({s:2});m.position.copy(nh([34,0,-44]).position);G.add(m);}
  const tu9=new K();
  tu9.hop(-9,9,0,33,4,4,(i,j)=>(i+90)%9===0?'#7a4a26':'#a56b3e');
  tu9.hop(-9,-9,0,33,-3,3,(i,j)=>(i+90)%9===0?'#7a4a26':'#a56b3e');
  tu9.hop(9,9,0,33,-3,3,(i,j)=>(i+90)%9===0?'#7a4a26':'#a56b3e');
  tu9.hop(-8,8,33,33,-3,3,(i,j)=>(i+90)%9===0?'#7a4a26':'#a56b3e');
  tu9.hop(0,0,2,30,4,4,'#7a4a26');
  tu9.cot(16,18,0.6,0.6,'#f2c67a',2.4,-2,5);
  tu9.hop(8,9,2,30,4,4,'#7a4a26');
  tu9.cot(16,18,0.6,0.6,'#f2c67a',2.4,10,5);
  tu9.hop(-10,10,34,34,-4,4,'#7a4a26');
  {const m=tu9.ra({s:2});m.position.copy(nh([68,0,-40]).position);G.add(m);}
  const cay10=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c93a2a';if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#c93a2a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay10.ra();m.position.copy(nh([-78,0,-38]).position);G.add(m);}
  const den11=new K();
  den11.cot(0,4,5,5,'#33404f',3.4,0,0);
  den11.cot(5,52,1.7,1.7,'#33404f',3,0,0);
  den11.cot(53,60,y=>5.2-(y-53)*.34,y=>5.2-(y-53)*.34,'#ffe6a3',3,0,0);
  den11.cot(61,63,3.4,3.4,'#33404f',3,0,0);
  {const m=den11.ra();m.position.copy(nh([78,0,6]).position);G.add(m);}
  const tranh12=new K();
  tranh12.hop(-21,21,38,70,0,0,'#8a5a34');
  tranh12.hop(-21,-21,38,70,-1,-1,'#8a5a34');
  tranh12.hop(21,21,38,70,-1,-1,'#8a5a34');
  tranh12.hop(-20,20,70,70,-1,-1,'#8a5a34');
  tranh12.hop(-19,19,40,68,1,1,(i,j)=>j>59?(Math.abs(i-8)<5&&j>61?'#ffd23a':'#7fc4e8'):j<47?'#3f9e4d':(Math.abs(i)+j)%13===0?'#f2621b':'#a8d8a0');
  {const m=tranh12.ra();m.position.copy(nh([8,0,-52]).position);G.add(m);}
  const dh13=new K();
  dh13.cot(51,77,yy=>Math.sqrt(Math.max(1,169-(yy-64)*(yy-64))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh13.set(Math.round(Math.cos(a)*11),64+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh13.hop(0,0,64,72,3,3,'#26303c');
  dh13.hop(0,6,64,64,3,3,'#c93a2a');
  {const m=dh13.ra();m.position.copy(nh([-8,0,-52]).position);G.add(m);}
  const ban14=new K();
  ban14.hop(-28,28,28,30,12,12,(i,j,k)=>(i+k+90)%7===0?'#5a1e16':'#7a2a20');
  ban14.hop(-28,-28,28,30,-11,11,(i,j,k)=>(i+k+90)%7===0?'#5a1e16':'#7a2a20');
  ban14.hop(28,28,28,30,-11,11,(i,j,k)=>(i+k+90)%7===0?'#5a1e16':'#7a2a20');
  ban14.hop(-27,27,30,30,-11,11,(i,j,k)=>(i+k+90)%7===0?'#5a1e16':'#7a2a20');
  ban14.hop(-26,-25,0,27,-10,-9,'#5a1e16');
  ban14.hop(-26,-25,0,27,9,10,'#5a1e16');
  ban14.hop(25,26,0,27,-10,-9,'#5a1e16');
  ban14.hop(25,26,0,27,9,10,'#5a1e16');
  ban14.hop(-25,25,6,7,-9,9,'#5a1e16');
  {const m=ban14.ra();m.position.copy(nh([52,0,-46]).position);G.add(m);}
  const tho15=new K();
  {const rxF=6,rzF=6;for(let y=30;y<=38;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-4+Math.round(Math.sin(a)*Rz);const cc='#c9a24a';if(cc!==undefined&&cc!==null)tho15.set(x,y,z,cc);}}}
  tho15.cot(38,38,6,6,'#c9a24a',3,0,-4);
  tho15.cot(30,34,3.4,3.4,'#b03a4a',3,-18,2);
  tho15.cot(35,42,1.4,1.4,'#f2b83a',2.6,-18,2);
  tho15.cot(30,34,3.4,3.4,'#b03a4a',3,18,2);
  tho15.cot(35,42,1.4,1.4,'#f2b83a',2.6,18,2);
  tho15.hop(-10,10,30,44,-8,-8,'#8e2434');
  tho15.hop(-10,-10,30,44,-9,-9,'#8e2434');
  tho15.hop(10,10,30,44,-9,-9,'#8e2434');
  tho15.hop(-9,9,44,44,-9,-9,'#8e2434');
  tho15.hop(-7,7,34,41,-7,-7,'#f2c67a');
  {const m=tho15.ra();m.position.copy(nh([52,0,-46]).position);G.add(m);}
  const quat16=new K();
  quat16.hop(0,0,87,100,0,0,'#5a4632');
  quat16.cot(84,87,5,5,'#33404f',3,0,0);
  quat16.hop(5,39,85,86,-4,4,'#c8a06a');
  quat16.hop(-39,-5,85,86,-4,4,'#c8a06a');
  quat16.hop(-4,4,85,86,5,39,'#c8a06a');
  quat16.hop(-4,4,85,86,-39,-5,'#c8a06a');
  {const m=quat16.ra();m.position.copy(nh([-30,0,0]).position);G.add(m);}
  const ghe17=new K();
  ghe17.hop(-8,8,15,17,8,8,'#d94f7a');
  ghe17.hop(-8,-8,15,17,-7,7,'#d94f7a');
  ghe17.hop(8,8,15,17,-7,7,'#d94f7a');
  ghe17.hop(-7,7,17,17,-7,7,'#d94f7a');
  ghe17.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe17.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe17.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe17.hop(6,7,0,14,6,7,'#5a4632');
  ghe17.hop(-8,8,28,32,-9,-8,'#d94f7a');
  ghe17.hop(-8,-7,18,27,-9,-8,'#d94f7a');
  ghe17.hop(7,8,18,27,-9,-8,'#d94f7a');
  ghe17.hop(-8,8,21,23,-9,-8,'#d94f7a');
  {const m=ghe17.ra();m.position.copy(nh([-16,0,-14]).position);G.add(m);}
  const ghe18=new K();
  ghe18.hop(-8,8,15,17,8,8,'#f2b83a');
  ghe18.hop(-8,-8,15,17,-7,7,'#f2b83a');
  ghe18.hop(8,8,15,17,-7,7,'#f2b83a');
  ghe18.hop(-7,7,17,17,-7,7,'#f2b83a');
  ghe18.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe18.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe18.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe18.hop(6,7,0,14,6,7,'#5a4632');
  ghe18.hop(-8,8,28,32,-9,-8,'#f2b83a');
  ghe18.hop(-8,-7,18,27,-9,-8,'#f2b83a');
  ghe18.hop(7,8,18,27,-9,-8,'#f2b83a');
  ghe18.hop(-8,8,21,23,-9,-8,'#f2b83a');
  {const m=ghe18.ra();m.position.copy(nh([-76,0,-12]).position);G.add(m);}
  return G;}};
