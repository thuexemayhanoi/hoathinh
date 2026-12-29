// ngõ nhỏ: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC043',ten:'ngõ nhỏ',
 cho:{thuHa:[-12,14],vaiPhu:[18,16]},
 may:[{ten:'toan canh',cam:[0,59,218],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-78,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[80,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-40,40,-1,-1,-36,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#9a8a76':((x+z+90)%13===0?'#b8a88e':'#9a8a76'));
  nen1.hop(-40,40,-1,0,19,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#7a6a56':((x+z+90)%13===0?'#f4ead2':'#7a6a56'));
  nen1.hop(-40,40,0,0,18,18,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nha2=new K();
  nha2.hop(-12,12,0,52,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha2.hop(-12,-12,0,52,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha2.hop(12,12,0,52,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha2.hop(-11,11,52,52,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha2.hop(-14,14,52,52,-8,8,'#b03a4a');
  nha2.hop(-12,12,54,54,-6,6,'#b03a4a');
  nha2.hop(-11,11,55,56,-4,4,'#b03a4a');
  nha2.hop(-10,10,56,57,-3,3,'#b03a4a');
  nha2.hop(-10,-4,8,14,6,6,'#f4ead2');
  nha2.hop(-9,-5,8,14,7,7,'#7fc4e8');
  nha2.hop(-7,-7,8,14,8,8,'#f4ead2');
  nha2.hop(2,6,8,14,6,6,'#f4ead2');
  nha2.hop(2,6,8,14,7,7,'#7fc4e8');
  nha2.hop(4,4,8,14,8,8,'#f4ead2');
  nha2.hop(-10,-4,23,30,6,6,'#f4ead2');
  nha2.hop(-9,-5,24,29,7,7,'#7fc4e8');
  nha2.hop(-7,-7,24,29,8,8,'#f4ead2');
  nha2.hop(2,6,23,30,6,6,'#f4ead2');
  nha2.hop(2,6,24,29,7,7,'#7fc4e8');
  nha2.hop(4,4,24,29,8,8,'#f4ead2');
  nha2.hop(-10,-4,38,44,6,6,'#f4ead2');
  nha2.hop(-9,-5,38,44,7,7,'#7fc4e8');
  nha2.hop(-7,-7,38,44,8,8,'#f4ead2');
  nha2.hop(2,6,38,44,6,6,'#f4ead2');
  nha2.hop(2,6,38,44,7,7,'#7fc4e8');
  nha2.hop(4,4,38,44,8,8,'#f4ead2');
  nha2.hop(-4,4,0,13,6,7,'#6e4525');
  nha2.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha2.ra({s:2});m.position.copy(nh([-56,0,-52]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-12,12,0,56,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-12,-12,0,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(12,12,0,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-11,11,56,56,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-14,14,56,56,-8,8,'#33404f');
  nha3.hop(-13,13,58,58,-6,6,'#33404f');
  nha3.hop(-12,12,59,60,-4,4,'#33404f');
  nha3.hop(-10,10,60,61,-3,3,'#33404f');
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
  nha3.hop(-10,-5,38,44,6,6,'#f4ead2');
  nha3.hop(-10,-6,38,44,7,7,'#7fc4e8');
  nha3.hop(-8,-8,38,44,8,8,'#f4ead2');
  nha3.hop(1,6,38,44,6,6,'#f4ead2');
  nha3.hop(2,6,38,44,7,7,'#7fc4e8');
  nha3.hop(4,4,38,44,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([58,0,-54]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-11,11,0,44,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha4.hop(-11,-11,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha4.hop(11,11,0,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha4.hop(-10,10,44,44,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha4.hop(-13,13,44,44,-8,8,'#7a4a26');
  nha4.hop(-12,12,46,46,-6,6,'#7a4a26');
  nha4.hop(-10,10,47,48,-4,4,'#7a4a26');
  nha4.hop(-8,8,48,49,-3,3,'#7a4a26');
  nha4.hop(-8,-4,8,14,6,6,'#f4ead2');
  nha4.hop(-8,-4,8,14,7,7,'#7fc4e8');
  nha4.hop(-6,-6,8,14,8,8,'#f4ead2');
  nha4.hop(2,8,8,14,6,6,'#f4ead2');
  nha4.hop(3,7,8,14,7,7,'#7fc4e8');
  nha4.hop(5,5,8,14,8,8,'#f4ead2');
  nha4.hop(-8,-4,23,30,6,6,'#f4ead2');
  nha4.hop(-8,-4,24,29,7,7,'#7fc4e8');
  nha4.hop(-6,-6,24,29,8,8,'#f4ead2');
  nha4.hop(2,8,23,30,6,6,'#f4ead2');
  nha4.hop(3,7,24,29,7,7,'#7fc4e8');
  nha4.hop(5,5,24,29,8,8,'#f4ead2');
  nha4.hop(-4,4,0,13,6,7,'#6e4525');
  nha4.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha4.ra({s:2});m.position.copy(nh([-62,0,-6]).position);G.add(m);}
  const nha5=new K();
  nha5.hop(-11,11,0,46,6,6,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha5.hop(-11,-11,0,46,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha5.hop(11,11,0,46,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha5.hop(-10,10,46,46,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#e8dcc4');
  nha5.hop(-13,13,46,46,-8,8,'#8e2434');
  nha5.hop(-12,12,48,48,-6,6,'#8e2434');
  nha5.hop(-10,10,49,50,-4,4,'#8e2434');
  nha5.hop(-8,8,50,51,-3,3,'#8e2434');
  nha5.hop(-8,-4,8,14,6,6,'#f4ead2');
  nha5.hop(-8,-4,8,14,7,7,'#7fc4e8');
  nha5.hop(-6,-6,8,14,8,8,'#f4ead2');
  nha5.hop(2,8,8,14,6,6,'#f4ead2');
  nha5.hop(3,7,8,14,7,7,'#7fc4e8');
  nha5.hop(5,5,8,14,8,8,'#f4ead2');
  nha5.hop(-8,-4,23,30,6,6,'#f4ead2');
  nha5.hop(-8,-4,24,29,7,7,'#7fc4e8');
  nha5.hop(-6,-6,24,29,8,8,'#f4ead2');
  nha5.hop(2,8,23,30,6,6,'#f4ead2');
  nha5.hop(3,7,24,29,7,7,'#7fc4e8');
  nha5.hop(5,5,24,29,8,8,'#f4ead2');
  nha5.hop(-8,-4,38,44,6,6,'#f4ead2');
  nha5.hop(-8,-4,38,44,7,7,'#7fc4e8');
  nha5.hop(-6,-6,38,44,8,8,'#f4ead2');
  nha5.hop(2,8,38,44,6,6,'#f4ead2');
  nha5.hop(3,7,38,44,7,7,'#7fc4e8');
  nha5.hop(5,5,38,44,8,8,'#f4ead2');
  nha5.hop(-4,4,0,13,6,7,'#6e4525');
  nha5.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha5.ra({s:2});m.position.copy(nh([64,0,-4]).position);G.add(m);}
  const sap6=new K();
  sap6.hop(-10,10,0,11,6,6,'#a56b3e');
  sap6.hop(-10,-10,0,11,-5,5,'#a56b3e');
  sap6.hop(10,10,0,11,-5,5,'#a56b3e');
  sap6.hop(-9,9,11,11,-5,5,'#a56b3e');
  sap6.hop(-12,12,12,12,-7,7,'#c8a06a');
  sap6.hop(-10,-10,13,29,-6,-6,'#6e4525');
  sap6.hop(-10,-10,13,26,6,6,'#6e4525');
  sap6.hop(10,10,13,29,-6,-6,'#6e4525');
  sap6.hop(10,10,13,26,6,6,'#6e4525');
  sap6.hop(-12,12,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#159a97':'#f4ead2');
  sap6.hop(-12,12,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#159a97');
  sap6.cot(13,15,2.2,2.2,'#f2621b',2.8,-7,-3);
  sap6.cot(16,18,1.7,1.7,'#f2b83a',2.8,-7,2);
  sap6.cot(13,15,2.2,2.2,'#f2b83a',2.8,-4,-3);
  sap6.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-4,2);
  sap6.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-2,-3);
  sap6.cot(16,18,1.7,1.7,'#d94f7a',2.8,-2,2);
  sap6.cot(13,15,2.2,2.2,'#d94f7a',2.8,0,-3);
  sap6.cot(16,18,1.7,1.7,'#f2621b',2.8,0,2);
  sap6.cot(13,15,2.2,2.2,'#f2621b',2.8,3,-3);
  sap6.cot(16,18,1.7,1.7,'#f2b83a',2.8,3,2);
  sap6.cot(13,15,2.2,2.2,'#f2b83a',2.8,6,-3);
  sap6.cot(16,18,1.7,1.7,'#3f9e4d',2.8,6,2);
  sap6.cot(13,15,2.2,2.2,'#3f9e4d',2.8,8,-3);
  sap6.cot(16,18,1.7,1.7,'#d94f7a',2.8,8,2);
  {const m=sap6.ra({s:2});m.position.copy(nh([-50,0,36]).position);G.add(m);}
  const xedap7=new K();
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap7.set(-22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap7.cot(10,14,2.2,1.6,'#c8d0d4',2.6,-22,0);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap7.set(22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap7.cot(10,14,2.2,1.6,'#c8d0d4',2.6,22,0);
  xedap7.hop(-20,18,24,26,-1,1,'#159a97');
  xedap7.hop(-8,16,13,15,-1,1,'#159a97');
  xedap7.hop(-16,-6,28,30,-4,4,'#5a3a26');
  xedap7.hop(20,24,30,32,-10,10,'#26303c');
  {const m=xedap7.ra();m.position.copy(nh([46,0,36]).position);G.add(m);}
  const long8=new K();
  for(let i=-38;i<=38;i++){const yy=72-Math.round(8*(1-Math.pow(i/38,2)));long8.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-28+t*9,cy=72-Math.round(8*(1-Math.pow((cx)/38,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long8.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long8.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long8.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long8.ra();m.position.copy(nh([0,0,-20]).position);G.add(m);}
  const co9=new K();
  for(let i=-40;i<=40;i++){const yy=78-Math.round(10*(1-Math.pow(i/40,2)));co9.set(i,yy,0,'#5a4632');if(i%12===0)for(let j=1;j<9;j++)for(let k=-3;k<=3-Math.floor(j/3);k++)co9.set(i+k,yy-j,0,['#c93a2a','#f2b83a','#159a97','#2e6fb7','#d94f7a'][Math.abs(i/12)%5]);}
  {const m=co9.ra();m.position.copy(nh([0,0,16]).position);G.add(m);}
  const thung10=new K();
  thung10.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.cot(15,18,5.6,5.6,'#f2621b',2.8,-10,0);
  thung10.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung10.cot(15,18,5.6,5.6,'#f2621b',2.8,10,0);
  {const m=thung10.ra();m.position.copy(nh([-52,0,52]).position);G.add(m);}
  const cay11=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c93a2a';if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#c93a2a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay11.ra();m.position.copy(nh([54,0,54]).position);G.add(m);}
  return G;}};
