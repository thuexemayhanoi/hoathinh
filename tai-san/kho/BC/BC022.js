// sân môn phái: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC022',ten:'sân môn phái',
 cho:{thuHa:[-16,14],vaiPhu:[22,16]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-34,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#c8b490':((x+z+90)%13===0?'#e0cda6':'#c8b490'));
  nen1.hop(-54,54,-1,0,19,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#b09a72':((x+z+90)%13===0?'#f4ead2':'#b09a72'));
  nen1.hop(-54,54,0,0,18,18,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const cong2=new K();
  cong2.hop(-24,-20,0,34,4,4,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(-24,-24,0,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(-20,-20,0,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(-23,-21,34,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.cot(34,38,3.5,3.5,'#f2c67a',3,-22,0);
  cong2.hop(20,24,0,34,4,4,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(20,20,0,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(24,24,0,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.hop(21,23,34,34,-3,3,(i,j)=>(j%10===0)?'#f2c67a':'#b03a4a');
  cong2.cot(34,38,3.5,3.5,'#f2c67a',3,22,0);
  cong2.hop(-26,26,33,38,4,4,'#b03a4a');
  cong2.hop(-26,-26,33,38,-3,3,'#b03a4a');
  cong2.hop(26,26,33,38,-3,3,'#b03a4a');
  cong2.hop(-25,25,38,38,-3,3,'#b03a4a');
  cong2.hop(-10,10,34,37,4,4,'#f2c67a');
  cong2.hop(-29,29,38,39,-6,6,'#33404f');
  cong2.hop(-28,28,40,40,-6,6,'#33404f');
  cong2.hop(-26,26,40,41,-4,4,'#33404f');
  cong2.hop(-24,24,42,42,-4,4,'#33404f');
  cong2.hop(-22,22,42,43,-3,3,'#33404f');
  {const m=cong2.ra({s:2});m.position.copy(nh([0,0,-58]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-13,13,0,36,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-13,-13,0,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(13,13,0,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-12,12,36,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha3.hop(-15,15,36,36,-8,8,'#33404f');
  nha3.hop(-14,14,38,38,-6,6,'#33404f');
  nha3.hop(-12,12,39,40,-4,4,'#33404f');
  nha3.hop(-10,10,40,41,-3,3,'#33404f');
  nha3.hop(-10,-6,8,14,6,6,'#f4ead2');
  nha3.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha3.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha3.hop(0,6,8,14,6,6,'#f4ead2');
  nha3.hop(1,5,8,14,7,7,'#7fc4e8');
  nha3.hop(3,3,8,14,8,8,'#f4ead2');
  nha3.hop(-10,-6,23,30,6,6,'#f4ead2');
  nha3.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha3.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha3.hop(0,6,23,30,6,6,'#f4ead2');
  nha3.hop(1,5,24,29,7,7,'#7fc4e8');
  nha3.hop(3,3,24,29,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([-76,0,-50]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-13,13,0,36,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-13,-13,0,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(13,13,0,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-12,12,36,36,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-15,15,36,36,-8,8,'#8e2434');
  nha4.hop(-14,14,38,38,-6,6,'#8e2434');
  nha4.hop(-12,12,39,40,-4,4,'#8e2434');
  nha4.hop(-10,10,40,41,-3,3,'#8e2434');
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
  {const m=nha4.ra({s:2});m.position.copy(nh([78,0,-50]).position);G.add(m);}
  const trong5=new K();
  {const rxF=19,rzF=19;for(let y=8;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%8===0)?'#f2c67a':'#b03a4a')(x,y,z);if(cc!==undefined&&cc!==null)trong5.set(x,y,z,cc);}}}
  {const rxF=18,rzF=18;for(let y=32;y<=33;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f4ead2';if(cc!==undefined&&cc!==null)trong5.set(x,y,z,cc);}}}
  trong5.hop(-17,-15,0,7,-17,-15,'#6e4525');
  trong5.hop(-17,-15,0,7,15,17,'#6e4525');
  trong5.hop(15,17,0,7,-17,-15,'#6e4525');
  trong5.hop(15,17,0,7,15,17,'#6e4525');
  {const m=trong5.ra();m.position.copy(nh([-58,0,-18]).position);G.add(m);}
  const trong6=new K();
  {const rxF=19,rzF=19;for(let y=8;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%8===0)?'#f2c67a':'#159a97')(x,y,z);if(cc!==undefined&&cc!==null)trong6.set(x,y,z,cc);}}}
  {const rxF=18,rzF=18;for(let y=32;y<=33;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f4ead2';if(cc!==undefined&&cc!==null)trong6.set(x,y,z,cc);}}}
  trong6.hop(-17,-15,0,7,-17,-15,'#6e4525');
  trong6.hop(-17,-15,0,7,15,17,'#6e4525');
  trong6.hop(15,17,0,7,-17,-15,'#6e4525');
  trong6.hop(15,17,0,7,15,17,'#6e4525');
  {const m=trong6.ra();m.position.copy(nh([60,0,-18]).position);G.add(m);}
  const cay7=new K();
  cay7.cot(0,33,2.7,2.7,'#6e4525',3.4,0,0);
  cay7.cot(22,39,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-47)*.62,rzF=y=>11-Math.abs(y-47)*.62;for(let y=42;y<=52;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(52,52,y=>11-Math.abs(y-47)*.62,y=>11-Math.abs(y-47)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-40)*.62,rzF=y=>7.5-Math.abs(y-40)*.62;for(let y=37.0;y<=43.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(43.0,43.0,y=>7.5-Math.abs(y-40)*.62,y=>7.5-Math.abs(y-40)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-41)*.62,rzF=y=>7.5-Math.abs(y-41)*.62;for(let y=38.0;y<=44.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(44.0,44.0,y=>7.5-Math.abs(y-41)*.62,y=>7.5-Math.abs(y-41)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-54)*.62,rzF=y=>7.5-Math.abs(y-54)*.62;for(let y=51.0;y<=57.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(57.0,57.0,y=>7.5-Math.abs(y-54)*.62,y=>7.5-Math.abs(y-54)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f7a3a',2.6,0,0);
  {const m=cay7.ra();m.position.copy(nh([-94,0,6]).position);G.add(m);}
  const cay8=new K();
  cay8.cot(0,31,2.7,2.7,'#6e4525',3.4,0,0);
  cay8.cot(20,37,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-45)*.62,rzF=y=>11-Math.abs(y-45)*.62;for(let y=40;y<=50;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(50,50,y=>11-Math.abs(y-45)*.62,y=>11-Math.abs(y-45)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-52)*.62,rzF=y=>7.5-Math.abs(y-52)*.62;for(let y=49.0;y<=55.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(55.0,55.0,y=>7.5-Math.abs(y-52)*.62,y=>7.5-Math.abs(y-52)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay8.ra();m.position.copy(nh([96,0,8]).position);G.add(m);}
  const chieu9=new K();
  chieu9.hop(-30,30,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#f2d8a0':'#e3c184');
  chieu9.hop(-30,30,2,2,-20,-17,'#c93a2a');
  chieu9.hop(-30,30,2,2,17,20,'#c93a2a');
  {const m=chieu9.ra();m.position.copy(nh([-52,0,22]).position);G.add(m);}
  const chieu10=new K();
  chieu10.hop(-30,30,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#f2d8a0':'#e3c184');
  chieu10.hop(-30,30,2,2,-20,-17,'#159a97');
  chieu10.hop(-30,30,2,2,17,20,'#159a97');
  {const m=chieu10.ra();m.position.copy(nh([56,0,24]).position);G.add(m);}
  const rao11=new K();
  for(let i=-75;i<=75;i+=12){ rao11.hop(i,i+1,0,24,-1,0,'#8a5a34');rao11.hop(i,i+1,25,27,-1,0,'#a56b3e');}
  rao11.hop(-75,75,8,10,-2,-2,'#8a5a34');
  rao11.hop(-75,75,18,20,-2,-2,'#8a5a34');
  {const m=rao11.ra();m.position.copy(nh([0,0,44]).position);G.add(m);}
  const long12=new K();
  for(let i=-60;i<=60;i++){const yy=78-Math.round(8*(1-Math.pow(i/60,2)));long12.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-50+t*16,cy=78-Math.round(8*(1-Math.pow((cx)/60,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long12.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long12.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long12.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long12.ra();m.position.copy(nh([0,0,-24]).position);G.add(m);}
  return G;}};
