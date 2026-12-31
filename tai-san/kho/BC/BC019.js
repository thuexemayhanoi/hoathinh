// phố đi bộ: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC019',ten:'phố đi bộ',
 cho:{thuHa:[-16,10],vaiPhu:[22,12]},
 may:[{ten:'toan canh',cam:[0,54,234],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-94,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[96,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-56,56,-1,-1,-32,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#c8b8a0':((x+z+90)%13===0?'#e0d0b4':'#c8b8a0'));
  nen1.hop(-56,56,-1,0,19,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#8d99a5':((x+z+90)%13===0?'#f4ead2':'#8d99a5'));
  nen1.hop(-56,56,0,0,18,18,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nha2=new K();
  nha2.hop(-14,14,0,42,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-14,-14,0,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(14,14,0,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-13,13,42,42,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha2.hop(-16,16,42,42,-8,8,'#b03a4a');
  nha2.hop(-14,14,44,44,-6,6,'#b03a4a');
  nha2.hop(-12,12,45,46,-4,4,'#b03a4a');
  nha2.hop(-11,11,46,47,-3,3,'#b03a4a');
  nha2.hop(-11,-6,8,14,6,6,'#f4ead2');
  nha2.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha2.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha2.hop(0,5,8,14,6,6,'#f4ead2');
  nha2.hop(0,4,8,14,7,7,'#7fc4e8');
  nha2.hop(2,2,8,14,8,8,'#f4ead2');
  nha2.hop(-11,-6,23,30,6,6,'#f4ead2');
  nha2.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha2.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha2.hop(0,5,23,30,6,6,'#f4ead2');
  nha2.hop(0,4,24,29,7,7,'#7fc4e8');
  nha2.hop(2,2,24,29,8,8,'#f4ead2');
  nha2.hop(-4,4,0,13,6,7,'#6e4525');
  nha2.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha2.ra({s:2});m.position.copy(nh([-74,0,-46]).position);G.add(m);}
  const nha3=new K();
  nha3.hop(-14,14,0,48,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-14,-14,0,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(14,14,0,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-13,13,48,48,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha3.hop(-16,16,48,48,-8,8,'#7a4a26');
  nha3.hop(-15,15,50,50,-6,6,'#7a4a26');
  nha3.hop(-14,14,51,52,-4,4,'#7a4a26');
  nha3.hop(-12,12,52,53,-3,3,'#7a4a26');
  nha3.hop(-12,-7,8,14,6,6,'#f4ead2');
  nha3.hop(-12,-8,8,14,7,7,'#7fc4e8');
  nha3.hop(-10,-10,8,14,8,8,'#f4ead2');
  nha3.hop(-1,4,8,14,6,6,'#f4ead2');
  nha3.hop(0,4,8,14,7,7,'#7fc4e8');
  nha3.hop(2,2,8,14,8,8,'#f4ead2');
  nha3.hop(-12,-7,23,30,6,6,'#f4ead2');
  nha3.hop(-12,-8,24,29,7,7,'#7fc4e8');
  nha3.hop(-10,-10,24,29,8,8,'#f4ead2');
  nha3.hop(-1,4,23,30,6,6,'#f4ead2');
  nha3.hop(0,4,24,29,7,7,'#7fc4e8');
  nha3.hop(2,2,24,29,8,8,'#f4ead2');
  nha3.hop(-12,-7,38,44,6,6,'#f4ead2');
  nha3.hop(-12,-8,38,44,7,7,'#7fc4e8');
  nha3.hop(-10,-10,38,44,8,8,'#f4ead2');
  nha3.hop(-1,4,38,44,6,6,'#f4ead2');
  nha3.hop(0,4,38,44,7,7,'#7fc4e8');
  nha3.hop(2,2,38,44,8,8,'#f4ead2');
  nha3.hop(-4,4,0,13,6,7,'#6e4525');
  nha3.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha3.ra({s:2});m.position.copy(nh([-12,0,-52]).position);G.add(m);}
  const nha4=new K();
  nha4.hop(-14,14,0,45,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-14,-14,0,45,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(14,14,0,45,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-13,13,45,45,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2dfbc');
  nha4.hop(-16,16,45,46,-8,8,'#33404f');
  nha4.hop(-14,14,46,47,-6,6,'#33404f');
  nha4.hop(-13,13,48,48,-4,4,'#33404f');
  nha4.hop(-12,12,50,50,-3,3,'#33404f');
  nha4.hop(-12,-6,8,14,6,6,'#f4ead2');
  nha4.hop(-11,-7,8,14,7,7,'#7fc4e8');
  nha4.hop(-9,-9,8,14,8,8,'#f4ead2');
  nha4.hop(0,4,8,14,6,6,'#f4ead2');
  nha4.hop(0,4,8,14,7,7,'#7fc4e8');
  nha4.hop(2,2,8,14,8,8,'#f4ead2');
  nha4.hop(-12,-6,23,30,6,6,'#f4ead2');
  nha4.hop(-11,-7,24,29,7,7,'#7fc4e8');
  nha4.hop(-9,-9,24,29,8,8,'#f4ead2');
  nha4.hop(0,4,23,30,6,6,'#f4ead2');
  nha4.hop(0,4,24,29,7,7,'#7fc4e8');
  nha4.hop(2,2,24,29,8,8,'#f4ead2');
  nha4.hop(-12,-6,38,44,6,6,'#f4ead2');
  nha4.hop(-11,-7,38,44,7,7,'#7fc4e8');
  nha4.hop(-9,-9,38,44,8,8,'#f4ead2');
  nha4.hop(0,4,38,44,6,6,'#f4ead2');
  nha4.hop(0,4,38,44,7,7,'#7fc4e8');
  nha4.hop(2,2,38,44,8,8,'#f4ead2');
  nha4.hop(-4,4,0,13,6,7,'#6e4525');
  nha4.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha4.ra({s:2});m.position.copy(nh([52,0,-50]).position);G.add(m);}
  const sap5=new K();
  sap5.hop(-14,14,0,11,6,6,'#a56b3e');
  sap5.hop(-14,-14,0,11,-5,5,'#a56b3e');
  sap5.hop(14,14,0,11,-5,5,'#a56b3e');
  sap5.hop(-13,13,11,11,-5,5,'#a56b3e');
  sap5.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap5.hop(-14,-13,13,29,-6,-6,'#6e4525');
  sap5.hop(-14,-13,13,26,6,6,'#6e4525');
  sap5.hop(12,13,13,29,-6,-6,'#6e4525');
  sap5.hop(12,13,13,26,6,6,'#6e4525');
  sap5.hop(-16,16,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#c93a2a':'#f4ead2');
  sap5.hop(-16,16,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#c93a2a');
  sap5.cot(13,15,2.2,2.2,'#f2621b',2.8,-10,-3);
  sap5.cot(16,18,1.7,1.7,'#f2b83a',2.8,-10,2);
  sap5.cot(13,15,2.2,2.2,'#f2b83a',2.8,-7,-3);
  sap5.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-7,2);
  sap5.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-4,-3);
  sap5.cot(16,18,1.7,1.7,'#d94f7a',2.8,-4,2);
  sap5.cot(13,15,2.2,2.2,'#d94f7a',2.8,-1,-3);
  sap5.cot(16,18,1.7,1.7,'#f2621b',2.8,-1,2);
  sap5.cot(13,15,2.2,2.2,'#f2621b',2.8,2,-3);
  sap5.cot(16,18,1.7,1.7,'#f2b83a',2.8,2,2);
  sap5.cot(13,15,2.2,2.2,'#f2b83a',2.8,5,-3);
  sap5.cot(16,18,1.7,1.7,'#3f9e4d',2.8,5,2);
  sap5.cot(13,15,2.2,2.2,'#3f9e4d',2.8,8,-3);
  sap5.cot(16,18,1.7,1.7,'#d94f7a',2.8,8,2);
  {const m=sap5.ra({s:2});m.position.copy(nh([-62,0,6]).position);G.add(m);}
  const sap6=new K();
  sap6.hop(-14,14,0,11,6,6,'#a56b3e');
  sap6.hop(-14,-14,0,11,-5,5,'#a56b3e');
  sap6.hop(14,14,0,11,-5,5,'#a56b3e');
  sap6.hop(-13,13,11,11,-5,5,'#a56b3e');
  sap6.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap6.hop(-14,-13,13,29,-6,-6,'#6e4525');
  sap6.hop(-14,-13,13,26,6,6,'#6e4525');
  sap6.hop(12,13,13,29,-6,-6,'#6e4525');
  sap6.hop(12,13,13,26,6,6,'#6e4525');
  sap6.hop(-16,16,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#f2621b':'#f4ead2');
  sap6.hop(-16,16,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#f2621b');
  sap6.cot(13,15,2.2,2.2,'#f2621b',2.8,-10,-3);
  sap6.cot(16,18,1.7,1.7,'#f2b83a',2.8,-10,2);
  sap6.cot(13,15,2.2,2.2,'#f2b83a',2.8,-7,-3);
  sap6.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-7,2);
  sap6.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-4,-3);
  sap6.cot(16,18,1.7,1.7,'#d94f7a',2.8,-4,2);
  sap6.cot(13,15,2.2,2.2,'#d94f7a',2.8,-1,-3);
  sap6.cot(16,18,1.7,1.7,'#f2621b',2.8,-1,2);
  sap6.cot(13,15,2.2,2.2,'#f2621b',2.8,2,-3);
  sap6.cot(16,18,1.7,1.7,'#f2b83a',2.8,2,2);
  sap6.cot(13,15,2.2,2.2,'#f2b83a',2.8,5,-3);
  sap6.cot(16,18,1.7,1.7,'#3f9e4d',2.8,5,2);
  sap6.cot(13,15,2.2,2.2,'#3f9e4d',2.8,8,-3);
  sap6.cot(16,18,1.7,1.7,'#d94f7a',2.8,8,2);
  {const m=sap6.ra({s:2});m.position.copy(nh([66,0,8]).position);G.add(m);}
  const long7=new K();
  for(let i=-70;i<=70;i++){const yy=70-Math.round(8*(1-Math.pow(i/70,2)));long7.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-60+t*20,cy=70-Math.round(8*(1-Math.pow((cx)/70,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long7.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long7.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long7.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long7.ra();m.position.copy(nh([0,0,-16]).position);G.add(m);}
  const co8=new K();
  for(let i=-65;i<=65;i++){const yy=66-Math.round(10*(1-Math.pow(i/65,2)));co8.set(i,yy,0,'#5a4632');if(i%12===0)for(let j=1;j<9;j++)for(let k=-3;k<=3-Math.floor(j/3);k++)co8.set(i+k,yy-j,0,['#c93a2a','#f2b83a','#159a97','#2e6fb7','#d94f7a'][Math.abs(i/12)%5]);}
  {const m=co8.ra();m.position.copy(nh([0,0,22]).position);G.add(m);}
  const gheda9=new K();
  gheda9.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda9.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda9.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda9.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda9.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda9.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda9.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda9.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda9.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda9.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda9.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda9.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda9.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda9.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda9.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda9.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda9.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda9.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda9.ra();m.position.copy(nh([-34,0,30]).position);G.add(m);}
  const gheda10=new K();
  gheda10.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda10.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda10.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda10.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda10.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda10.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda10.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda10.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda10.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda10.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda10.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda10.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda10.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda10.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda10.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda10.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda10.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda10.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda10.ra();m.position.copy(nh([40,0,32]).position);G.add(m);}
  const cay11=new K();
  cay11.cot(0,31,2.7,2.7,'#6e4525',3.4,0,0);
  cay11.cot(20,37,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-45)*.62,rzF=y=>11-Math.abs(y-45)*.62;for(let y=40;y<=50;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(50,50,y=>11-Math.abs(y-45)*.62,y=>11-Math.abs(y-45)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-52)*.62,rzF=y=>7.5-Math.abs(y-52)*.62;for(let y=49.0;y<=55.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(55.0,55.0,y=>7.5-Math.abs(y-52)*.62,y=>7.5-Math.abs(y-52)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay11.ra();m.position.copy(nh([-98,0,-2]).position);G.add(m);}
  const cay12=new K();
  cay12.cot(0,29,2.7,2.7,'#6e4525',3.4,0,0);
  cay12.cot(19,35,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-43)*.62,rzF=y=>11-Math.abs(y-43)*.62;for(let y=38;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(48,48,y=>11-Math.abs(y-43)*.62,y=>11-Math.abs(y-43)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-50)*.62,rzF=y=>7.5-Math.abs(y-50)*.62;for(let y=47.0;y<=53.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(53.0,53.0,y=>7.5-Math.abs(y-50)*.62,y=>7.5-Math.abs(y-50)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay12.ra();m.position.copy(nh([100,0,0]).position);G.add(m);}
  const xedap13=new K();
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap13.set(-22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap13.cot(10,14,2.2,1.6,'#c8d0d4',2.6,-22,0);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;xedap13.set(22+Math.round(Math.cos(a)*11),12+Math.round(Math.sin(a)*11),0,'#26303c');}
  xedap13.cot(10,14,2.2,1.6,'#c8d0d4',2.6,22,0);
  xedap13.hop(-20,18,24,26,-1,1,'#c93a2a');
  xedap13.hop(-8,16,13,15,-1,1,'#c93a2a');
  xedap13.hop(-16,-6,28,30,-4,4,'#5a3a26');
  xedap13.hop(20,24,30,32,-10,10,'#26303c');
  {const m=xedap13.ra();m.position.copy(nh([-90,0,34]).position);G.add(m);}
  const thung14=new K();
  thung14.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.cot(15,18,5.6,5.6,'#f2b83a',2.8,-10,0);
  thung14.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.cot(15,18,5.6,5.6,'#f2b83a',2.8,10,0);
  thung14.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung14.cot(31,34,5.6,5.6,'#f2b83a',2.8,-10,0);
  {const m=thung14.ra();m.position.copy(nh([88,0,36]).position);G.add(m);}
  return G;}};
