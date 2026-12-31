// bờ biển đêm: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC085',ten:'bờ biển đêm',
 cho:{thuHa:[-16,18],vaiPhu:[24,20]},
 may:[{ten:'toan canh',cam:[0,54,234],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-94,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[96,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-56,56,-1,-1,-36,30,(x,y,z)=>(x*3+z*5+90)%11===0?'#f4e6c4':'#e8d8ae');
  nen1.hop(-56,56,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#d8c498':((x+z+90)%13===0?'#f4ead2':'#d8c498'));
  nen1.hop(-56,56,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const be2=new K();
  be2.hop(-42,42,0,2,11,11,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#7fb8e8':'#1e4a7a');
  be2.hop(-42,-42,0,2,-10,10,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#7fb8e8':'#1e4a7a');
  be2.hop(42,42,0,2,-10,10,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#7fb8e8':'#1e4a7a');
  be2.hop(-41,41,2,2,-10,10,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#7fb8e8':'#1e4a7a');
  {const m=be2.ra({s:2});m.position.copy(nh([0,0,-52]).position);G.add(m);}
  const thuyen3=new K();
  thuyen3.hop(-33,33,0,0,12,13,'#8a5a34');
  thuyen3.hop(-33,33,0,0,-13,-12,'#8a5a34');
  thuyen3.hop(-33,-32,0,0,-13,13,'#8a5a34');
  thuyen3.hop(32,33,0,0,-13,13,'#8a5a34');
  thuyen3.hop(-32,32,1,1,12,13,'#8a5a34');
  thuyen3.hop(-32,32,1,1,-13,-12,'#8a5a34');
  thuyen3.hop(-32,-31,1,1,-13,13,'#8a5a34');
  thuyen3.hop(31,32,1,1,-13,13,'#8a5a34');
  thuyen3.hop(-31,31,2,2,11,12,'#8a5a34');
  thuyen3.hop(-31,31,2,2,-12,-11,'#8a5a34');
  thuyen3.hop(-31,-30,2,2,-12,12,'#8a5a34');
  thuyen3.hop(30,31,2,2,-12,12,'#8a5a34');
  thuyen3.hop(-30,30,3,3,10,11,'#8a5a34');
  thuyen3.hop(-30,30,3,3,-11,-10,'#8a5a34');
  thuyen3.hop(-30,-29,3,3,-11,11,'#8a5a34');
  thuyen3.hop(29,30,3,3,-11,11,'#8a5a34');
  thuyen3.hop(-29,29,4,4,10,11,'#8a5a34');
  thuyen3.hop(-29,29,4,4,-11,-10,'#8a5a34');
  thuyen3.hop(-29,-28,4,4,-11,11,'#8a5a34');
  thuyen3.hop(28,29,4,4,-11,11,'#8a5a34');
  thuyen3.hop(-27,27,5,5,10,11,'#8a5a34');
  thuyen3.hop(-27,27,5,5,-11,-10,'#8a5a34');
  thuyen3.hop(-27,-26,5,5,-11,11,'#8a5a34');
  thuyen3.hop(26,27,5,5,-11,11,'#8a5a34');
  thuyen3.hop(-26,26,6,6,9,10,'#8a5a34');
  thuyen3.hop(-26,26,6,6,-10,-9,'#8a5a34');
  thuyen3.hop(-26,-25,6,6,-10,10,'#8a5a34');
  thuyen3.hop(25,26,6,6,-10,10,'#8a5a34');
  thuyen3.hop(-25,25,7,7,8,9,'#8a5a34');
  thuyen3.hop(-25,25,7,7,-9,-8,'#8a5a34');
  thuyen3.hop(-25,-24,7,7,-9,9,'#8a5a34');
  thuyen3.hop(24,25,7,7,-9,9,'#8a5a34');
  thuyen3.hop(-24,24,8,8,8,9,'#8a5a34');
  thuyen3.hop(-24,24,8,8,-9,-8,'#8a5a34');
  thuyen3.hop(-24,-23,8,8,-9,9,'#8a5a34');
  thuyen3.hop(23,24,8,8,-9,9,'#8a5a34');
  thuyen3.hop(-23,23,9,9,8,9,'#c93a2a');
  thuyen3.hop(-23,23,9,9,-9,-8,'#c93a2a');
  thuyen3.hop(-23,-22,9,9,-9,9,'#c93a2a');
  thuyen3.hop(22,23,9,9,-9,9,'#c93a2a');
  thuyen3.hop(-22,22,10,10,7,8,'#c93a2a');
  thuyen3.hop(-22,22,10,10,-8,-7,'#c93a2a');
  thuyen3.hop(-22,-21,10,10,-8,8,'#c93a2a');
  thuyen3.hop(21,22,10,10,-8,8,'#c93a2a');
  thuyen3.hop(-21,21,11,11,6,7,'#c93a2a');
  thuyen3.hop(-21,21,11,11,-7,-6,'#c93a2a');
  thuyen3.hop(-21,-20,11,11,-7,7,'#c93a2a');
  thuyen3.hop(20,21,11,11,-7,7,'#c93a2a');
  thuyen3.hop(-1,1,12,58,0,0,'#6e4525');
  for(let j=0;j<36;j++){const ww=Math.round(24*(1-j/38));thuyen3.hop(3,3+ww,18+j,18+j,0,0,(j%9===0)?'#f2b83a':'#f4ead2');}
  {const m=thuyen3.ra();m.position.copy(nh([-58,0,-48]).position);G.add(m);}
  const thuyen4=new K();
  thuyen4.hop(-27,27,0,0,12,13,'#6e4a2e');
  thuyen4.hop(-27,27,0,0,-13,-12,'#6e4a2e');
  thuyen4.hop(-27,-26,0,0,-13,13,'#6e4a2e');
  thuyen4.hop(26,27,0,0,-13,13,'#6e4a2e');
  thuyen4.hop(-26,26,1,1,12,13,'#6e4a2e');
  thuyen4.hop(-26,26,1,1,-13,-12,'#6e4a2e');
  thuyen4.hop(-26,-25,1,1,-13,13,'#6e4a2e');
  thuyen4.hop(25,26,1,1,-13,13,'#6e4a2e');
  thuyen4.hop(-25,25,2,2,11,12,'#6e4a2e');
  thuyen4.hop(-25,25,2,2,-12,-11,'#6e4a2e');
  thuyen4.hop(-25,-24,2,2,-12,12,'#6e4a2e');
  thuyen4.hop(24,25,2,2,-12,12,'#6e4a2e');
  thuyen4.hop(-24,24,3,3,10,11,'#6e4a2e');
  thuyen4.hop(-24,24,3,3,-11,-10,'#6e4a2e');
  thuyen4.hop(-24,-23,3,3,-11,11,'#6e4a2e');
  thuyen4.hop(23,24,3,3,-11,11,'#6e4a2e');
  thuyen4.hop(-23,23,4,4,10,11,'#6e4a2e');
  thuyen4.hop(-23,23,4,4,-11,-10,'#6e4a2e');
  thuyen4.hop(-23,-22,4,4,-11,11,'#6e4a2e');
  thuyen4.hop(22,23,4,4,-11,11,'#6e4a2e');
  thuyen4.hop(-21,21,5,5,10,11,'#6e4a2e');
  thuyen4.hop(-21,21,5,5,-11,-10,'#6e4a2e');
  thuyen4.hop(-21,-20,5,5,-11,11,'#6e4a2e');
  thuyen4.hop(20,21,5,5,-11,11,'#6e4a2e');
  thuyen4.hop(-20,20,6,6,9,10,'#6e4a2e');
  thuyen4.hop(-20,20,6,6,-10,-9,'#6e4a2e');
  thuyen4.hop(-20,-19,6,6,-10,10,'#6e4a2e');
  thuyen4.hop(19,20,6,6,-10,10,'#6e4a2e');
  thuyen4.hop(-19,19,7,7,8,9,'#6e4a2e');
  thuyen4.hop(-19,19,7,7,-9,-8,'#6e4a2e');
  thuyen4.hop(-19,-18,7,7,-9,9,'#6e4a2e');
  thuyen4.hop(18,19,7,7,-9,9,'#6e4a2e');
  thuyen4.hop(-18,18,8,8,8,9,'#6e4a2e');
  thuyen4.hop(-18,18,8,8,-9,-8,'#6e4a2e');
  thuyen4.hop(-18,-17,8,8,-9,9,'#6e4a2e');
  thuyen4.hop(17,18,8,8,-9,9,'#6e4a2e');
  thuyen4.hop(-17,17,9,9,8,9,'#c93a2a');
  thuyen4.hop(-17,17,9,9,-9,-8,'#c93a2a');
  thuyen4.hop(-17,-16,9,9,-9,9,'#c93a2a');
  thuyen4.hop(16,17,9,9,-9,9,'#c93a2a');
  thuyen4.hop(-16,16,10,10,7,8,'#c93a2a');
  thuyen4.hop(-16,16,10,10,-8,-7,'#c93a2a');
  thuyen4.hop(-16,-15,10,10,-8,8,'#c93a2a');
  thuyen4.hop(15,16,10,10,-8,8,'#c93a2a');
  thuyen4.hop(-15,15,11,11,6,7,'#c93a2a');
  thuyen4.hop(-15,15,11,11,-7,-6,'#c93a2a');
  thuyen4.hop(-15,-14,11,11,-7,7,'#c93a2a');
  thuyen4.hop(14,15,11,11,-7,7,'#c93a2a');
  thuyen4.hop(-1,1,12,58,0,0,'#6e4525');
  for(let j=0;j<36;j++){const ww=Math.round(24*(1-j/38));thuyen4.hop(3,3+ww,18+j,18+j,0,0,(j%9===0)?'#f2b83a':'#ffe2b0');}
  {const m=thuyen4.ra();m.position.copy(nh([64,0,-44]).position);G.add(m);}
  const troi5=new K();
  troi5.cot(85,111,yy=>Math.sqrt(Math.max(1,169-(yy-98)*(yy-98))),2.4,'#f4f0dc',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=16;d<24;d+=2)troi5.set(Math.round(Math.cos(a)*d),98+Math.round(Math.sin(a)*d),0,'#c8d4ec');}
  {const m=troi5.ra();m.position.copy(nh([66,0,-66]).position);G.add(m);}
  const may6=new K();
  {const rxF=yy=>11-Math.abs(yy-89)*.55,rzF=yy=>7.92-Math.abs(yy-89)*.4;for(let y=84;y<=95;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-17+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33456e';if(cc!==undefined&&cc!==null)may6.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-91)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-91)*.4;for(let y=84;y<=99;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33456e';if(cc!==undefined&&cc!==null)may6.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-89)*.55,rzF=yy=>7.92-Math.abs(yy-89)*.4;for(let y=84;y<=95;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33456e';if(cc!==undefined&&cc!==null)may6.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-90)*.55,rzF=yy=>8.64-Math.abs(yy-90)*.4;for(let y=84;y<=96;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33456e';if(cc!==undefined&&cc!==null)may6.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-90)*.55,rzF=yy=>8.64-Math.abs(yy-90)*.4;for(let y=84;y<=96;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#33456e';if(cc!==undefined&&cc!==null)may6.set(x,y,z,cc);}}}
  {const m=may6.ra();m.position.copy(nh([-60,0,-58]).position);G.add(m);}
  const may7=new K();
  {const rxF=yy=>11-Math.abs(yy-107)*.55,rzF=yy=>7.92-Math.abs(yy-107)*.4;for(let y=102;y<=113;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-14+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2c3c62';if(cc!==undefined&&cc!==null)may7.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-109)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-109)*.4;for(let y=102;y<=117;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2c3c62';if(cc!==undefined&&cc!==null)may7.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-107)*.55,rzF=yy=>7.92-Math.abs(yy-107)*.4;for(let y=102;y<=113;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=14+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2c3c62';if(cc!==undefined&&cc!==null)may7.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-108)*.55,rzF=yy=>8.64-Math.abs(yy-108)*.4;for(let y=102;y<=114;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-7+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2c3c62';if(cc!==undefined&&cc!==null)may7.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-108)*.55,rzF=yy=>8.64-Math.abs(yy-108)*.4;for(let y=102;y<=114;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2c3c62';if(cc!==undefined&&cc!==null)may7.set(x,y,z,cc);}}}
  {const m=may7.ra();m.position.copy(nh([8,0,-64]).position);G.add(m);}
  const cay8=new K();
  cay8.cot(0,31,2.7,2.7,'#6e4525',3.4,0,0);
  cay8.cot(20,37,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-45)*.62,rzF=y=>11-Math.abs(y-45)*.62;for(let y=40;y<=50;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(50,50,y=>11-Math.abs(y-45)*.62,y=>11-Math.abs(y-45)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-52)*.62,rzF=y=>7.5-Math.abs(y-52)*.62;for(let y=49.0;y<=55.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(55.0,55.0,y=>7.5-Math.abs(y-52)*.62,y=>7.5-Math.abs(y-52)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#3f8c5e':'#2e6e4a',2.6,0,0);
  {const m=cay8.ra();m.position.copy(nh([-92,0,-6]).position);G.add(m);}
  const cay9=new K();
  cay9.cot(0,29,2.7,2.7,'#6e4525',3.4,0,0);
  cay9.cot(19,35,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-43)*.62,rzF=y=>11-Math.abs(y-43)*.62;for(let y=38;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(48,48,y=>11-Math.abs(y-43)*.62,y=>11-Math.abs(y-43)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-50)*.62,rzF=y=>7.5-Math.abs(y-50)*.62;for(let y=47.0;y<=53.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(53.0,53.0,y=>7.5-Math.abs(y-50)*.62,y=>7.5-Math.abs(y-50)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#2e6e4a',2.6,0,0);
  {const m=cay9.ra();m.position.copy(nh([96,0,-2]).position);G.add(m);}
  const den10=new K();
  den10.cot(0,4,5,5,'#33404f',3.4,0,0);
  den10.cot(5,48,1.7,1.7,'#33404f',3,0,0);
  den10.cot(49,56,y=>5.2-(y-49)*.34,y=>5.2-(y-49)*.34,'#ffe6a3',3,0,0);
  den10.cot(57,59,3.4,3.4,'#33404f',3,0,0);
  {const m=den10.ra();m.position.copy(nh([-52,0,30]).position);G.add(m);}
  const den11=new K();
  den11.cot(0,4,5,5,'#33404f',3.4,0,0);
  den11.cot(5,48,1.7,1.7,'#33404f',3,0,0);
  den11.cot(49,56,y=>5.2-(y-49)*.34,y=>5.2-(y-49)*.34,'#ffe6a3',3,0,0);
  den11.cot(57,59,3.4,3.4,'#33404f',3,0,0);
  {const m=den11.ra();m.position.copy(nh([56,0,32]).position);G.add(m);}
  const da12=new K();
  {const rxF=y=>13-(y)*.42,rzF=y=>10.4-y*.3;for(let y=0;y<=13;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#4a5866':'#6e7a86')(x,y,z);if(cc!==undefined&&cc!==null)da12.set(x,y,z,cc);}}}
  da12.cot(13,13,y=>13-(y)*.42,y=>10.4-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#4a5866':'#6e7a86',2.4,0,0);
  {const rxF=7.15,rzF=6.5;for(let y=0;y<=6;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=6+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#4a5866';if(cc!==undefined&&cc!==null)da12.set(x,y,z,cc);}}}
  da12.cot(6,6,7.15,6.5,'#4a5866',2.4,6,4);
  {const m=da12.ra();m.position.copy(nh([-80,0,28]).position);G.add(m);}
  const chieu13=new K();
  chieu13.hop(-26,26,0,1,-20,20,(i,j,k)=>Math.floor((k+90)/5)%2?'#d8c498':'#e3c184');
  chieu13.hop(-26,26,2,2,-20,-17,'#2e6fb7');
  chieu13.hop(-26,26,2,2,17,20,'#2e6fb7');
  {const m=chieu13.ra();m.position.copy(nh([60,0,40]).position);G.add(m);}
  return G;}};
