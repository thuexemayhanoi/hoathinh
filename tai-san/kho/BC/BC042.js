// trạm xe buýt: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC042',ten:'trạm xe buýt',
 cho:{thuHa:[-16,8],vaiPhu:[24,10]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-32,30,(x,y,z)=>(x%6===0||z%6===0)?'#d4dce2':'#b9c2c8');
  nen1.hop(-54,54,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#4a5866':((x+z+90)%13===0?'#f4ead2':'#4a5866'));
  nen1.hop(-54,54,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nha2=new K();
  nha2.hop(-14,14,0,44,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-14,-14,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(14,14,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-13,13,44,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-16,16,44,44,-8,8,'#b03a4a');
  nha2.hop(-14,14,46,46,-6,6,'#b03a4a');
  nha2.hop(-13,13,47,48,-4,4,'#b03a4a');
  nha2.hop(-12,12,48,49,-3,3,'#b03a4a');
  nha2.hop(-12,-6,8,14,6,6,'#f4ead2');
  nha2.hop(-11,-7,8,14,7,7,'#7fc4e8');
  nha2.hop(-9,-9,8,14,8,8,'#f4ead2');
  nha2.hop(0,4,8,14,6,6,'#f4ead2');
  nha2.hop(0,4,8,14,7,7,'#7fc4e8');
  nha2.hop(2,2,8,14,8,8,'#f4ead2');
  nha2.hop(-12,-6,23,30,6,6,'#f4ead2');
  nha2.hop(-11,-7,24,29,7,7,'#7fc4e8');
  nha2.hop(-9,-9,24,29,8,8,'#f4ead2');
  nha2.hop(0,4,23,30,6,6,'#f4ead2');
  nha2.hop(0,4,24,29,7,7,'#7fc4e8');
  nha2.hop(2,2,24,29,8,8,'#f4ead2');
  nha2.hop(-4,4,0,13,6,7,'#6e4525');
  nha2.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha2.ra({s:2});m.position.copy(nh([-70,0,-50]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-15,15,0,50,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-15,-15,0,50,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(15,15,0,50,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-14,14,50,50,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-17,17,50,50,-8,8,'#33404f');
  nha3.hop(-16,16,52,52,-6,6,'#33404f');
  nha3.hop(-14,14,53,54,-4,4,'#33404f');
  nha3.hop(-12,12,54,55,-3,3,'#33404f');
  nha3.hop(-12,-8,8,14,6,6,'#f4ead2');
  nha3.hop(-12,-8,8,14,7,7,'#7fc4e8');
  nha3.hop(-10,-10,8,14,8,8,'#f4ead2');
  nha3.hop(-2,4,8,14,6,6,'#f4ead2');
  nha3.hop(-1,3,8,14,7,7,'#7fc4e8');
  nha3.hop(1,1,8,14,8,8,'#f4ead2');
  nha3.hop(-12,-8,23,30,6,6,'#f4ead2');
  nha3.hop(-12,-8,24,29,7,7,'#7fc4e8');
  nha3.hop(-10,-10,24,29,8,8,'#f4ead2');
  nha3.hop(-2,4,23,30,6,6,'#f4ead2');
  nha3.hop(-1,3,24,29,7,7,'#7fc4e8');
  nha3.hop(1,1,24,29,8,8,'#f4ead2');
  nha3.hop(-12,-8,38,44,6,6,'#f4ead2');
  nha3.hop(-12,-8,38,44,7,7,'#7fc4e8');
  nha3.hop(-10,-10,38,44,8,8,'#f4ead2');
  nha3.hop(-2,4,38,44,6,6,'#f4ead2');
  nha3.hop(-1,3,38,44,7,7,'#7fc4e8');
  nha3.hop(1,1,38,44,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([8,0,-56]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-12,12,0,40,6,6,(i,j)=>(j%14===0)?'#e3c184':'#e8f0f4');
  nha4.hop(-12,-12,0,40,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8f0f4');
  nha4.hop(12,12,0,40,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8f0f4');
  nha4.hop(-11,11,40,40,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8f0f4');
  nha4.hop(-14,14,40,40,-8,8,'#7a4a26');
  nha4.hop(-13,13,42,42,-6,6,'#7a4a26');
  nha4.hop(-12,12,43,44,-4,4,'#7a4a26');
  nha4.hop(-10,10,44,45,-3,3,'#7a4a26');
  nha4.hop(-10,-5,8,14,6,6,'#f4ead2');
  nha4.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha4.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha4.hop(1,6,8,14,6,6,'#f4ead2');
  nha4.hop(2,6,8,14,7,7,'#7fc4e8');
  nha4.hop(4,4,8,14,8,8,'#f4ead2');
  nha4.hop(-10,-5,23,30,6,6,'#f4ead2');
  nha4.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha4.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha4.hop(1,6,23,30,6,6,'#f4ead2');
  nha4.hop(2,6,24,29,7,7,'#7fc4e8');
  nha4.hop(4,4,24,29,8,8,'#f4ead2');
  nha4.hop(-4,4,0,13,6,7,'#6e4525');
  nha4.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha4.ra({s:2});m.position.copy(nh([78,0,-48]).position);G.add(m);}
  const gheda5=new K();
  gheda5.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda5.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda5.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda5.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda5.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda5.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda5.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda5.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda5.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda5.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda5.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda5.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda5.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda5.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda5.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda5.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda5.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda5.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda5.ra();m.position.copy(nh([-44,0,-14]).position);G.add(m);}
  const gheda6=new K();
  gheda6.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda6.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda6.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda6.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda6.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda6.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda6.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda6.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda6.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda6.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda6.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda6.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda6.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda6.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda6.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda6.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda6.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda6.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda6.ra();m.position.copy(nh([46,0,-14]).position);G.add(m);}
  const den7=new K();
  den7.cot(0,4,5,5,'#33404f',3.4,0,0);
  den7.cot(5,56,1.7,1.7,'#33404f',3,0,0);
  den7.cot(57,64,y=>5.2-(y-57)*.34,y=>5.2-(y-57)*.34,'#ffe6a3',3,0,0);
  den7.cot(65,67,3.4,3.4,'#33404f',3,0,0);
  {const m=den7.ra();m.position.copy(nh([-84,0,18]).position);G.add(m);}
  const den8=new K();
  den8.cot(0,4,5,5,'#33404f',3.4,0,0);
  den8.cot(5,56,1.7,1.7,'#33404f',3,0,0);
  den8.cot(57,64,y=>5.2-(y-57)*.34,y=>5.2-(y-57)*.34,'#ffe6a3',3,0,0);
  den8.cot(65,67,3.4,3.4,'#33404f',3,0,0);
  {const m=den8.ra();m.position.copy(nh([88,0,18]).position);G.add(m);}
  const cay9=new K();
  cay9.cot(0,29,2.7,2.7,'#6e4525',3.4,0,0);
  cay9.cot(19,35,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-43)*.62,rzF=y=>11-Math.abs(y-43)*.62;for(let y=38;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(48,48,y=>11-Math.abs(y-43)*.62,y=>11-Math.abs(y-43)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-50)*.62,rzF=y=>7.5-Math.abs(y-50)*.62;for(let y=47.0;y<=53.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(53.0,53.0,y=>7.5-Math.abs(y-50)*.62,y=>7.5-Math.abs(y-50)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay9.ra();m.position.copy(nh([-96,0,-8]).position);G.add(m);}
  const cay10=new K();
  cay10.cot(0,27,2.7,2.7,'#6e4525',3.4,0,0);
  cay10.cot(18,33,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-41)*.62,rzF=y=>11-Math.abs(y-41)*.62;for(let y=36;y<=46;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(46,46,y=>11-Math.abs(y-41)*.62,y=>11-Math.abs(y-41)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-34)*.62,rzF=y=>7.5-Math.abs(y-34)*.62;for(let y=31.0;y<=37.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(37.0,37.0,y=>7.5-Math.abs(y-34)*.62,y=>7.5-Math.abs(y-34)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-35)*.62,rzF=y=>7.5-Math.abs(y-35)*.62;for(let y=32.0;y<=38.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(38.0,38.0,y=>7.5-Math.abs(y-35)*.62,y=>7.5-Math.abs(y-35)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-48)*.62,rzF=y=>7.5-Math.abs(y-48)*.62;for(let y=45.0;y<=51.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(51.0,51.0,y=>7.5-Math.abs(y-48)*.62,y=>7.5-Math.abs(y-48)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay10.ra();m.position.copy(nh([100,0,-6]).position);G.add(m);}
  const thung11=new K();
  thung11.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.cot(15,18,5.6,5.6,'#3f9e4d',2.8,-10,0);
  thung11.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.cot(15,18,5.6,5.6,'#3f9e4d',2.8,10,0);
  thung11.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung11.cot(31,34,5.6,5.6,'#3f9e4d',2.8,-10,0);
  {const m=thung11.ra();m.position.copy(nh([-70,0,34]).position);G.add(m);}
  const xemay12=new K();
  xemay12.cot(2,18,8.4,2.6,'#26303c',2.8,-24,0);
  xemay12.cot(6,14,3.4,3,'#c8d0d4',2.6,-24,0);
  xemay12.cot(2,18,8.4,2.6,'#26303c',2.8,24,0);
  xemay12.cot(6,14,3.4,3,'#c8d0d4',2.6,24,0);
  xemay12.hop(-26,18,16,24,5,5,'#159a97');
  xemay12.hop(-26,-26,16,24,-4,4,'#159a97');
  xemay12.hop(18,18,16,24,-4,4,'#159a97');
  xemay12.hop(-25,17,24,24,-4,4,'#159a97');
  xemay12.hop(-22,2,25,29,6,6,'#33404f');
  xemay12.hop(-22,-22,25,29,-5,5,'#33404f');
  xemay12.hop(2,2,25,29,-5,5,'#33404f');
  xemay12.hop(-21,1,29,29,-5,5,'#33404f');
  xemay12.hop(16,26,20,36,4,4,'#159a97');
  xemay12.hop(16,16,20,36,-3,3,'#159a97');
  xemay12.hop(26,26,20,36,-3,3,'#159a97');
  xemay12.hop(17,25,36,36,-3,3,'#159a97');
  xemay12.hop(22,30,38,40,-11,11,'#26303c');
  xemay12.cot(30,35,3.6,2,'#ffe6a3',2.6,27,0);
  xemay12.hop(-30,-24,24,27,-5,5,'#8d99a5');
  {const m=xemay12.ra();m.position.copy(nh([78,0,38]).position);G.add(m);}
  const tram13=new K();
  tram13.hop(-27,-25,0,29,-13,-11,'#33404f');
  tram13.hop(25,27,0,29,-13,-11,'#33404f');
  tram13.hop(-31,31,30,32,-6,-6,(i,j,k)=>Math.floor((i+90)/5)%2?'#159a97':'#f4ead2');
  tram13.hop(-31,-31,30,32,-16,-7,(i,j,k)=>Math.floor((i+90)/5)%2?'#159a97':'#f4ead2');
  tram13.hop(31,31,30,32,-16,-7,(i,j,k)=>Math.floor((i+90)/5)%2?'#159a97':'#f4ead2');
  tram13.hop(-30,30,32,32,-16,-7,(i,j,k)=>Math.floor((i+90)/5)%2?'#159a97':'#f4ead2');
  tram13.hop(-31,31,26,29,-7,-6,'#159a97');
  tram13.hop(33,35,0,33,3,5,'#33404f');
  tram13.hop(27,41,26,36,4,5,'#2e6fb7');
  tram13.hop(30,38,28,34,5,5,'#ffffff');
  for(let j=0;j<4;j++)tram13.hop(32,37-(j%2)*2,32-j*2,32-j*2,6,6,'#2e6fb7');
  {const m=tram13.ra({s:2});m.position.copy(nh([0,0,-6]).position);G.add(m);}
  return G;}};
