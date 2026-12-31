// đỉnh núi lửa: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC020',ten:'đỉnh núi lửa',
 cho:{thuHa:[-20,16],vaiPhu:[26,18]},
 may:[{ten:'toan canh',cam:[0,59,232],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-92,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[94,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-54,54,-1,-1,-36,30,(x,y,z)=>(x*5+z*3+90)%7===0?'#6e5548':'#4a3a34');
  nen1.hop(-54,54,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#3a2c26':((x+z+90)%13===0?'#f4ead2':'#3a2c26'));
  nen1.hop(-54,54,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const nui2=new K();
  nui2.hop(-38,38,0,1,1,2,'#5e3a2c');
  nui2.hop(-38,-36,0,1,-4,1,'#5e3a2c');
  nui2.hop(36,38,0,1,-4,1,'#5e3a2c');
  nui2.hop(-36,36,2,2,1,2,'#7a4a34');
  nui2.hop(-36,-35,2,2,-4,1,'#5e3a2c');
  nui2.hop(35,36,2,2,-4,1,'#5e3a2c');
  nui2.hop(-35,35,3,4,1,2,'#7a4a34');
  nui2.hop(-35,-34,3,4,-4,1,'#5e3a2c');
  nui2.hop(34,35,3,4,-4,1,'#5e3a2c');
  nui2.hop(-34,34,4,6,1,2,'#5e3a2c');
  nui2.hop(-34,-32,4,6,-4,1,'#5e3a2c');
  nui2.hop(32,34,4,6,-4,1,'#5e3a2c');
  nui2.hop(-33,33,6,7,1,2,'#7a4a34');
  nui2.hop(-33,-32,6,7,-4,1,'#5e3a2c');
  nui2.hop(32,33,6,7,-4,1,'#5e3a2c');
  nui2.hop(-32,32,8,8,1,2,'#7a4a34');
  nui2.hop(-32,-30,8,8,-4,1,'#5e3a2c');
  nui2.hop(30,32,8,8,-4,1,'#5e3a2c');
  nui2.hop(-30,30,9,10,1,2,'#5e3a2c');
  nui2.hop(-30,-29,9,10,-4,1,'#5e3a2c');
  nui2.hop(29,30,9,10,-4,1,'#5e3a2c');
  nui2.hop(-30,30,10,12,1,2,'#7a4a34');
  nui2.hop(-30,-28,10,12,-4,1,'#5e3a2c');
  nui2.hop(28,30,10,12,-4,1,'#5e3a2c');
  nui2.hop(-28,28,12,13,1,2,'#7a4a34');
  nui2.hop(-28,-26,12,13,-4,1,'#5e3a2c');
  nui2.hop(26,28,12,13,-4,1,'#5e3a2c');
  nui2.hop(-27,27,14,14,1,2,'#5e3a2c');
  nui2.hop(-27,-26,14,14,-4,1,'#5e3a2c');
  nui2.hop(26,27,14,14,-4,1,'#5e3a2c');
  nui2.hop(-26,26,15,16,1,2,'#7a4a34');
  nui2.hop(-26,-24,15,16,-4,1,'#5e3a2c');
  nui2.hop(24,26,15,16,-4,1,'#5e3a2c');
  nui2.hop(-24,24,16,18,1,2,'#7a4a34');
  nui2.hop(-24,-23,16,18,-4,1,'#5e3a2c');
  nui2.hop(23,24,16,18,-4,1,'#5e3a2c');
  nui2.hop(-24,24,18,19,1,2,'#5e3a2c');
  nui2.hop(-24,-22,18,19,-4,1,'#5e3a2c');
  nui2.hop(22,24,18,19,-4,1,'#5e3a2c');
  nui2.hop(-22,22,20,20,1,2,'#7a4a34');
  nui2.hop(-22,-21,20,20,-4,1,'#5e3a2c');
  nui2.hop(21,22,20,20,-4,1,'#5e3a2c');
  nui2.hop(-21,21,21,22,1,2,'#7a4a34');
  nui2.hop(-21,-20,21,22,-4,1,'#5e3a2c');
  nui2.hop(20,21,21,22,-4,1,'#5e3a2c');
  nui2.hop(-20,20,22,24,1,2,'#5e3a2c');
  nui2.hop(-20,-18,22,24,-4,1,'#5e3a2c');
  nui2.hop(18,20,22,24,-4,1,'#5e3a2c');
  nui2.hop(-19,19,24,25,1,2,'#7a4a34');
  nui2.hop(-19,-18,24,25,-4,1,'#5e3a2c');
  nui2.hop(18,19,24,25,-4,1,'#5e3a2c');
  nui2.hop(-18,18,26,26,1,2,'#7a4a34');
  nui2.hop(-18,-16,26,26,-4,1,'#5e3a2c');
  nui2.hop(16,18,26,26,-4,1,'#5e3a2c');
  nui2.hop(-16,16,27,28,1,2,'#5e3a2c');
  nui2.hop(-16,-15,27,28,-4,1,'#5e3a2c');
  nui2.hop(15,16,27,28,-4,1,'#5e3a2c');
  nui2.hop(-15,15,28,30,1,2,'#7a4a34');
  nui2.hop(-15,-14,28,30,-4,1,'#5e3a2c');
  nui2.hop(14,15,28,30,-4,1,'#5e3a2c');
  nui2.hop(-14,14,30,31,1,2,'#7a4a34');
  nui2.hop(-14,-12,30,31,-4,1,'#5e3a2c');
  nui2.hop(12,14,30,31,-4,1,'#5e3a2c');
  nui2.hop(-13,13,32,32,1,2,'#5e3a2c');
  nui2.hop(-13,-12,32,32,-4,1,'#5e3a2c');
  nui2.hop(12,13,32,32,-4,1,'#5e3a2c');
  nui2.hop(-12,12,33,34,1,2,'#7a4a34');
  nui2.hop(-12,-10,33,34,-4,1,'#5e3a2c');
  nui2.hop(10,12,33,34,-4,1,'#5e3a2c');
  nui2.hop(-10,10,34,36,1,2,'#7a4a34');
  nui2.hop(-10,-9,34,36,-4,1,'#5e3a2c');
  nui2.hop(9,10,34,36,-4,1,'#5e3a2c');
  nui2.hop(-10,10,36,37,1,2,'#5e3a2c');
  nui2.hop(-10,-8,36,37,-4,1,'#5e3a2c');
  nui2.hop(8,10,36,37,-4,1,'#5e3a2c');
  nui2.hop(-8,8,38,38,1,2,'#7a4a34');
  nui2.hop(-8,-6,38,38,-4,1,'#5e3a2c');
  nui2.hop(6,8,38,38,-4,1,'#5e3a2c');
  nui2.hop(-7,7,39,40,1,2,'#7a4a34');
  nui2.hop(-7,-6,39,40,-4,1,'#5e3a2c');
  nui2.hop(6,7,39,40,-4,1,'#5e3a2c');
  nui2.hop(-6,6,40,42,1,2,'#e84a1b');
  nui2.hop(-6,-4,40,42,-4,1,'#5e3a2c');
  nui2.hop(4,6,40,42,-4,1,'#5e3a2c');
  nui2.hop(-4,4,42,43,1,2,'#e84a1b');
  nui2.hop(-4,-3,42,43,-4,1,'#5e3a2c');
  nui2.hop(3,4,42,43,-4,1,'#5e3a2c');
  nui2.hop(-4,4,44,44,1,2,'#e84a1b');
  nui2.hop(-4,-2,44,44,-4,1,'#5e3a2c');
  nui2.hop(2,4,44,44,-4,1,'#5e3a2c');
  nui2.hop(-2,2,45,46,1,2,'#e84a1b');
  nui2.hop(-2,-1,45,46,-4,1,'#5e3a2c');
  nui2.hop(1,2,45,46,-4,1,'#5e3a2c');
  nui2.hop(-1,1,46,48,1,2,'#e84a1b');
  nui2.hop(-1,0,46,48,-4,1,'#5e3a2c');
  nui2.hop(0,1,46,48,-4,1,'#5e3a2c');
  {const m=nui2.ra({s:2});m.position.copy(nh([0,0,-72]).position);G.add(m);}
  const be3=new K();
  be3.hop(-24,24,0,2,10,10,'#3a2c26');
  be3.hop(-24,-24,0,2,-9,9,'#3a2c26');
  be3.hop(24,24,0,2,-9,9,'#3a2c26');
  be3.hop(-23,23,2,2,-9,9,'#3a2c26');
  be3.hop(-23,23,0,2,8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#ffb03a':'#e84a1b');
  be3.hop(-23,-23,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#ffb03a':'#e84a1b');
  be3.hop(23,23,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#ffb03a':'#e84a1b');
  be3.hop(-22,22,2,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#ffb03a':'#e84a1b');
  {const m=be3.ra({s:2});m.position.copy(nh([0,0,-28]).position);G.add(m);}
  const da4=new K();
  {const rxF=y=>22-(y)*.42,rzF=y=>17.6-y*.3;for(let y=0;y<=22;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#3a2c26':'#5a463c')(x,y,z);if(cc!==undefined&&cc!==null)da4.set(x,y,z,cc);}}}
  da4.cot(22,22,y=>22-(y)*.42,y=>17.6-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#3a2c26':'#5a463c',2.4,0,0);
  {const rxF=12.100000000000001,rzF=11.0;for(let y=0;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=11+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#3a2c26';if(cc!==undefined&&cc!==null)da4.set(x,y,z,cc);}}}
  da4.cot(11,11,12.100000000000001,11.0,'#3a2c26',2.4,11,4);
  {const m=da4.ra();m.position.copy(nh([-78,0,-20]).position);G.add(m);}
  const da5=new K();
  {const rxF=y=>19-(y)*.42,rzF=y=>15.200000000000001-y*.3;for(let y=0;y<=19;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#453228':'#6e5548')(x,y,z);if(cc!==undefined&&cc!==null)da5.set(x,y,z,cc);}}}
  da5.cot(19,19,y=>19-(y)*.42,y=>15.200000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#453228':'#6e5548',2.4,0,0);
  {const rxF=10.450000000000001,rzF=9.5;for(let y=0;y<=9;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#453228';if(cc!==undefined&&cc!==null)da5.set(x,y,z,cc);}}}
  da5.cot(9,9,10.450000000000001,9.5,'#453228',2.4,9,4);
  {const m=da5.ra();m.position.copy(nh([80,0,-16]).position);G.add(m);}
  const da6=new K();
  {const rxF=y=>14-(y)*.42,rzF=y=>11.200000000000001-y*.3;for(let y=0;y<=14;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#2c1e18':'#453228')(x,y,z);if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(14,14,y=>14-(y)*.42,y=>11.200000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#2c1e18':'#453228',2.4,0,0);
  {const rxF=7.700000000000001,rzF=7.0;for(let y=0;y<=7;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#2c1e18';if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(7,7,7.700000000000001,7.0,'#2c1e18',2.4,7,4);
  {const m=da6.ra();m.position.copy(nh([-62,0,26]).position);G.add(m);}
  const da7=new K();
  {const rxF=y=>16-(y)*.42,rzF=y=>12.8-y*.3;for(let y=0;y<=16;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#33241c':'#5a463c')(x,y,z);if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(16,16,y=>16-(y)*.42,y=>12.8-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#33241c':'#5a463c',2.4,0,0);
  {const rxF=8.8,rzF=8.0;for(let y=0;y<=8;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#33241c';if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(8,8,8.8,8.0,'#33241c',2.4,8,4);
  {const m=da7.ra();m.position.copy(nh([70,0,30]).position);G.add(m);}
  const troi8=new K();
  troi8.cot(90,118,yy=>Math.sqrt(Math.max(1,196-(yy-104)*(yy-104))),2.4,'#ffb03a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=17;d<25;d+=2)troi8.set(Math.round(Math.cos(a)*d),104+Math.round(Math.sin(a)*d),0,'#e84a1b');}
  {const m=troi8.ra();m.position.copy(nh([82,0,-60]).position);G.add(m);}
  const may9=new K();
  {const rxF=yy=>11-Math.abs(yy-93)*.55,rzF=yy=>7.92-Math.abs(yy-93)*.4;for(let y=88;y<=99;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c8b8b0';if(cc!==undefined&&cc!==null)may9.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-95)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-95)*.4;for(let y=88;y<=103;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c8b8b0';if(cc!==undefined&&cc!==null)may9.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-93)*.55,rzF=yy=>7.92-Math.abs(yy-93)*.4;for(let y=88;y<=99;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c8b8b0';if(cc!==undefined&&cc!==null)may9.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-94)*.55,rzF=yy=>8.64-Math.abs(yy-94)*.4;for(let y=88;y<=100;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c8b8b0';if(cc!==undefined&&cc!==null)may9.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-94)*.55,rzF=yy=>8.64-Math.abs(yy-94)*.4;for(let y=88;y<=100;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c8b8b0';if(cc!==undefined&&cc!==null)may9.set(x,y,z,cc);}}}
  {const m=may9.ra();m.position.copy(nh([-64,0,-52]).position);G.add(m);}
  const pha10=new K();
  for(let j=0;j<22;j++){const r=Math.max(1.2,4.62*(1-j/22)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#ffb03a');}}
  for(let j=0;j<11;j++){const r=Math.max(1.2,4.62*(1-j/11)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,4.62*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(5+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha10.ra();m.position.copy(nh([-88,0,8]).position);G.add(m);}
  const pha11=new K();
  for(let j=0;j<26;j++){const r=Math.max(1.2,5.46*(1-j/26)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha11.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#e84a1b');}}
  for(let j=0;j<13;j++){const r=Math.max(1.2,5.46*(1-j/13)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha11.set(-7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<16;j++){const r=Math.max(1.2,5.46*(1-j/16)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha11.set(6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha11.ra();m.position.copy(nh([92,0,12]).position);G.add(m);}
  const khoi12=new K();
  {const rxF=7.0,rzF=6.0;for(let y=34;y<=42;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-6+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#a8b4be';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  khoi12.cot(42,42,7.0,6.0,'#a8b4be',2.6,-6,-34);
  {const rxF=9.2,rzF=7.8;for(let y=43;y<=51;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-3+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#8d99a5';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  khoi12.cot(51,51,9.2,7.8,'#8d99a5',2.6,-3,-34);
  {const rxF=11.4,rzF=9.6;for(let y=52;y<=60;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#a8b4be';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  khoi12.cot(60,60,11.4,9.6,'#a8b4be',2.6,0,-34);
  {const rxF=13.600000000000001,rzF=11.4;for(let y=61;y<=69;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=3+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#8d99a5';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  khoi12.cot(69,69,13.600000000000001,11.4,'#8d99a5',2.6,3,-34);
  {const rxF=15.8,rzF=13.2;for(let y=70;y<=78;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=6+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#a8b4be';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  {const rxF=18.0,rzF=15.0;for(let y=79;y<=87;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-34+Math.round(Math.sin(a)*Rz);const cc='#8d99a5';if(cc!==undefined&&cc!==null)khoi12.set(x,y,z,cc);}}}
  G.add(khoi12.ra());
  return G;}};
