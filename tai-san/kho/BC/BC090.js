// võ đài giữa hồ: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC090',ten:'võ đài giữa hồ',
 cho:{thuHa:[-16,16],vaiPhu:[24,18]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-36,30,(x,y,z)=>(Math.sin(x*.5)+Math.cos(z*.7))>1.2?'#7fd4f2':'#2e9fd8');
  nen1.hop(-54,54,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#2e8cc8':((x+z+90)%13===0?'#f4ead2':'#2e8cc8'));
  nen1.hop(-54,54,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const sk2=new K();
  sk2.hop(-26,26,0,6,14,14,'#8a5a34');
  sk2.hop(-26,-26,0,6,-13,13,'#8a5a34');
  sk2.hop(26,26,0,6,-13,13,'#8a5a34');
  sk2.hop(-25,25,6,6,-13,13,'#8a5a34');
  sk2.hop(-26,26,6,6,-14,14,(i,j,k)=>Math.floor((i+90)/10)%2?'#c98f63':'#8a5a34');
  sk2.hop(-26,26,6,8,13,14,'#f2c67a');
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,-22,14);
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,-14,14);
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,-6,14);
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,2,14);
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,10,14);
  sk2.cot(8,9,1.2,1.2,'#ffe6a3',2.6,18,14);
  {const m=sk2.ra({s:2});m.position.copy(nh([0,0,-30]).position);G.add(m);}
  const trong3=new K();
  {const rxF=17,rzF=17;for(let y=8;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%8===0)?'#f2c67a':'#b03a4a')(x,y,z);if(cc!==undefined&&cc!==null)trong3.set(x,y,z,cc);}}}
  {const rxF=16,rzF=16;for(let y=32;y<=33;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f4ead2';if(cc!==undefined&&cc!==null)trong3.set(x,y,z,cc);}}}
  trong3.hop(-15,-13,0,7,-15,-13,'#6e4525');
  trong3.hop(-15,-13,0,7,13,15,'#6e4525');
  trong3.hop(13,15,0,7,-15,-13,'#6e4525');
  trong3.hop(13,15,0,7,13,15,'#6e4525');
  {const m=trong3.ra();m.position.copy(nh([-72,0,-24]).position);G.add(m);}
  const trong4=new K();
  {const rxF=17,rzF=17;for(let y=8;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%8===0)?'#f2c67a':'#159a97')(x,y,z);if(cc!==undefined&&cc!==null)trong4.set(x,y,z,cc);}}}
  {const rxF=16,rzF=16;for(let y=32;y<=33;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f4ead2';if(cc!==undefined&&cc!==null)trong4.set(x,y,z,cc);}}}
  trong4.hop(-15,-13,0,7,-15,-13,'#6e4525');
  trong4.hop(-15,-13,0,7,13,15,'#6e4525');
  trong4.hop(13,15,0,7,-15,-13,'#6e4525');
  trong4.hop(13,15,0,7,13,15,'#6e4525');
  {const m=trong4.ra();m.position.copy(nh([74,0,-24]).position);G.add(m);}
  const thuyen5=new K();
  thuyen5.hop(-29,29,0,0,12,13,'#8a5a34');
  thuyen5.hop(-29,29,0,0,-13,-12,'#8a5a34');
  thuyen5.hop(-29,-28,0,0,-13,13,'#8a5a34');
  thuyen5.hop(28,29,0,0,-13,13,'#8a5a34');
  thuyen5.hop(-28,28,1,1,12,13,'#8a5a34');
  thuyen5.hop(-28,28,1,1,-13,-12,'#8a5a34');
  thuyen5.hop(-28,-27,1,1,-13,13,'#8a5a34');
  thuyen5.hop(27,28,1,1,-13,13,'#8a5a34');
  thuyen5.hop(-27,27,2,2,11,12,'#8a5a34');
  thuyen5.hop(-27,27,2,2,-12,-11,'#8a5a34');
  thuyen5.hop(-27,-26,2,2,-12,12,'#8a5a34');
  thuyen5.hop(26,27,2,2,-12,12,'#8a5a34');
  thuyen5.hop(-26,26,3,3,10,11,'#8a5a34');
  thuyen5.hop(-26,26,3,3,-11,-10,'#8a5a34');
  thuyen5.hop(-26,-25,3,3,-11,11,'#8a5a34');
  thuyen5.hop(25,26,3,3,-11,11,'#8a5a34');
  thuyen5.hop(-25,25,4,4,10,11,'#8a5a34');
  thuyen5.hop(-25,25,4,4,-11,-10,'#8a5a34');
  thuyen5.hop(-25,-24,4,4,-11,11,'#8a5a34');
  thuyen5.hop(24,25,4,4,-11,11,'#8a5a34');
  thuyen5.hop(-23,23,5,5,10,11,'#8a5a34');
  thuyen5.hop(-23,23,5,5,-11,-10,'#8a5a34');
  thuyen5.hop(-23,-22,5,5,-11,11,'#8a5a34');
  thuyen5.hop(22,23,5,5,-11,11,'#8a5a34');
  thuyen5.hop(-22,22,6,6,9,10,'#8a5a34');
  thuyen5.hop(-22,22,6,6,-10,-9,'#8a5a34');
  thuyen5.hop(-22,-21,6,6,-10,10,'#8a5a34');
  thuyen5.hop(21,22,6,6,-10,10,'#8a5a34');
  thuyen5.hop(-21,21,7,7,8,9,'#8a5a34');
  thuyen5.hop(-21,21,7,7,-9,-8,'#8a5a34');
  thuyen5.hop(-21,-20,7,7,-9,9,'#8a5a34');
  thuyen5.hop(20,21,7,7,-9,9,'#8a5a34');
  thuyen5.hop(-20,20,8,8,8,9,'#8a5a34');
  thuyen5.hop(-20,20,8,8,-9,-8,'#8a5a34');
  thuyen5.hop(-20,-19,8,8,-9,9,'#8a5a34');
  thuyen5.hop(19,20,8,8,-9,9,'#8a5a34');
  thuyen5.hop(-19,19,9,9,8,9,'#c93a2a');
  thuyen5.hop(-19,19,9,9,-9,-8,'#c93a2a');
  thuyen5.hop(-19,-18,9,9,-9,9,'#c93a2a');
  thuyen5.hop(18,19,9,9,-9,9,'#c93a2a');
  thuyen5.hop(-18,18,10,10,7,8,'#c93a2a');
  thuyen5.hop(-18,18,10,10,-8,-7,'#c93a2a');
  thuyen5.hop(-18,-17,10,10,-8,8,'#c93a2a');
  thuyen5.hop(17,18,10,10,-8,8,'#c93a2a');
  thuyen5.hop(-17,17,11,11,6,7,'#c93a2a');
  thuyen5.hop(-17,17,11,11,-7,-6,'#c93a2a');
  thuyen5.hop(-17,-16,11,11,-7,7,'#c93a2a');
  thuyen5.hop(16,17,11,11,-7,7,'#c93a2a');
  thuyen5.hop(-1,1,12,58,0,0,'#6e4525');
  for(let j=0;j<36;j++){const ww=Math.round(24*(1-j/38));thuyen5.hop(3,3+ww,18+j,18+j,0,0,(j%9===0)?'#f2b83a':'#f4ead2');}
  {const m=thuyen5.ra();m.position.copy(nh([-78,0,22]).position);G.add(m);}
  const thuyen6=new K();
  thuyen6.hop(-26,26,0,0,12,13,'#6e4a2e');
  thuyen6.hop(-26,26,0,0,-13,-12,'#6e4a2e');
  thuyen6.hop(-26,-25,0,0,-13,13,'#6e4a2e');
  thuyen6.hop(25,26,0,0,-13,13,'#6e4a2e');
  thuyen6.hop(-25,25,1,1,12,13,'#6e4a2e');
  thuyen6.hop(-25,25,1,1,-13,-12,'#6e4a2e');
  thuyen6.hop(-25,-24,1,1,-13,13,'#6e4a2e');
  thuyen6.hop(24,25,1,1,-13,13,'#6e4a2e');
  thuyen6.hop(-24,24,2,2,11,12,'#6e4a2e');
  thuyen6.hop(-24,24,2,2,-12,-11,'#6e4a2e');
  thuyen6.hop(-24,-23,2,2,-12,12,'#6e4a2e');
  thuyen6.hop(23,24,2,2,-12,12,'#6e4a2e');
  thuyen6.hop(-23,23,3,3,10,11,'#6e4a2e');
  thuyen6.hop(-23,23,3,3,-11,-10,'#6e4a2e');
  thuyen6.hop(-23,-22,3,3,-11,11,'#6e4a2e');
  thuyen6.hop(22,23,3,3,-11,11,'#6e4a2e');
  thuyen6.hop(-22,22,4,4,10,11,'#6e4a2e');
  thuyen6.hop(-22,22,4,4,-11,-10,'#6e4a2e');
  thuyen6.hop(-22,-21,4,4,-11,11,'#6e4a2e');
  thuyen6.hop(21,22,4,4,-11,11,'#6e4a2e');
  thuyen6.hop(-20,20,5,5,10,11,'#6e4a2e');
  thuyen6.hop(-20,20,5,5,-11,-10,'#6e4a2e');
  thuyen6.hop(-20,-19,5,5,-11,11,'#6e4a2e');
  thuyen6.hop(19,20,5,5,-11,11,'#6e4a2e');
  thuyen6.hop(-19,19,6,6,9,10,'#6e4a2e');
  thuyen6.hop(-19,19,6,6,-10,-9,'#6e4a2e');
  thuyen6.hop(-19,-18,6,6,-10,10,'#6e4a2e');
  thuyen6.hop(18,19,6,6,-10,10,'#6e4a2e');
  thuyen6.hop(-18,18,7,7,8,9,'#6e4a2e');
  thuyen6.hop(-18,18,7,7,-9,-8,'#6e4a2e');
  thuyen6.hop(-18,-17,7,7,-9,9,'#6e4a2e');
  thuyen6.hop(17,18,7,7,-9,9,'#6e4a2e');
  thuyen6.hop(-17,17,8,8,8,9,'#6e4a2e');
  thuyen6.hop(-17,17,8,8,-9,-8,'#6e4a2e');
  thuyen6.hop(-17,-16,8,8,-9,9,'#6e4a2e');
  thuyen6.hop(16,17,8,8,-9,9,'#6e4a2e');
  thuyen6.hop(-16,16,9,9,8,9,'#c93a2a');
  thuyen6.hop(-16,16,9,9,-9,-8,'#c93a2a');
  thuyen6.hop(-16,-15,9,9,-9,9,'#c93a2a');
  thuyen6.hop(15,16,9,9,-9,9,'#c93a2a');
  thuyen6.hop(-15,15,10,10,7,8,'#c93a2a');
  thuyen6.hop(-15,15,10,10,-8,-7,'#c93a2a');
  thuyen6.hop(-15,-14,10,10,-8,8,'#c93a2a');
  thuyen6.hop(14,15,10,10,-8,8,'#c93a2a');
  thuyen6.hop(-14,14,11,11,6,7,'#c93a2a');
  thuyen6.hop(-14,14,11,11,-7,-6,'#c93a2a');
  thuyen6.hop(-14,-13,11,11,-7,7,'#c93a2a');
  thuyen6.hop(13,14,11,11,-7,7,'#c93a2a');
  thuyen6.hop(-1,1,12,58,0,0,'#6e4525');
  for(let j=0;j<36;j++){const ww=Math.round(24*(1-j/38));thuyen6.hop(3,3+ww,18+j,18+j,0,0,(j%9===0)?'#f2b83a':'#f4ead2');}
  {const m=thuyen6.ra();m.position.copy(nh([82,0,26]).position);G.add(m);}
  const cay7=new K();
  cay7.cot(0,30,2.7,2.7,'#6e4525',3.4,0,0);
  cay7.cot(20,36,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-44)*.62,rzF=y=>11-Math.abs(y-44)*.62;for(let y=39;y<=49;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(49,49,y=>11-Math.abs(y-44)*.62,y=>11-Math.abs(y-44)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-51)*.62,rzF=y=>7.5-Math.abs(y-51)*.62;for(let y=48.0;y<=54.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(54.0,54.0,y=>7.5-Math.abs(y-51)*.62,y=>7.5-Math.abs(y-51)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay7.ra();m.position.copy(nh([-96,0,-36]).position);G.add(m);}
  const cay8=new K();
  cay8.cot(0,32,2.7,2.7,'#6e4525',3.4,0,0);
  cay8.cot(21,38,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-46)*.62,rzF=y=>11-Math.abs(y-46)*.62;for(let y=41;y<=51;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(51,51,y=>11-Math.abs(y-46)*.62,y=>11-Math.abs(y-46)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-39)*.62,rzF=y=>7.5-Math.abs(y-39)*.62;for(let y=36.0;y<=42.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(42.0,42.0,y=>7.5-Math.abs(y-39)*.62,y=>7.5-Math.abs(y-39)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-40)*.62,rzF=y=>7.5-Math.abs(y-40)*.62;for(let y=37.0;y<=43.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(43.0,43.0,y=>7.5-Math.abs(y-40)*.62,y=>7.5-Math.abs(y-40)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-53)*.62,rzF=y=>7.5-Math.abs(y-53)*.62;for(let y=50.0;y<=56.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(56.0,56.0,y=>7.5-Math.abs(y-53)*.62,y=>7.5-Math.abs(y-53)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay8.ra();m.position.copy(nh([98,0,-34]).position);G.add(m);}
  const long9=new K();
  for(let i=-65;i<=65;i++){const yy=76-Math.round(8*(1-Math.pow(i/65,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-55+t*18,cy=76-Math.round(8*(1-Math.pow((cx)/65,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-52]).position);G.add(m);}
  const co10=new K();
  for(let i=-62;i<=62;i++){const yy=68-Math.round(10*(1-Math.pow(i/62,2)));co10.set(i,yy,0,'#5a4632');if(i%12===0)for(let j=1;j<9;j++)for(let k=-3;k<=3-Math.floor(j/3);k++)co10.set(i+k,yy-j,0,['#c93a2a','#f2b83a','#159a97','#2e6fb7','#d94f7a'][Math.abs(i/12)%5]);}
  {const m=co10.ra();m.position.copy(nh([0,0,34]).position);G.add(m);}
  const troi11=new K();
  troi11.cot(86,114,yy=>Math.sqrt(Math.max(1,196-(yy-100)*(yy-100))),2.4,'#ffd23a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=17;d<25;d+=2)troi11.set(Math.round(Math.cos(a)*d),100+Math.round(Math.sin(a)*d),0,'#ffa02c');}
  {const m=troi11.ra();m.position.copy(nh([-80,0,-62]).position);G.add(m);}
  const may12=new K();
  {const rxF=yy=>11-Math.abs(yy-95)*.55,rzF=yy=>7.92-Math.abs(yy-95)*.4;for(let y=90;y<=101;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-18+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-97)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-97)*.4;for(let y=90;y<=105;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-95)*.55,rzF=yy=>7.92-Math.abs(yy-95)*.4;for(let y=90;y<=101;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=17+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-96)*.55,rzF=yy=>8.64-Math.abs(yy-96)*.4;for(let y=90;y<=102;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-96)*.55,rzF=yy=>8.64-Math.abs(yy-96)*.4;for(let y=90;y<=102;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may12.set(x,y,z,cc);}}}
  {const m=may12.ra();m.position.copy(nh([62,0,-60]).position);G.add(m);}
  return G;}};
