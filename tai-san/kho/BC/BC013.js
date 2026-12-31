// phố điện tử: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC013',ten:'phố điện tử',
 cho:{thuHa:[-16,12],vaiPhu:[22,14]},
 may:[{ten:'toan canh',cam:[0,54,234],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-94,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[96,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-56,56,-1,-1,-32,28,(x,y,z)=>(x%6===0||z%6===0)?'#c8d4dc':'#9fb2c0');
  nen1.hop(-56,56,-1,0,19,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#3a4654':((x+z+90)%13===0?'#f4ead2':'#3a4654'));
  nen1.hop(-56,56,0,0,18,18,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nha2=new K();
  nha2.hop(-14,14,0,48,6,6,(i,j)=>(j%14===0)?'#e3c184':'#dfe5e8');
  nha2.hop(-14,-14,0,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#dfe5e8');
  nha2.hop(14,14,0,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#dfe5e8');
  nha2.hop(-13,13,48,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#dfe5e8');
  nha2.hop(-16,16,48,48,-8,8,'#26303c');
  nha2.hop(-14,14,50,50,-6,6,'#26303c');
  nha2.hop(-13,13,51,52,-4,4,'#26303c');
  nha2.hop(-12,12,52,53,-3,3,'#26303c');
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
  nha2.hop(-12,-6,38,44,6,6,'#f4ead2');
  nha2.hop(-11,-7,38,44,7,7,'#7fc4e8');
  nha2.hop(-9,-9,38,44,8,8,'#f4ead2');
  nha2.hop(0,4,38,44,6,6,'#f4ead2');
  nha2.hop(0,4,38,44,7,7,'#7fc4e8');
  nha2.hop(2,2,38,44,8,8,'#f4ead2');
  nha2.hop(-4,4,0,13,6,7,'#6e4525');
  nha2.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha2.ra({s:2});m.position.copy(nh([-72,0,-48]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-16,16,0,56,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2e2c4');
  nha3.hop(-16,-16,0,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2e2c4');
  nha3.hop(16,16,0,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2e2c4');
  nha3.hop(-15,15,56,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2e2c4');
  nha3.hop(-18,18,56,56,-8,8,'#b03a4a');
  nha3.hop(-16,16,58,58,-6,6,'#b03a4a');
  nha3.hop(-14,14,59,60,-4,4,'#b03a4a');
  nha3.hop(-13,13,60,61,-3,3,'#b03a4a');
  nha3.hop(-13,-8,8,14,6,6,'#f4ead2');
  nha3.hop(-12,-8,8,14,7,7,'#7fc4e8');
  nha3.hop(-10,-10,8,14,8,8,'#f4ead2');
  nha3.hop(-2,3,8,14,6,6,'#f4ead2');
  nha3.hop(-2,2,8,14,7,7,'#7fc4e8');
  nha3.hop(0,0,8,14,8,8,'#f4ead2');
  nha3.hop(9,14,8,14,6,6,'#f4ead2');
  nha3.hop(10,14,8,14,7,7,'#7fc4e8');
  nha3.hop(12,12,8,14,8,8,'#f4ead2');
  nha3.hop(-13,-8,23,30,6,6,'#f4ead2');
  nha3.hop(-12,-8,24,29,7,7,'#7fc4e8');
  nha3.hop(-10,-10,24,29,8,8,'#f4ead2');
  nha3.hop(-2,3,23,30,6,6,'#f4ead2');
  nha3.hop(-2,2,24,29,7,7,'#7fc4e8');
  nha3.hop(0,0,24,29,8,8,'#f4ead2');
  nha3.hop(9,14,23,30,6,6,'#f4ead2');
  nha3.hop(10,14,24,29,7,7,'#7fc4e8');
  nha3.hop(12,12,24,29,8,8,'#f4ead2');
  nha3.hop(-13,-8,38,44,6,6,'#f4ead2');
  nha3.hop(-12,-8,38,44,7,7,'#7fc4e8');
  nha3.hop(-10,-10,38,44,8,8,'#f4ead2');
  nha3.hop(-2,3,38,44,6,6,'#f4ead2');
  nha3.hop(-2,2,38,44,7,7,'#7fc4e8');
  nha3.hop(0,0,38,44,8,8,'#f4ead2');
  nha3.hop(9,14,38,44,6,6,'#f4ead2');
  nha3.hop(10,14,38,44,7,7,'#7fc4e8');
  nha3.hop(12,12,38,44,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([0,0,-54]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-14,14,0,44,6,6,(i,j)=>(j%14===0)?'#e3c184':'#cfe0ea');
  nha4.hop(-14,-14,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#cfe0ea');
  nha4.hop(14,14,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#cfe0ea');
  nha4.hop(-13,13,44,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#cfe0ea');
  nha4.hop(-16,16,44,44,-8,8,'#33404f');
  nha4.hop(-14,14,46,46,-6,6,'#33404f');
  nha4.hop(-12,12,47,48,-4,4,'#33404f');
  nha4.hop(-11,11,48,49,-3,3,'#33404f');
  nha4.hop(-11,-6,8,14,6,6,'#f4ead2');
  nha4.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha4.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha4.hop(0,5,8,14,6,6,'#f4ead2');
  nha4.hop(0,4,8,14,7,7,'#7fc4e8');
  nha4.hop(2,2,8,14,8,8,'#f4ead2');
  nha4.hop(-11,-6,23,30,6,6,'#f4ead2');
  nha4.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha4.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha4.hop(0,5,23,30,6,6,'#f4ead2');
  nha4.hop(0,4,24,29,7,7,'#7fc4e8');
  nha4.hop(2,2,24,29,8,8,'#f4ead2');
  nha4.hop(-4,4,0,13,6,7,'#6e4525');
  nha4.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha4.ra({s:2});m.position.copy(nh([74,0,-48]).position);G.add(m);}
  const mh5=new K();
  mh5.hop(-24,24,44,78,0,0,'#26303c');
  mh5.hop(-24,-24,44,78,-1,-1,'#26303c');
  mh5.hop(24,24,44,78,-1,-1,'#26303c');
  mh5.hop(-23,23,78,78,-1,-1,'#26303c');
  mh5.hop(-22,22,46,76,1,1,(i,j)=>j>69?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#d94f7a':'#bfe3f2');
  {const m=mh5.ra();m.position.copy(nh([-72,0,-30]).position);G.add(m);}
  const mh6=new K();
  mh6.hop(-29,29,58,96,0,0,'#26303c');
  mh6.hop(-29,-29,58,96,-1,-1,'#26303c');
  mh6.hop(29,29,58,96,-1,-1,'#26303c');
  mh6.hop(-28,28,96,96,-1,-1,'#26303c');
  mh6.hop(-27,27,60,94,1,1,(i,j)=>j>87?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#2e9fd8':'#bfe3f2');
  {const m=mh6.ra();m.position.copy(nh([2,0,-36]).position);G.add(m);}
  const mh7=new K();
  mh7.hop(-23,23,40,70,0,0,'#26303c');
  mh7.hop(-23,-23,40,70,-1,-1,'#26303c');
  mh7.hop(23,23,40,70,-1,-1,'#26303c');
  mh7.hop(-22,22,70,70,-1,-1,'#26303c');
  mh7.hop(-21,21,42,68,1,1,(i,j)=>j>61?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#f2b83a':'#bfe3f2');
  {const m=mh7.ra();m.position.copy(nh([74,0,-30]).position);G.add(m);}
  const sap8=new K();
  sap8.hop(-13,13,0,11,6,6,'#a56b3e');
  sap8.hop(-13,-13,0,11,-5,5,'#a56b3e');
  sap8.hop(13,13,0,11,-5,5,'#a56b3e');
  sap8.hop(-12,12,11,11,-5,5,'#a56b3e');
  sap8.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap8.hop(-13,-12,13,29,-6,-6,'#6e4525');
  sap8.hop(-13,-12,13,26,6,6,'#6e4525');
  sap8.hop(12,12,13,29,-6,-6,'#6e4525');
  sap8.hop(12,12,13,26,6,6,'#6e4525');
  sap8.hop(-15,15,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#159a97':'#f4ead2');
  sap8.hop(-15,15,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#159a97');
  sap8.cot(13,15,2.2,2.2,'#f2621b',2.8,-10,-3);
  sap8.cot(16,18,1.7,1.7,'#f2b83a',2.8,-10,2);
  sap8.cot(13,15,2.2,2.2,'#f2b83a',2.8,-6,-3);
  sap8.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-6,2);
  sap8.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-4,-3);
  sap8.cot(16,18,1.7,1.7,'#d94f7a',2.8,-4,2);
  sap8.cot(13,15,2.2,2.2,'#d94f7a',2.8,0,-3);
  sap8.cot(16,18,1.7,1.7,'#f2621b',2.8,0,2);
  sap8.cot(13,15,2.2,2.2,'#f2621b',2.8,2,-3);
  sap8.cot(16,18,1.7,1.7,'#f2b83a',2.8,2,2);
  sap8.cot(13,15,2.2,2.2,'#f2b83a',2.8,6,-3);
  sap8.cot(16,18,1.7,1.7,'#3f9e4d',2.8,6,2);
  sap8.cot(13,15,2.2,2.2,'#3f9e4d',2.8,8,-3);
  sap8.cot(16,18,1.7,1.7,'#d94f7a',2.8,8,2);
  {const m=sap8.ra({s:2});m.position.copy(nh([-58,0,8]).position);G.add(m);}
  const sap9=new K();
  sap9.hop(-13,13,0,11,6,6,'#a56b3e');
  sap9.hop(-13,-13,0,11,-5,5,'#a56b3e');
  sap9.hop(13,13,0,11,-5,5,'#a56b3e');
  sap9.hop(-12,12,11,11,-5,5,'#a56b3e');
  sap9.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap9.hop(-13,-12,13,29,-6,-6,'#6e4525');
  sap9.hop(-13,-12,13,26,6,6,'#6e4525');
  sap9.hop(12,12,13,29,-6,-6,'#6e4525');
  sap9.hop(12,12,13,26,6,6,'#6e4525');
  sap9.hop(-15,15,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#2e6fb7':'#f4ead2');
  sap9.hop(-15,15,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#2e6fb7');
  sap9.cot(13,15,2.2,2.2,'#f2621b',2.8,-10,-3);
  sap9.cot(16,18,1.7,1.7,'#f2b83a',2.8,-10,2);
  sap9.cot(13,15,2.2,2.2,'#f2b83a',2.8,-6,-3);
  sap9.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-6,2);
  sap9.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-4,-3);
  sap9.cot(16,18,1.7,1.7,'#d94f7a',2.8,-4,2);
  sap9.cot(13,15,2.2,2.2,'#d94f7a',2.8,0,-3);
  sap9.cot(16,18,1.7,1.7,'#f2621b',2.8,0,2);
  sap9.cot(13,15,2.2,2.2,'#f2621b',2.8,2,-3);
  sap9.cot(16,18,1.7,1.7,'#f2b83a',2.8,2,2);
  sap9.cot(13,15,2.2,2.2,'#f2b83a',2.8,6,-3);
  sap9.cot(16,18,1.7,1.7,'#3f9e4d',2.8,6,2);
  sap9.cot(13,15,2.2,2.2,'#3f9e4d',2.8,8,-3);
  sap9.cot(16,18,1.7,1.7,'#d94f7a',2.8,8,2);
  {const m=sap9.ra({s:2});m.position.copy(nh([62,0,10]).position);G.add(m);}
  const den10=new K();
  den10.cot(0,4,5,5,'#33404f',3.4,0,0);
  den10.cot(5,54,1.7,1.7,'#33404f',3,0,0);
  den10.cot(55,62,y=>5.2-(y-55)*.34,y=>5.2-(y-55)*.34,'#ffe6a3',3,0,0);
  den10.cot(63,65,3.4,3.4,'#33404f',3,0,0);
  {const m=den10.ra();m.position.copy(nh([-30,0,26]).position);G.add(m);}
  const den11=new K();
  den11.cot(0,4,5,5,'#33404f',3.4,0,0);
  den11.cot(5,54,1.7,1.7,'#33404f',3,0,0);
  den11.cot(55,62,y=>5.2-(y-55)*.34,y=>5.2-(y-55)*.34,'#ffe6a3',3,0,0);
  den11.cot(63,65,3.4,3.4,'#33404f',3,0,0);
  {const m=den11.ra();m.position.copy(nh([34,0,26]).position);G.add(m);}
  const xemay12=new K();
  xemay12.cot(2,18,8.4,2.6,'#26303c',2.8,-24,0);
  xemay12.cot(6,14,3.4,3,'#c8d0d4',2.6,-24,0);
  xemay12.cot(2,18,8.4,2.6,'#26303c',2.8,24,0);
  xemay12.cot(6,14,3.4,3,'#c8d0d4',2.6,24,0);
  xemay12.hop(-26,18,16,24,5,5,'#2e6fb7');
  xemay12.hop(-26,-26,16,24,-4,4,'#2e6fb7');
  xemay12.hop(18,18,16,24,-4,4,'#2e6fb7');
  xemay12.hop(-25,17,24,24,-4,4,'#2e6fb7');
  xemay12.hop(-22,2,25,29,6,6,'#33404f');
  xemay12.hop(-22,-22,25,29,-5,5,'#33404f');
  xemay12.hop(2,2,25,29,-5,5,'#33404f');
  xemay12.hop(-21,1,29,29,-5,5,'#33404f');
  xemay12.hop(16,26,20,36,4,4,'#2e6fb7');
  xemay12.hop(16,16,20,36,-3,3,'#2e6fb7');
  xemay12.hop(26,26,20,36,-3,3,'#2e6fb7');
  xemay12.hop(17,25,36,36,-3,3,'#2e6fb7');
  xemay12.hop(22,30,38,40,-11,11,'#26303c');
  xemay12.cot(30,35,3.6,2,'#ffe6a3',2.6,27,0);
  xemay12.hop(-30,-24,24,27,-5,5,'#8d99a5');
  {const m=xemay12.ra();m.position.copy(nh([-88,0,30]).position);G.add(m);}
  const xedap13=new K();
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap13.set(-22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap13.cot(10,14,2.2,1.6,'#c8d0d4',2.6,-22,0);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap13.set(22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap13.cot(10,14,2.2,1.6,'#c8d0d4',2.6,22,0);
  xedap13.hop(-20,18,24,26,-1,1,'#159a97');
  xedap13.hop(-8,16,13,15,-1,1,'#159a97');
  xedap13.hop(-16,-6,28,30,-4,4,'#5a3a26');
  xedap13.hop(20,24,30,32,-10,10,'#26303c');
  {const m=xedap13.ra();m.position.copy(nh([90,0,32]).position);G.add(m);}
  const cay14=new K();
  cay14.cot(0,28,2.7,2.7,'#6e4525',3.4,0,0);
  cay14.cot(18,34,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-42)*.62,rzF=y=>11-Math.abs(y-42)*.62;for(let y=37;y<=47;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay14.set(x,y,z,cc);}}}
  cay14.cot(47,47,y=>11-Math.abs(y-42)*.62,y=>11-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-35)*.62,rzF=y=>7.5-Math.abs(y-35)*.62;for(let y=32.0;y<=38.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay14.set(x,y,z,cc);}}}
  cay14.cot(38.0,38.0,y=>7.5-Math.abs(y-35)*.62,y=>7.5-Math.abs(y-35)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay14.set(x,y,z,cc);}}}
  cay14.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-49)*.62,rzF=y=>7.5-Math.abs(y-49)*.62;for(let y=46.0;y<=52.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay14.set(x,y,z,cc);}}}
  cay14.cot(52.0,52.0,y=>7.5-Math.abs(y-49)*.62,y=>7.5-Math.abs(y-49)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay14.ra();m.position.copy(nh([-96,0,-6]).position);G.add(m);}
  const cay15=new K();
  cay15.cot(0,30,2.7,2.7,'#6e4525',3.4,0,0);
  cay15.cot(20,36,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-44)*.62,rzF=y=>11-Math.abs(y-44)*.62;for(let y=39;y<=49;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(49,49,y=>11-Math.abs(y-44)*.62,y=>11-Math.abs(y-44)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-51)*.62,rzF=y=>7.5-Math.abs(y-51)*.62;for(let y=48.0;y<=54.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(54.0,54.0,y=>7.5-Math.abs(y-51)*.62,y=>7.5-Math.abs(y-51)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay15.ra();m.position.copy(nh([98,0,-4]).position);G.add(m);}
  return G;}};
