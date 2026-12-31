// bếp ngập nước: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC084',ten:'bếp ngập nước',
 cho:{thuHa:[-14,22],vaiPhu:[24,22]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>(Math.sin(x*.5)+Math.cos(z*.7))>1.2?'#a8dcf2':'#7fc4e8');
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#2e7f8c':y===13?'#f4ead2':((Math.round(Math.sin(x*.45)*2)+y)%9===0?'#b8dcc0':'#d8ecd8'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#2e7f8c'.trim():y===13?'#f4ead2'.trim():((Math.round(Math.sin(x*.45)*2)+y)%9===0?'#b8dcc0':'#d8ecd8'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#2e7f8c'.trim():y===13?'#f4ead2'.trim():((Math.round(Math.sin(x*.45)*2)+y)%9===0?'#b8dcc0':'#d8ecd8'));
  nen1.hop(-43,43,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(20,36,21,37,-28,-28,'#f4ead2');
  cuaSo2.hop(21,35,22,36,-28,-28,(x,y)=>(x===28||y===29)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#bfe3f2'));
  cuaSo2.hop(19,37,19,20,-28,-27,'#f2621b');
  G.add(cuaSo2.ra({s:2}));
  const bep3=new K();
  bep3.hop(-22,22,0,12,6,6,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep3.hop(-22,-22,0,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep3.hop(22,22,0,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep3.hop(-21,21,12,12,-5,5,(i,j)=>(i+90)%12===0?'#159a97':'#e8e2d2');
  bep3.hop(-22,22,12,14,6,6,'#8d99a5');
  bep3.hop(-22,-22,12,14,-5,5,'#8d99a5');
  bep3.hop(22,22,12,14,-5,5,'#8d99a5');
  bep3.hop(-21,21,14,14,-5,5,'#8d99a5');
  bep3.cot(14,14,3.0,3.0,'#26303c',3,-14,0);
  bep3.cot(14,18,2.7,2.7,'#c8d0d4',3,-14,0);
  bep3.cot(18,19,2.9,2.9,'#9fb2c0',3,-14,0);
  bep3.cot(14,14,3.0,3.0,'#26303c',3,-6,0);
  bep3.cot(14,18,2.7,2.7,'#c8d0d4',3,-6,0);
  bep3.cot(18,19,2.9,2.9,'#9fb2c0',3,-6,0);
  bep3.hop(4,15,14,15,-4,4,'#5a6a76');
  bep3.cot(16,17,2.3,2.3,'#f2f2f2',3,7,0);
  bep3.cot(16,16,1.8,1.8,'#f2b83a',3,12,1);
  bep3.hop(-22,22,26,27,-6,-4,'#a56b3e');
  bep3.cot(28,31,1.3,1.3,'#c93a2a',3,-18,-5);
  bep3.cot(28,32,1.3,1.3,'#f2b83a',3,-12,-5);
  bep3.cot(28,33,1.3,1.3,'#3f9e4d',3,-6,-5);
  bep3.cot(28,31,1.3,1.3,'#e8e2d2',3,-1,-5);
  bep3.cot(28,32,1.3,1.3,'#c93a2a',3,4,-5);
  bep3.cot(28,33,1.3,1.3,'#f2b83a',3,10,-5);
  bep3.cot(28,31,1.3,1.3,'#3f9e4d',3,16,-5);
  {const m=bep3.ra({s:2});m.position.copy(nh([-8,0,-42]).position);G.add(m);}
  const tl4=new K();
  tl4.hop(-13,13,0,64,11,11,(i,j)=>j===44?'#2e9fd8':(i+90)%13===0?'#c8d0d4':'#d8f0fa');
  tl4.hop(-13,-13,0,64,-10,10,(i,j)=>j===44?'#2e9fd8':(i+90)%13===0?'#c8d0d4':'#d8f0fa');
  tl4.hop(13,13,0,64,-10,10,(i,j)=>j===44?'#2e9fd8':(i+90)%13===0?'#c8d0d4':'#d8f0fa');
  tl4.hop(-12,12,64,64,-10,10,(i,j)=>j===44?'#2e9fd8':(i+90)%13===0?'#c8d0d4':'#d8f0fa');
  tl4.hop(9,10,30,42,12,13,'#8d99a5');
  tl4.hop(9,10,48,58,12,13,'#8d99a5');
  tl4.hop(-7,-4,54,58,12,12,'#f2b83a');
  tl4.hop(-2,1,50,54,12,12,'#d94f7a');
  tl4.hop(3,6,56,60,12,12,'#7fc4e8');
  tl4.hop(-5,-2,36,40,12,12,'#a6efe4');
  tl4.hop(2,5,32,36,12,12,'#ffa02c');
  {const m=tl4.ra();m.position.copy(nh([68,0,-40]).position);G.add(m);}
  const be5=new K();
  be5.hop(-16,16,0,2,9,9,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#a8e4fa':'#2e9fd8');
  be5.hop(-16,-16,0,2,-8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#a8e4fa':'#2e9fd8');
  be5.hop(16,16,0,2,-8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#a8e4fa':'#2e9fd8');
  be5.hop(-15,15,2,2,-8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#a8e4fa':'#2e9fd8');
  {const m=be5.ra({s:2});m.position.copy(nh([-60,0,6]).position);G.add(m);}
  const be6=new K();
  be6.hop(-14,14,0,2,8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#3ab0e0');
  be6.hop(-14,-14,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#3ab0e0');
  be6.hop(14,14,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#3ab0e0');
  be6.hop(-13,13,2,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#c8f0fa':'#3ab0e0');
  {const m=be6.ra({s:2});m.position.copy(nh([66,0,12]).position);G.add(m);}
  const thuyen7=new K();
  thuyen7.hop(-29,29,0,0,12,13,'#8a5a34');
  thuyen7.hop(-29,29,0,0,-13,-12,'#8a5a34');
  thuyen7.hop(-29,-28,0,0,-13,13,'#8a5a34');
  thuyen7.hop(28,29,0,0,-13,13,'#8a5a34');
  thuyen7.hop(-28,28,1,1,12,13,'#8a5a34');
  thuyen7.hop(-28,28,1,1,-13,-12,'#8a5a34');
  thuyen7.hop(-28,-27,1,1,-13,13,'#8a5a34');
  thuyen7.hop(27,28,1,1,-13,13,'#8a5a34');
  thuyen7.hop(-27,27,2,2,11,12,'#8a5a34');
  thuyen7.hop(-27,27,2,2,-12,-11,'#8a5a34');
  thuyen7.hop(-27,-26,2,2,-12,12,'#8a5a34');
  thuyen7.hop(26,27,2,2,-12,12,'#8a5a34');
  thuyen7.hop(-26,26,3,3,10,11,'#8a5a34');
  thuyen7.hop(-26,26,3,3,-11,-10,'#8a5a34');
  thuyen7.hop(-26,-25,3,3,-11,11,'#8a5a34');
  thuyen7.hop(25,26,3,3,-11,11,'#8a5a34');
  thuyen7.hop(-25,25,4,4,10,11,'#8a5a34');
  thuyen7.hop(-25,25,4,4,-11,-10,'#8a5a34');
  thuyen7.hop(-25,-24,4,4,-11,11,'#8a5a34');
  thuyen7.hop(24,25,4,4,-11,11,'#8a5a34');
  thuyen7.hop(-23,23,5,5,10,11,'#8a5a34');
  thuyen7.hop(-23,23,5,5,-11,-10,'#8a5a34');
  thuyen7.hop(-23,-22,5,5,-11,11,'#8a5a34');
  thuyen7.hop(22,23,5,5,-11,11,'#8a5a34');
  thuyen7.hop(-22,22,6,6,9,10,'#8a5a34');
  thuyen7.hop(-22,22,6,6,-10,-9,'#8a5a34');
  thuyen7.hop(-22,-21,6,6,-10,10,'#8a5a34');
  thuyen7.hop(21,22,6,6,-10,10,'#8a5a34');
  thuyen7.hop(-21,21,7,7,8,9,'#8a5a34');
  thuyen7.hop(-21,21,7,7,-9,-8,'#8a5a34');
  thuyen7.hop(-21,-20,7,7,-9,9,'#8a5a34');
  thuyen7.hop(20,21,7,7,-9,9,'#8a5a34');
  thuyen7.hop(-20,20,8,8,8,9,'#8a5a34');
  thuyen7.hop(-20,20,8,8,-9,-8,'#8a5a34');
  thuyen7.hop(-20,-19,8,8,-9,9,'#8a5a34');
  thuyen7.hop(19,20,8,8,-9,9,'#8a5a34');
  thuyen7.hop(-19,19,9,9,8,9,'#c93a2a');
  thuyen7.hop(-19,19,9,9,-9,-8,'#c93a2a');
  thuyen7.hop(-19,-18,9,9,-9,9,'#c93a2a');
  thuyen7.hop(18,19,9,9,-9,9,'#c93a2a');
  thuyen7.hop(-18,18,10,10,7,8,'#c93a2a');
  thuyen7.hop(-18,18,10,10,-8,-7,'#c93a2a');
  thuyen7.hop(-18,-17,10,10,-8,8,'#c93a2a');
  thuyen7.hop(17,18,10,10,-8,8,'#c93a2a');
  thuyen7.hop(-17,17,11,11,6,7,'#c93a2a');
  thuyen7.hop(-17,17,11,11,-7,-6,'#c93a2a');
  thuyen7.hop(-17,-16,11,11,-7,7,'#c93a2a');
  thuyen7.hop(16,17,11,11,-7,7,'#c93a2a');
  thuyen7.hop(-1,1,12,58,0,0,'#6e4525');
  for(let j=0;j<36;j++){const ww=Math.round(24*(1-j/38));thuyen7.hop(3,3+ww,18+j,18+j,0,0,(j%9===0)?'#f2b83a':'#f4ead2');}
  {const m=thuyen7.ra();m.position.copy(nh([0,0,-6]).position);G.add(m);}
  const gia8=new K();
  gia8.hop(-8,-8,0,28,-4,4,'#6e7a86');
  gia8.hop(8,8,0,28,-4,4,'#6e7a86');
  gia8.hop(-8,8,2,2,-4,4,'#9fb2c0');
  gia8.cot(2,6,1.8,1.8,'#ffffff',2.8,-4,-2);
  gia8.cot(2,7,1.8,1.8,'#7fc4e8',2.8,0,2);
  gia8.cot(2,8,1.8,1.8,'#f2b83a',2.8,4,-2);
  gia8.cot(2,8,1.8,1.8,'#a6efe4',2.8,9,2);
  gia8.cot(2,6,1.8,1.8,'#ffffff',2.8,14,-2);
  gia8.hop(-8,8,10,10,-4,4,'#9fb2c0');
  gia8.cot(10,14,1.8,1.8,'#7fc4e8',2.8,-4,-2);
  gia8.cot(10,15,1.8,1.8,'#f2b83a',2.8,0,2);
  gia8.cot(10,16,1.8,1.8,'#a6efe4',2.8,4,-2);
  gia8.cot(10,14,1.8,1.8,'#ffffff',2.8,9,2);
  gia8.cot(10,14,1.8,1.8,'#7fc4e8',2.8,14,-2);
  gia8.hop(-8,8,17,17,-4,4,'#9fb2c0');
  gia8.cot(18,22,1.8,1.8,'#f2b83a',2.8,-4,-2);
  gia8.cot(18,23,1.8,1.8,'#a6efe4',2.8,0,2);
  gia8.cot(18,22,1.8,1.8,'#ffffff',2.8,4,-2);
  gia8.cot(18,22,1.8,1.8,'#7fc4e8',2.8,9,2);
  gia8.cot(18,22,1.8,1.8,'#f2b83a',2.8,14,-2);
  {const m=gia8.ra({s:2});m.position.copy(nh([-72,0,-44]).position);G.add(m);}
  const cay9=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2e7f8c';if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#2e7f8c',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay9.set(x,y,z,cc);}}}
  cay9.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay9.ra();m.position.copy(nh([80,0,30]).position);G.add(m);}
  const dh10=new K();
  dh10.cot(55,81,yy=>Math.sqrt(Math.max(1,169-(yy-68)*(yy-68))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh10.set(Math.round(Math.cos(a)*11),68+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh10.hop(0,0,68,76,3,3,'#26303c');
  dh10.hop(0,6,68,68,3,3,'#c93a2a');
  {const m=dh10.ra();m.position.copy(nh([-24,0,-54]).position);G.add(m);}
  return G;}};
