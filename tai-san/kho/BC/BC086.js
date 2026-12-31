// hang rồng: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC086',ten:'hang rồng',
 cho:{thuHa:[-16,20],vaiPhu:[24,22]},
 may:[{ten:'toan canh',cam:[0,59,225],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-85,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[87,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-47,47,-1,-1,-32,28,(x,y,z)=>(x*5+z*3+90)%7===0?'#7a6250':'#5e4a3a');
  nen1.hop(-47,47,0,46,-33,-33,(x,y)=>y<13?'#33241c':y===13?'#f2b83a':((y%4===0||(x+Math.floor(y/4)*3+90)%8===0)?'#5e4636':'#453228'));
  nen1.hop(-48,-48,0,46,-33,4,(x,y)=>y<13?'#33241c'.trim():y===13?'#f2b83a'.trim():((y%4===0||(x+Math.floor(y/4)*3+90)%8===0)?'#5e4636':'#453228'));
  nen1.hop(48,48,0,46,-33,4,(x,y)=>y<13?'#33241c'.trim():y===13?'#f2b83a'.trim():((y%4===0||(x+Math.floor(y/4)*3+90)%8===0)?'#5e4636':'#453228'));
  nen1.hop(-48,48,47,48,-33,-29,'#f2b83a');
  for(let i=0;i<14;i++){const cx=-41+i*6,hh=6+((i*7)%9);for(let j=0;j<hh;j++){const r=Math.max(.8,3.4-j*.32);nen1.cot(46-j,46-j,r,r,(i%3===0?'#5e4636':'#453228'),2.4,cx,-29+(i%3)*3);}}
  for(let i=0;i<10;i++){const cx=-39+i*8;nen1.cot(0,3+((i*5)%6),2.6,2.6,'#5e4636',2.4,cx,-28);}
  G.add(nen1.ra({s:2}));
  const thung2=new K();
  thung2.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(15,18,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung2.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(15,18,5.6,5.6,'#f2c67a',2.8,10,0);
  thung2.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(31,34,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung2.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung2.cot(31,34,5.6,5.6,'#f2c67a',2.8,10,0);
  {const m=thung2.ra();m.position.copy(nh([-70,0,-34]).position);G.add(m);}
  const thung3=new K();
  thung3.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(15,18,5.6,5.6,'#ffd23a',2.8,-10,0);
  thung3.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(15,18,5.6,5.6,'#ffd23a',2.8,10,0);
  thung3.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(31,34,5.6,5.6,'#ffd23a',2.8,-10,0);
  thung3.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#6e4a2e');
  thung3.cot(31,34,5.6,5.6,'#ffd23a',2.8,10,0);
  {const m=thung3.ra();m.position.copy(nh([72,0,-32]).position);G.add(m);}
  const pha4=new K();
  for(let j=0;j<26;j++){const r=Math.max(1.2,5.46*(1-j/26)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#f2b83a');}}
  for(let j=0;j<13;j++){const r=Math.max(1.2,5.46*(1-j/13)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(-7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<16;j++){const r=Math.max(1.2,5.46*(1-j/16)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha4.ra();m.position.copy(nh([-84,0,8]).position);G.add(m);}
  const pha5=new K();
  for(let j=0;j<22;j++){const r=Math.max(1.2,4.62*(1-j/22)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#e84a1b');}}
  for(let j=0;j<11;j++){const r=Math.max(1.2,4.62*(1-j/11)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,4.62*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(5+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha5.ra();m.position.copy(nh([86,0,12]).position);G.add(m);}
  const da6=new K();
  {const rxF=y=>17-(y)*.42,rzF=y=>13.600000000000001-y*.3;for(let y=0;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#3a2c22':'#5e4636')(x,y,z);if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(17,17,y=>17-(y)*.42,y=>13.600000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#3a2c22':'#5e4636',2.4,0,0);
  {const rxF=9.350000000000001,rzF=8.5;for(let y=0;y<=8;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#3a2c22';if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(8,8,9.350000000000001,8.5,'#3a2c22',2.4,8,4);
  {const m=da6.ra();m.position.copy(nh([-48,0,-48]).position);G.add(m);}
  const da7=new K();
  {const rxF=y=>15-(y)*.42,rzF=y=>12.0-y*.3;for(let y=0;y<=15;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#453228':'#6e5548')(x,y,z);if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(15,15,y=>15-(y)*.42,y=>12.0-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#453228':'#6e5548',2.4,0,0);
  {const rxF=8.25,rzF=7.5;for(let y=0;y<=7;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#453228';if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(7,7,8.25,7.5,'#453228',2.4,7,4);
  {const m=da7.ra();m.position.copy(nh([52,0,-50]).position);G.add(m);}
  const vac8=new K();
  {const rxF=7.700000000000001,rzF=7.700000000000001;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#5a4632';if(cc!==undefined&&cc!==null)vac8.set(x,y,z,cc);}}}
  vac8.cot(5,5,7.700000000000001,7.700000000000001,'#5a4632',3.4,0,0);
  {const rxF=y=>10.08+(y-6)*.5,rzF=y=>10.08+(y-6)*.5;for(let y=6;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%6===0)?'#f2c67a':'#8e2434')(x,y,z);if(cc!==undefined&&cc!==null)vac8.set(x,y,z,cc);}}}
  {const rxF=14.280000000000001,rzF=14.280000000000001;for(let y=25;y<=27;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f2c67a';if(cc!==undefined&&cc!==null)vac8.set(x,y,z,cc);}}}
  vac8.cot(30,31,11.200000000000001,11.200000000000001,'#7fe8a8',2.6,0,0);
  vac8.cot(32,34,2.2,2.2,'#a6efe4',2.4,-8,-5);
  vac8.cot(35,37,1.9000000000000001,1.9000000000000001,'#a6efe4',2.4,-4,0);
  vac8.cot(38,40,1.6,1.6,'#a6efe4',2.4,0,5);
  vac8.cot(41,43,1.3000000000000003,1.3000000000000003,'#a6efe4',2.4,4,-5);
  vac8.cot(44,46,1.0000000000000002,1.0000000000000002,'#a6efe4',2.4,8,0);
  {const m=vac8.ra();m.position.copy(nh([64,0,-6]).position);G.add(m);}
  const long9=new K();
  for(let i=-52;i<=52;i++){const yy=80-Math.round(8*(1-Math.pow(i/52,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-42+t*14,cy=80-Math.round(8*(1-Math.pow((cx)/52,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2b83a','#e84a1b','#ffd23a'][t%3]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#f2b83a','#e84a1b','#ffd23a'][t%3],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-28]).position);G.add(m);}
  const tuong10=new K();
  tuong10.hop(-16,16,0,10,14,14,'#6e7a86');
  tuong10.hop(-16,-16,0,10,-13,13,'#6e7a86');
  tuong10.hop(16,16,0,10,-13,13,'#6e7a86');
  tuong10.hop(-15,15,10,10,-13,13,'#6e7a86');
  {const rxF=13,rzF=10;for(let y=11;y<=34;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7a6a56';if(cc!==undefined&&cc!==null)tuong10.set(x,y,z,cc);}}}
  tuong10.cot(34,34,13,10,'#7a6a56',3,0,0);
  {const rxF=10,rzF=9;for(let y=35;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7a6a56';if(cc!==undefined&&cc!==null)tuong10.set(x,y,z,cc);}}}
  tuong10.cot(48,48,10,9,'#7a6a56',3,0,0);
  {const rxF=6.5,rzF=6;for(let y=49;y<=54;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#9fb2c0';if(cc!==undefined&&cc!==null)tuong10.set(x,y,z,cc);}}}
  tuong10.cot(54,54,6.5,6,'#9fb2c0',3,0,0);
  tuong10.hop(-20,-13,18,40,4,4,'#7a6a56');
  tuong10.hop(-20,-20,18,40,-3,3,'#7a6a56');
  tuong10.hop(-13,-13,18,40,-3,3,'#7a6a56');
  tuong10.hop(-19,-14,40,40,-3,3,'#7a6a56');
  tuong10.hop(13,20,18,40,4,4,'#7a6a56');
  tuong10.hop(13,13,18,40,-3,3,'#7a6a56');
  tuong10.hop(20,20,18,40,-3,3,'#7a6a56');
  tuong10.hop(14,19,40,40,-3,3,'#7a6a56');
  tuong10.cot(12,16,4,4,'#f2c67a',2.6,0,12);
  {const m=tuong10.ra();m.position.copy(nh([-62,0,-12]).position);G.add(m);}
  const rong11=new K();
  {const rxF=12,rzF=10;for(let y=26;y<=42;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-52+Math.round(Math.sin(a)*Rz);const cc='#b03a4a';if(cc!==undefined&&cc!==null)rong11.set(x,y,z,cc);}}}
  rong11.cot(42,42,12,10,'#b03a4a',3,0,-52);
  {const rxF=8.4,rzF=7.6;for(let y=43;y<=54;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-50+Math.round(Math.sin(a)*Rz);const cc='#c94a5a';if(cc!==undefined&&cc!==null)rong11.set(x,y,z,cc);}}}
  rong11.cot(54,54,8.4,7.6,'#c94a5a',3,0,-50);
  rong11.hop(-12,-8,52,62,-56,-52,'#f2c67a');
  rong11.hop(8,12,52,62,-56,-52,'#f2c67a');
  rong11.hop(-7,-4,50,53,-41,-40,'#26303c');
  rong11.hop(4,7,50,53,-41,-40,'#26303c');
  rong11.hop(-8,8,42,45,-41,-40,'#f4ead2');
  for(let i=0;i<11;i++){const a=i/10*Math.PI*1.5,cx=Math.round(Math.cos(a)*42),cz=-44+Math.round(Math.sin(a)*15);for(let yy=4;yy<=13;yy++){const st=52;for(let j=0;j<st;j++){const b=j/st*6.2832;rong11.set(cx+Math.round(Math.cos(b)*6.6),yy,cz+Math.round(Math.sin(b)*6.6),'#a83242');}}}
  G.add(rong11.ra());
  return G;}};
