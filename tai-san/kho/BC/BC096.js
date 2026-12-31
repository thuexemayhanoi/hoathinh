// sân nhà cũ: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC096',ten:'sân nhà cũ',
 cho:{thuHa:[-16,16],vaiPhu:[24,18]},
 may:[{ten:'toan canh',cam:[0,55,228],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-88,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[90,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-50,50,-1,-1,-34,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#c8b490':((x+z+90)%13===0?'#e0cda6':'#c8b490'));
  nen1.hop(-50,50,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#b09a72':((x+z+90)%13===0?'#f4ead2':'#b09a72'));
  nen1.hop(-50,50,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nha2=new K();
  nha2.hop(-21,21,0,41,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha2.hop(-21,-21,0,41,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha2.hop(21,21,0,41,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha2.hop(-20,20,41,41,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha2.hop(-23,23,41,42,-8,8,'#8e4a34');
  nha2.hop(-22,22,42,43,-6,6,'#8e4a34');
  nha2.hop(-20,20,44,44,-4,4,'#8e4a34');
  nha2.hop(-18,18,46,46,-3,3,'#8e4a34');
  nha2.hop(-18,-14,8,14,6,6,'#f4ead2');
  nha2.hop(-18,-14,8,14,7,7,'#7fc4e8');
  nha2.hop(-16,-16,8,14,8,8,'#f4ead2');
  nha2.hop(-8,-2,8,14,6,6,'#f4ead2');
  nha2.hop(-7,-3,8,14,7,7,'#7fc4e8');
  nha2.hop(-5,-5,8,14,8,8,'#f4ead2');
  nha2.hop(4,8,8,14,6,6,'#f4ead2');
  nha2.hop(4,8,8,14,7,7,'#7fc4e8');
  nha2.hop(6,6,8,14,8,8,'#f4ead2');
  nha2.hop(14,20,8,14,6,6,'#f4ead2');
  nha2.hop(15,19,8,14,7,7,'#7fc4e8');
  nha2.hop(17,17,8,14,8,8,'#f4ead2');
  nha2.hop(-18,-14,23,30,6,6,'#f4ead2');
  nha2.hop(-18,-14,24,29,7,7,'#7fc4e8');
  nha2.hop(-16,-16,24,29,8,8,'#f4ead2');
  nha2.hop(-8,-2,23,30,6,6,'#f4ead2');
  nha2.hop(-7,-3,24,29,7,7,'#7fc4e8');
  nha2.hop(-5,-5,24,29,8,8,'#f4ead2');
  nha2.hop(4,8,23,30,6,6,'#f4ead2');
  nha2.hop(4,8,24,29,7,7,'#7fc4e8');
  nha2.hop(6,6,24,29,8,8,'#f4ead2');
  nha2.hop(14,20,23,30,6,6,'#f4ead2');
  nha2.hop(15,19,24,29,7,7,'#7fc4e8');
  nha2.hop(17,17,24,29,8,8,'#f4ead2');
  nha2.hop(-4,4,0,13,6,7,'#6e4525');
  nha2.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha2.ra({s:2});m.position.copy(nh([0,0,-58]).position);G.add(m);}
  const rao3=new K();
  for(let i=-35;i<=35;i+=12){ rao3.hop(i,i+1,0,24,-1,0,'#8a5a34');rao3.hop(i,i+1,25,27,-1,0,'#a56b3e');}
  rao3.hop(-35,35,8,10,-2,-2,'#8a5a34');
  rao3.hop(-35,35,18,20,-2,-2,'#8a5a34');
  {const m=rao3.ra();m.position.copy(nh([-62,0,-6]).position);G.add(m);}
  const rao4=new K();
  for(let i=-35;i<=35;i+=12){ rao4.hop(i,i+1,0,24,-1,0,'#8a5a34');rao4.hop(i,i+1,25,27,-1,0,'#a56b3e');}
  rao4.hop(-35,35,8,10,-2,-2,'#8a5a34');
  rao4.hop(-35,35,18,20,-2,-2,'#8a5a34');
  {const m=rao4.ra();m.position.copy(nh([64,0,-6]).position);G.add(m);}
  const cay5=new K();
  cay5.cot(0,35,2.7,2.7,'#6e4525',3.4,0,0);
  cay5.cot(23,41,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-49)*.62,rzF=y=>11-Math.abs(y-49)*.62;for(let y=44;y<=54;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(54,54,y=>11-Math.abs(y-49)*.62,y=>11-Math.abs(y-49)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-42)*.62,rzF=y=>7.5-Math.abs(y-42)*.62;for(let y=39.0;y<=45.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(45.0,45.0,y=>7.5-Math.abs(y-42)*.62,y=>7.5-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-43)*.62,rzF=y=>7.5-Math.abs(y-43)*.62;for(let y=40.0;y<=46.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(46.0,46.0,y=>7.5-Math.abs(y-43)*.62,y=>7.5-Math.abs(y-43)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-56)*.62,rzF=y=>7.5-Math.abs(y-56)*.62;for(let y=53.0;y<=59.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(59.0,59.0,y=>7.5-Math.abs(y-56)*.62,y=>7.5-Math.abs(y-56)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,0,0);
  {const m=cay5.ra();m.position.copy(nh([-80,0,-30]).position);G.add(m);}
  const cay6=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#b03a4a';if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#b03a4a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay6.ra();m.position.copy(nh([84,0,-26]).position);G.add(m);}
  const gheda7=new K();
  gheda7.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda7.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda7.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda7.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda7.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda7.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda7.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda7.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda7.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda7.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda7.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda7.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda7.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda7.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda7.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda7.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda7.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda7.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda7.ra();m.position.copy(nh([-52,0,22]).position);G.add(m);}
  const ban8=new K();
  ban8.hop(-22,22,22,24,13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban8.hop(-22,-22,22,24,-12,12,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban8.hop(22,22,22,24,-12,12,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban8.hop(-21,21,24,24,-12,12,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban8.hop(-20,-19,0,21,-11,-10,'#6e4525');
  ban8.hop(-20,-19,0,21,10,11,'#6e4525');
  ban8.hop(19,20,0,21,-11,-10,'#6e4525');
  ban8.hop(19,20,0,21,10,11,'#6e4525');
  {const m=ban8.ra();m.position.copy(nh([64,0,28]).position);G.add(m);}
  const thung9=new K();
  thung9.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.cot(15,18,5.6,5.6,'#f2621b',2.8,-10,0);
  thung9.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.cot(15,18,5.6,5.6,'#f2621b',2.8,10,0);
  thung9.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung9.cot(31,34,5.6,5.6,'#f2621b',2.8,-10,0);
  {const m=thung9.ra();m.position.copy(nh([-70,0,40]).position);G.add(m);}
  const xedap10=new K();
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap10.set(-22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap10.cot(10,14,2.2,1.6,'#c8d0d4',2.6,-22,0);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap10.set(22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap10.cot(10,14,2.2,1.6,'#c8d0d4',2.6,22,0);
  xedap10.hop(-20,18,24,26,-1,1,'#8e2434');
  xedap10.hop(-8,16,13,15,-1,1,'#8e2434');
  xedap10.hop(-16,-6,28,30,-4,4,'#5a3a26');
  xedap10.hop(20,24,30,32,-10,10,'#26303c');
  {const m=xedap10.ra();m.position.copy(nh([78,0,44]).position);G.add(m);}
  const long11=new K();
  for(let i=-55;i<=55;i++){const yy=72-Math.round(8*(1-Math.pow(i/55,2)));long11.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-45+t*15,cy=72-Math.round(8*(1-Math.pow((cx)/55,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long11.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long11.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long11.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long11.ra();m.position.copy(nh([0,0,-30]).position);G.add(m);}
  const chieu12=new K();
  chieu12.hop(-27,27,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#f2d8a0':'#e3c184');
  chieu12.hop(-27,27,2,2,-20,-17,'#c93a2a');
  chieu12.hop(-27,27,2,2,17,20,'#c93a2a');
  {const m=chieu12.ra();m.position.copy(nh([-30,0,42]).position);G.add(m);}
  return G;}};
