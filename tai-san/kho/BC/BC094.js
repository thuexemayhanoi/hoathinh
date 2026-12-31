// bãi đất trống: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC094',ten:'bãi đất trống',
 cho:{thuHa:[-16,14],vaiPhu:[24,16]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-34,30,(x,y,z)=>(x*3+z*5+90)%11===0?'#d0c0a0':'#b8a888');
  nen1.hop(-54,54,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#a89878':((x+z+90)%13===0?'#f4ead2':'#a89878'));
  nen1.hop(-54,54,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const rao2=new K();
  for(let i=-85;i<=85;i+=12){ rao2.hop(i,i+1,0,24,-1,0,'#8a5a34');rao2.hop(i,i+1,25,27,-1,0,'#a56b3e');}
  rao2.hop(-85,85,8,10,-2,-2,'#8a5a34');
  rao2.hop(-85,85,18,20,-2,-2,'#8a5a34');
  {const m=rao2.ra();m.position.copy(nh([0,0,-52]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-12,12,0,38,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha3.hop(-12,-12,0,38,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha3.hop(12,12,0,38,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha3.hop(-11,11,38,38,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha3.hop(-14,14,38,38,-8,8,'#b03a4a');
  nha3.hop(-13,13,40,40,-6,6,'#b03a4a');
  nha3.hop(-12,12,41,42,-4,4,'#b03a4a');
  nha3.hop(-10,10,42,43,-3,3,'#b03a4a');
  nha3.hop(-10,-5,8,14,6,6,'#f4ead2');
  nha3.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha3.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha3.hop(1,6,8,14,6,6,'#f4ead2');
  nha3.hop(2,6,8,14,7,7,'#7fc4e8');
  nha3.hop(4,4,8,14,8,8,'#f4ead2');
  nha3.hop(-10,-5,23,30,6,6,'#f4ead2');
  nha3.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha3.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha3.hop(1,6,23,30,6,6,'#f4ead2');
  nha3.hop(2,6,24,29,7,7,'#7fc4e8');
  nha3.hop(4,4,24,29,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([-76,0,-66]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-13,13,0,42,6,6,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha4.hop(-13,-13,0,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha4.hop(13,13,0,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha4.hop(-12,12,42,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha4.hop(-15,15,42,42,-8,8,'#33404f');
  nha4.hop(-14,14,44,44,-6,6,'#33404f');
  nha4.hop(-12,12,45,46,-4,4,'#33404f');
  nha4.hop(-10,10,46,47,-3,3,'#33404f');
  nha4.hop(-10,-6,8,14,6,6,'#f4ead2');
  nha4.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha4.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha4.hop(0,6,8,14,6,6,'#f4ead2');
  nha4.hop(1,5,8,14,7,7,'#7fc4e8');
  nha4.hop(3,3,8,14,8,8,'#f4ead2');
  nha4.hop(-10,-6,23,30,6,6,'#f4ead2');
  nha4.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha4.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha4.hop(0,6,23,30,6,6,'#f4ead2');
  nha4.hop(1,5,24,29,7,7,'#7fc4e8');
  nha4.hop(3,3,24,29,8,8,'#f4ead2');
  nha4.hop(-4,4,0,13,6,7,'#6e4525');
  nha4.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha4.ra({s:2});m.position.copy(nh([80,0,-68]).position);G.add(m);}
  const cay5=new K();
  cay5.cot(0,31,2.7,2.7,'#6e4525',3.4,0,0);
  cay5.cot(20,37,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-45)*.62,rzF=y=>11-Math.abs(y-45)*.62;for(let y=40;y<=50;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(50,50,y=>11-Math.abs(y-45)*.62,y=>11-Math.abs(y-45)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-52)*.62,rzF=y=>7.5-Math.abs(y-52)*.62;for(let y=49.0;y<=55.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(55.0,55.0,y=>7.5-Math.abs(y-52)*.62,y=>7.5-Math.abs(y-52)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay5.ra();m.position.copy(nh([-84,0,-18]).position);G.add(m);}
  const cay6=new K();
  cay6.cot(0,29,2.7,2.7,'#6e4525',3.4,0,0);
  cay6.cot(19,35,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-43)*.62,rzF=y=>11-Math.abs(y-43)*.62;for(let y=38;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(48,48,y=>11-Math.abs(y-43)*.62,y=>11-Math.abs(y-43)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-50)*.62,rzF=y=>7.5-Math.abs(y-50)*.62;for(let y=47.0;y<=53.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(53.0,53.0,y=>7.5-Math.abs(y-50)*.62,y=>7.5-Math.abs(y-50)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67a84d',2.6,0,0);
  {const m=cay6.ra();m.position.copy(nh([88,0,-14]).position);G.add(m);}
  const da7=new K();
  {const rxF=y=>13-(y)*.42,rzF=y=>10.4-y*.3;for(let y=0;y<=13;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#7a6a56':'#9a8a76')(x,y,z);if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(13,13,y=>13-(y)*.42,y=>10.4-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#7a6a56':'#9a8a76',2.4,0,0);
  {const rxF=7.15,rzF=6.5;for(let y=0;y<=6;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=6+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#7a6a56';if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(6,6,7.15,6.5,'#7a6a56',2.4,6,4);
  {const m=da7.ra();m.position.copy(nh([-56,0,26]).position);G.add(m);}
  const da8=new K();
  {const rxF=y=>11-(y)*.42,rzF=y=>8.8-y*.3;for(let y=0;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#82725e':'#a89878')(x,y,z);if(cc!==undefined&&cc!==null)da8.set(x,y,z,cc);}}}
  da8.cot(11,11,y=>11-(y)*.42,y=>8.8-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#82725e':'#a89878',2.4,0,0);
  da8.cot(0,5,6.050000000000001,5.5,'#82725e',2.4,5,4);
  {const m=da8.ra();m.position.copy(nh([62,0,30]).position);G.add(m);}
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
  {const m=thung9.ra();m.position.copy(nh([-72,0,38]).position);G.add(m);}
  const xedap10=new K();
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap10.set(-22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap10.cot(10,14,2.2,1.6,'#c8d0d4',2.6,-22,0);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap10.set(22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap10.cot(10,14,2.2,1.6,'#c8d0d4',2.6,22,0);
  xedap10.hop(-20,18,24,26,-1,1,'#f2621b');
  xedap10.hop(-8,16,13,15,-1,1,'#f2621b');
  xedap10.hop(-16,-6,28,30,-4,4,'#5a3a26');
  xedap10.hop(20,24,30,32,-10,10,'#26303c');
  {const m=xedap10.ra();m.position.copy(nh([76,0,42]).position);G.add(m);}
  const troi11=new K();
  troi11.cot(86,114,yy=>Math.sqrt(Math.max(1,196-(yy-100)*(yy-100))),2.4,'#ffd23a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=17;d<25;d+=2)troi11.set(Math.round(Math.cos(a)*d),100+Math.round(Math.sin(a)*d),0,'#ffa02c');}
  {const m=troi11.ra();m.position.copy(nh([-82,0,-62]).position);G.add(m);}
  const may12=new K();
  {const rxF=yy=>11-Math.abs(yy-95)*.55,rzF=yy=>7.92-Math.abs(yy-95)*.4;for(let y=90;y<=101;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-18+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-97)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-97)*.4;for(let y=90;y<=105;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-95)*.55,rzF=yy=>7.92-Math.abs(yy-95)*.4;for(let y=90;y<=101;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=18+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-96)*.55,rzF=yy=>8.64-Math.abs(yy-96)*.4;for(let y=90;y<=102;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-96)*.55,rzF=yy=>8.64-Math.abs(yy-96)*.4;for(let y=90;y<=102;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const m=may12.ra();m.position.copy(nh([30,0,-60]).position);G.add(m);}
  return G;}};
