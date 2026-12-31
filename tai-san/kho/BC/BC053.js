// hang bí mật: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC053',ten:'hang bí mật',
 cho:{thuHa:[-14,18],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,58,224],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-84,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[86,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-46,46,-1,-1,-32,26,(x,y,z)=>(x*5+z*3+90)%7===0?'#655a7a':'#4a4258');
  nen1.hop(-46,46,0,46,-33,-33,(x,y)=>y<13?'#2c2638':y===13?'#7fe8d8':((x*5+y*3+90)%19===0?'#554a6e':'#3a3448'));
  nen1.hop(-47,-47,0,46,-33,4,(x,y)=>y<13?'#2c2638'.trim():y===13?'#7fe8d8'.trim():((x*5+y*3+90)%19===0?'#554a6e':'#3a3448'));
  nen1.hop(47,47,0,46,-33,4,(x,y)=>y<13?'#2c2638'.trim():y===13?'#7fe8d8'.trim():((x*5+y*3+90)%19===0?'#554a6e':'#3a3448'));
  nen1.hop(-47,47,47,48,-33,-29,'#7fe8d8');
  for(let i=0;i<14;i++){const cx=-40+i*6,hh=6+((i*7)%9);for(let j=0;j<hh;j++){const r=Math.max(.8,3.4-j*.32);nen1.cot(46-j,46-j,r,r,(i%3===0?'#554a6e':'#3a3448'),2.4,cx,-29+(i%3)*3);}}
  for(let i=0;i<10;i++){const cx=-38+i*8;nen1.cot(0,3+((i*5)%6),2.6,2.6,'#554a6e',2.4,cx,-28);}
  G.add(nen1.ra({s:2}));
  const pha2=new K();
  for(let j=0;j<34;j++){const r=Math.max(1.2,7.14*(1-j/34)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha2.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#7fe8d8');}}
  for(let j=0;j<17;j++){const r=Math.max(1.2,7.14*(1-j/17)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha2.set(-9+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<22;j++){const r=Math.max(1.2,7.14*(1-j/22)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha2.set(8+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha2.ra();m.position.copy(nh([-66,0,-36]).position);G.add(m);}
  const pha3=new K();
  for(let j=0;j<28;j++){const r=Math.max(1.2,5.88*(1-j/28)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha3.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#b49ae8');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,5.88*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha3.set(-7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<18;j++){const r=Math.max(1.2,5.88*(1-j/18)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha3.set(7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha3.ra();m.position.copy(nh([68,0,-34]).position);G.add(m);}
  const pha4=new K();
  for(let j=0;j<22;j++){const r=Math.max(1.2,4.62*(1-j/22)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#7fc4e8');}}
  for(let j=0;j<11;j++){const r=Math.max(1.2,4.62*(1-j/11)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,4.62*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha4.set(5+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha4.ra();m.position.copy(nh([-80,0,10]).position);G.add(m);}
  const pha5=new K();
  for(let j=0;j<24;j++){const r=Math.max(1.2,5.04*(1-j/24)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#7fe8d8');}}
  for(let j=0;j<12;j++){const r=Math.max(1.2,5.04*(1-j/12)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<15;j++){const r=Math.max(1.2,5.04*(1-j/15)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha5.set(6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha5.ra();m.position.copy(nh([82,0,14]).position);G.add(m);}
  const da6=new K();
  {const rxF=y=>17-(y)*.42,rzF=y=>13.600000000000001-y*.3;for(let y=0;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#3a3448':'#554a6e')(x,y,z);if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(17,17,y=>17-(y)*.42,y=>13.600000000000001-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#3a3448':'#554a6e',2.4,0,0);
  {const rxF=9.350000000000001,rzF=8.5;for(let y=0;y<=8;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#3a3448';if(cc!==undefined&&cc!==null)da6.set(x,y,z,cc);}}}
  da6.cot(8,8,9.350000000000001,8.5,'#3a3448',2.4,8,4);
  {const m=da6.ra();m.position.copy(nh([-44,0,-44]).position);G.add(m);}
  const da7=new K();
  {const rxF=y=>15-(y)*.42,rzF=y=>12.0-y*.3;for(let y=0;y<=15;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%7===0?'#453c58':'#655a7a')(x,y,z);if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(15,15,y=>15-(y)*.42,y=>12.0-y*.3,(i,j,k)=>(i+j+k+90)%7===0?'#453c58':'#655a7a',2.4,0,0);
  {const rxF=8.25,rzF=7.5;for(let y=0;y<=7;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=4+Math.round(Math.sin(a)*Rz);const cc='#453c58';if(cc!==undefined&&cc!==null)da7.set(x,y,z,cc);}}}
  da7.cot(7,7,8.25,7.5,'#453c58',2.4,7,4);
  {const m=da7.ra();m.position.copy(nh([48,0,-46]).position);G.add(m);}
  const thung8=new K();
  thung8.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.cot(15,18,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung8.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.cot(15,18,5.6,5.6,'#f2c67a',2.8,10,0);
  thung8.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.cot(31,34,5.6,5.6,'#f2c67a',2.8,-10,0);
  thung8.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#7a5a38');
  thung8.cot(31,34,5.6,5.6,'#f2c67a',2.8,10,0);
  {const m=thung8.ra();m.position.copy(nh([-58,0,-8]).position);G.add(m);}
  const tuong9=new K();
  tuong9.hop(-18,18,0,10,14,14,'#6e7a86');
  tuong9.hop(-18,-18,0,10,-13,13,'#6e7a86');
  tuong9.hop(18,18,0,10,-13,13,'#6e7a86');
  tuong9.hop(-17,17,10,10,-13,13,'#6e7a86');
  {const rxF=13,rzF=10;for(let y=11;y<=34;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#6e7a86';if(cc!==undefined&&cc!==null)tuong9.set(x,y,z,cc);}}}
  tuong9.cot(34,34,13,10,'#6e7a86',3,0,0);
  {const rxF=10,rzF=9;for(let y=35;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#6e7a86';if(cc!==undefined&&cc!==null)tuong9.set(x,y,z,cc);}}}
  tuong9.cot(48,48,10,9,'#6e7a86',3,0,0);
  {const rxF=6.5,rzF=6;for(let y=49;y<=58;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#9fb2c0';if(cc!==undefined&&cc!==null)tuong9.set(x,y,z,cc);}}}
  tuong9.cot(58,58,6.5,6,'#9fb2c0',3,0,0);
  tuong9.hop(-20,-13,18,40,4,4,'#6e7a86');
  tuong9.hop(-20,-20,18,40,-3,3,'#6e7a86');
  tuong9.hop(-13,-13,18,40,-3,3,'#6e7a86');
  tuong9.hop(-19,-14,40,40,-3,3,'#6e7a86');
  tuong9.hop(13,20,18,40,4,4,'#6e7a86');
  tuong9.hop(13,13,18,40,-3,3,'#6e7a86');
  tuong9.hop(20,20,18,40,-3,3,'#6e7a86');
  tuong9.hop(14,19,40,40,-3,3,'#6e7a86');
  tuong9.cot(12,16,4,4,'#f2c67a',2.6,0,12);
  {const m=tuong9.ra();m.position.copy(nh([52,0,-14]).position);G.add(m);}
  const long10=new K();
  for(let i=-50;i<=50;i++){const yy=78-Math.round(8*(1-Math.pow(i/50,2)));long10.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-40+t*13,cy=78-Math.round(8*(1-Math.pow((cx)/50,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long10.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#7fe8d8','#b49ae8','#f2b83a'][t%3]);}}long10.cot(cy+6,cy+6,3.4,3.4,['#7fe8d8','#b49ae8','#f2b83a'][t%3],2.8,cx,0);long10.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long10.ra();m.position.copy(nh([0,0,-30]).position);G.add(m);}
  return G;}};
