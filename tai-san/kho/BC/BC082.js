// chợ: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC082',ten:'chợ',
 cho:{thuHa:[-16,8],vaiPhu:[22,10]},
 may:[{ten:'toan canh',cam:[0,54,234],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-94,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[96,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-56,56,-1,-1,-32,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#c8b490':((x+z+90)%13===0?'#e0cda6':'#c8b490'));
  nen1.hop(-56,56,-1,0,19,28,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#9a8a76':((x+z+90)%13===0?'#f4ead2':'#9a8a76'));
  nen1.hop(-56,56,0,0,18,18,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const sap2=new K();
  sap2.hop(-15,15,0,11,6,6,'#a56b3e');
  sap2.hop(-15,-15,0,11,-5,5,'#a56b3e');
  sap2.hop(15,15,0,11,-5,5,'#a56b3e');
  sap2.hop(-14,14,11,11,-5,5,'#a56b3e');
  sap2.hop(-16,16,12,12,-7,7,'#c8a06a');
  sap2.hop(-15,-14,13,29,-6,-6,'#6e4525');
  sap2.hop(-15,-14,13,26,6,6,'#6e4525');
  sap2.hop(14,14,13,29,-6,-6,'#6e4525');
  sap2.hop(14,14,13,26,6,6,'#6e4525');
  sap2.hop(-17,17,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#c93a2a':'#f4ead2');
  sap2.hop(-17,17,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#c93a2a');
  sap2.cot(13,15,2.2,2.2,'#f2621b',2.8,-12,-3);
  sap2.cot(16,18,1.7,1.7,'#f2b83a',2.8,-12,2);
  sap2.cot(13,15,2.2,2.2,'#f2b83a',2.8,-8,-3);
  sap2.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-8,2);
  sap2.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-4,-3);
  sap2.cot(16,18,1.7,1.7,'#d94f7a',2.8,-4,2);
  sap2.cot(13,15,2.2,2.2,'#d94f7a',2.8,-1,-3);
  sap2.cot(16,18,1.7,1.7,'#f2621b',2.8,-1,2);
  sap2.cot(13,15,2.2,2.2,'#f2621b',2.8,2,-3);
  sap2.cot(16,18,1.7,1.7,'#f2b83a',2.8,2,2);
  sap2.cot(13,15,2.2,2.2,'#f2b83a',2.8,6,-3);
  sap2.cot(16,18,1.7,1.7,'#3f9e4d',2.8,6,2);
  sap2.cot(13,15,2.2,2.2,'#3f9e4d',2.8,10,-3);
  sap2.cot(16,18,1.7,1.7,'#d94f7a',2.8,10,2);
  {const m=sap2.ra({s:2});m.position.copy(nh([-66,0,-34]).position);G.add(m);}
  const sap3=new K();
  sap3.hop(-16,16,0,11,6,6,'#a56b3e');
  sap3.hop(-16,-16,0,11,-5,5,'#a56b3e');
  sap3.hop(16,16,0,11,-5,5,'#a56b3e');
  sap3.hop(-15,15,11,11,-5,5,'#a56b3e');
  sap3.hop(-17,17,12,12,-7,7,'#c8a06a');
  sap3.hop(-16,-16,13,29,-6,-6,'#6e4525');
  sap3.hop(-16,-16,13,26,6,6,'#6e4525');
  sap3.hop(15,16,13,29,-6,-6,'#6e4525');
  sap3.hop(15,16,13,26,6,6,'#6e4525');
  sap3.hop(-18,18,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#f2621b':'#f4ead2');
  sap3.hop(-18,18,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#f2621b');
  sap3.cot(13,15,2.2,2.2,'#3f9e4d',2.8,-12,-3);
  sap3.cot(16,18,1.7,1.7,'#a8d84a',2.8,-12,2);
  sap3.cot(13,15,2.2,2.2,'#a8d84a',2.8,-8,-3);
  sap3.cot(16,18,1.7,1.7,'#f2b83a',2.8,-8,2);
  sap3.cot(13,15,2.2,2.2,'#f2b83a',2.8,-4,-3);
  sap3.cot(16,18,1.7,1.7,'#e84a6e',2.8,-4,2);
  sap3.cot(13,15,2.2,2.2,'#e84a6e',2.8,0,-3);
  sap3.cot(16,18,1.7,1.7,'#3f9e4d',2.8,0,2);
  sap3.cot(13,15,2.2,2.2,'#3f9e4d',2.8,4,-3);
  sap3.cot(16,18,1.7,1.7,'#a8d84a',2.8,4,2);
  sap3.cot(13,15,2.2,2.2,'#a8d84a',2.8,8,-3);
  sap3.cot(16,18,1.7,1.7,'#f2b83a',2.8,8,2);
  sap3.cot(13,15,2.2,2.2,'#f2b83a',2.8,12,-3);
  sap3.cot(16,18,1.7,1.7,'#e84a6e',2.8,12,2);
  {const m=sap3.ra({s:2});m.position.copy(nh([0,0,-44]).position);G.add(m);}
  const sap4=new K();
  sap4.hop(-15,15,0,11,6,6,'#a56b3e');
  sap4.hop(-15,-15,0,11,-5,5,'#a56b3e');
  sap4.hop(15,15,0,11,-5,5,'#a56b3e');
  sap4.hop(-14,14,11,11,-5,5,'#a56b3e');
  sap4.hop(-16,16,12,12,-7,7,'#c8a06a');
  sap4.hop(-15,-14,13,29,-6,-6,'#6e4525');
  sap4.hop(-15,-14,13,26,6,6,'#6e4525');
  sap4.hop(14,14,13,29,-6,-6,'#6e4525');
  sap4.hop(14,14,13,26,6,6,'#6e4525');
  sap4.hop(-17,17,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#159a97':'#f4ead2');
  sap4.hop(-17,17,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#159a97');
  sap4.cot(13,15,2.2,2.2,'#f2b83a',2.8,-12,-3);
  sap4.cot(16,18,1.7,1.7,'#e84a1b',2.8,-12,2);
  sap4.cot(13,15,2.2,2.2,'#e84a1b',2.8,-8,-3);
  sap4.cot(16,18,1.7,1.7,'#7fc4e8',2.8,-8,2);
  sap4.cot(13,15,2.2,2.2,'#7fc4e8',2.8,-4,-3);
  sap4.cot(16,18,1.7,1.7,'#ffffff',2.8,-4,2);
  sap4.cot(13,15,2.2,2.2,'#ffffff',2.8,-1,-3);
  sap4.cot(16,18,1.7,1.7,'#f2b83a',2.8,-1,2);
  sap4.cot(13,15,2.2,2.2,'#f2b83a',2.8,2,-3);
  sap4.cot(16,18,1.7,1.7,'#e84a1b',2.8,2,2);
  sap4.cot(13,15,2.2,2.2,'#e84a1b',2.8,6,-3);
  sap4.cot(16,18,1.7,1.7,'#7fc4e8',2.8,6,2);
  sap4.cot(13,15,2.2,2.2,'#7fc4e8',2.8,10,-3);
  sap4.cot(16,18,1.7,1.7,'#ffffff',2.8,10,2);
  {const m=sap4.ra({s:2});m.position.copy(nh([68,0,-34]).position);G.add(m);}
  const sap5=new K();
  sap5.hop(-13,13,0,11,6,6,'#a56b3e');
  sap5.hop(-13,-13,0,11,-5,5,'#a56b3e');
  sap5.hop(13,13,0,11,-5,5,'#a56b3e');
  sap5.hop(-12,12,11,11,-5,5,'#a56b3e');
  sap5.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap5.hop(-13,-12,13,29,-6,-6,'#6e4525');
  sap5.hop(-13,-12,13,26,6,6,'#6e4525');
  sap5.hop(12,12,13,29,-6,-6,'#6e4525');
  sap5.hop(12,12,13,26,6,6,'#6e4525');
  sap5.hop(-15,15,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#f2b83a':'#f4ead2');
  sap5.hop(-15,15,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#f2b83a');
  sap5.cot(13,15,2.2,2.2,'#d94f7a',2.8,-10,-3);
  sap5.cot(16,18,1.7,1.7,'#ffffff',2.8,-10,2);
  sap5.cot(13,15,2.2,2.2,'#ffffff',2.8,-6,-3);
  sap5.cot(16,18,1.7,1.7,'#ffa02c',2.8,-6,2);
  sap5.cot(13,15,2.2,2.2,'#ffa02c',2.8,-4,-3);
  sap5.cot(16,18,1.7,1.7,'#3f9e4d',2.8,-4,2);
  sap5.cot(13,15,2.2,2.2,'#3f9e4d',2.8,0,-3);
  sap5.cot(16,18,1.7,1.7,'#d94f7a',2.8,0,2);
  sap5.cot(13,15,2.2,2.2,'#d94f7a',2.8,2,-3);
  sap5.cot(16,18,1.7,1.7,'#ffffff',2.8,2,2);
  sap5.cot(13,15,2.2,2.2,'#ffffff',2.8,6,-3);
  sap5.cot(16,18,1.7,1.7,'#ffa02c',2.8,6,2);
  sap5.cot(13,15,2.2,2.2,'#ffa02c',2.8,8,-3);
  sap5.cot(16,18,1.7,1.7,'#3f9e4d',2.8,8,2);
  {const m=sap5.ra({s:2});m.position.copy(nh([-72,0,22]).position);G.add(m);}
  const sap6=new K();
  sap6.hop(-13,13,0,11,6,6,'#a56b3e');
  sap6.hop(-13,-13,0,11,-5,5,'#a56b3e');
  sap6.hop(13,13,0,11,-5,5,'#a56b3e');
  sap6.hop(-12,12,11,11,-5,5,'#a56b3e');
  sap6.hop(-14,14,12,12,-7,7,'#c8a06a');
  sap6.hop(-13,-12,13,29,-6,-6,'#6e4525');
  sap6.hop(-13,-12,13,26,6,6,'#6e4525');
  sap6.hop(12,12,13,29,-6,-6,'#6e4525');
  sap6.hop(12,12,13,26,6,6,'#6e4525');
  sap6.hop(-15,15,29,30,-8,8,(i,j,k)=>Math.floor((i+90)/8)%2?'#7a4fa3':'#f4ead2');
  sap6.hop(-15,15,26,28,8,8,(i)=>Math.floor((i+90)/8)%2?'#f4ead2':'#7a4fa3');
  sap6.cot(13,15,2.2,2.2,'#b49ae8',2.8,-10,-3);
  sap6.cot(16,18,1.7,1.7,'#7fe8d8',2.8,-10,2);
  sap6.cot(13,15,2.2,2.2,'#7fe8d8',2.8,-6,-3);
  sap6.cot(16,18,1.7,1.7,'#f2c67a',2.8,-6,2);
  sap6.cot(13,15,2.2,2.2,'#f2c67a',2.8,-4,-3);
  sap6.cot(16,18,1.7,1.7,'#e84a6e',2.8,-4,2);
  sap6.cot(13,15,2.2,2.2,'#e84a6e',2.8,0,-3);
  sap6.cot(16,18,1.7,1.7,'#b49ae8',2.8,0,2);
  sap6.cot(13,15,2.2,2.2,'#b49ae8',2.8,2,-3);
  sap6.cot(16,18,1.7,1.7,'#7fe8d8',2.8,2,2);
  sap6.cot(13,15,2.2,2.2,'#7fe8d8',2.8,6,-3);
  sap6.cot(16,18,1.7,1.7,'#f2c67a',2.8,6,2);
  sap6.cot(13,15,2.2,2.2,'#f2c67a',2.8,8,-3);
  sap6.cot(16,18,1.7,1.7,'#e84a6e',2.8,8,2);
  {const m=sap6.ra({s:2});m.position.copy(nh([74,0,24]).position);G.add(m);}
  const thung7=new K();
  thung7.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.cot(15,18,5.6,5.6,'#f2621b',2.8,-10,0);
  thung7.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.cot(15,18,5.6,5.6,'#f2621b',2.8,10,0);
  thung7.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.cot(31,34,5.6,5.6,'#f2621b',2.8,-10,0);
  thung7.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung7.cot(31,34,5.6,5.6,'#f2621b',2.8,10,0);
  {const m=thung7.ra();m.position.copy(nh([-34,0,36]).position);G.add(m);}
  const thung8=new K();
  thung8.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.cot(15,18,5.6,5.6,'#3f9e4d',2.8,-10,0);
  thung8.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.cot(15,18,5.6,5.6,'#3f9e4d',2.8,10,0);
  thung8.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.cot(31,34,5.6,5.6,'#3f9e4d',2.8,-10,0);
  thung8.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#c8a06a');
  thung8.cot(31,34,5.6,5.6,'#3f9e4d',2.8,10,0);
  {const m=thung8.ra();m.position.copy(nh([38,0,38]).position);G.add(m);}
  const long9=new K();
  for(let i=-70;i<=70;i++){const yy=74-Math.round(8*(1-Math.pow(i/70,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-60+t*20,cy=74-Math.round(8*(1-Math.pow((cx)/70,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-12]).position);G.add(m);}
  const cay10=new K();
  cay10.cot(0,30,2.7,2.7,'#6e4525',3.4,0,0);
  cay10.cot(20,36,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-44)*.62,rzF=y=>11-Math.abs(y-44)*.62;for(let y=39;y<=49;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(49,49,y=>11-Math.abs(y-44)*.62,y=>11-Math.abs(y-44)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-51)*.62,rzF=y=>7.5-Math.abs(y-51)*.62;for(let y=48.0;y<=54.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay10.set(x,y,z,cc);}}}
  cay10.cot(54.0,54.0,y=>7.5-Math.abs(y-51)*.62,y=>7.5-Math.abs(y-51)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay10.ra();m.position.copy(nh([-102,0,-6]).position);G.add(m);}
  const cay11=new K();
  cay11.cot(0,28,2.7,2.7,'#6e4525',3.4,0,0);
  cay11.cot(18,34,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-42)*.62,rzF=y=>11-Math.abs(y-42)*.62;for(let y=37;y<=47;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(47,47,y=>11-Math.abs(y-42)*.62,y=>11-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-35)*.62,rzF=y=>7.5-Math.abs(y-35)*.62;for(let y=32.0;y<=38.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(38.0,38.0,y=>7.5-Math.abs(y-35)*.62,y=>7.5-Math.abs(y-35)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-49)*.62,rzF=y=>7.5-Math.abs(y-49)*.62;for(let y=46.0;y<=52.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(52.0,52.0,y=>7.5-Math.abs(y-49)*.62,y=>7.5-Math.abs(y-49)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay11.ra();m.position.copy(nh([104,0,-4]).position);G.add(m);}
  return G;}};
