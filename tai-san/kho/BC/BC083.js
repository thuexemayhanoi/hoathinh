// hội phù thủy: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC083',ten:'hội phù thủy',
 cho:{thuHa:[-16,20],vaiPhu:[24,20]},
 may:[{ten:'toan canh',cam:[0,55,228],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-88,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[90,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-50,50,-1,-1,-34,28,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#4a3a6e':'#655294');
  nen1.hop(-50,50,0,48,-35,-35,(x,y)=>y<13?'#241a3a':y===13?'#f2c67a':((x*7+y*11+90)%29===0?'#45346a':'#33264f'));
  nen1.hop(-51,-51,0,48,-35,4,(x,y)=>y<13?'#241a3a'.trim():y===13?'#f2c67a'.trim():((x*7+y*11+90)%29===0?'#45346a':'#33264f'));
  nen1.hop(51,51,0,48,-35,4,(x,y)=>y<13?'#241a3a'.trim():y===13?'#f2c67a'.trim():((x*7+y*11+90)%29===0?'#45346a':'#33264f'));
  nen1.hop(-51,51,49,50,-35,-31,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const bien2=new K();
  bien2.hop(-18,18,41,48,-34,-34,(x,y)=>y===41||y===48||Math.abs(x-(0))===18?'#f2c67a':'#5e4a9e');
  for(let i=0;i<32;i++)if((i*6+288)%7<4)bien2.hop(-16+i,-16+i,43,46,-34+1,-34+1,'#f2c67a');
  G.add(bien2.ra({s:2}));
  const sk3=new K();
  sk3.hop(-32,32,0,4,10,10,'#4a3226');
  sk3.hop(-32,-32,0,4,-9,9,'#4a3226');
  sk3.hop(32,32,0,4,-9,9,'#4a3226');
  sk3.hop(-31,31,4,4,-9,9,'#4a3226');
  sk3.hop(-32,32,4,5,-10,10,(i,j,k)=>Math.floor((i+90)/10)%2?'#6e4a2e':'#4a3226');
  sk3.hop(-32,32,5,6,9,10,'#f2c67a');
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-28,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-20,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-12,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-4,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,4,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,12,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,20,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,28,10);
  {const m=sk3.ra({s:2});m.position.copy(nh([0,0,-40]).position);G.add(m);}
  const rem4=new K();
  rem4.hop(-36,36,5,45,0,0,(i,j)=>Math.floor((i+90)/7)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(-36,-36,5,45,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(36,36,5,45,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(-35,35,45,45,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(-36,36,42,45,0,1,'#f2c67a');
  rem4.hop(-36,-28,5,45,3,3,(i)=>Math.floor((i+90)/5)%2?'#4f3c8c':'#3a2c6e');
  rem4.hop(-36,-36,5,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#4f3c8c':'#3a2c6e');
  rem4.hop(-28,-28,5,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#4f3c8c':'#3a2c6e');
  rem4.hop(-35,-29,45,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#4f3c8c':'#3a2c6e');
  rem4.hop(28,36,5,45,3,3,(i)=>Math.floor((i+90)/5)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(28,28,5,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(36,36,5,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a2c6e':'#4f3c8c');
  rem4.hop(29,35,45,45,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a2c6e':'#4f3c8c');
  {const m=rem4.ra({s:2});m.position.copy(nh([0,0,-64]).position);G.add(m);}
  const vac5=new K();
  {const rxF=9.350000000000001,rzF=9.350000000000001;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#5a4632';if(cc!==undefined&&cc!==null)vac5.set(x,y,z,cc);}}}
  vac5.cot(5,5,9.350000000000001,9.350000000000001,'#5a4632',3.4,0,0);
  {const rxF=y=>12.24+(y-6)*.5,rzF=y=>12.24+(y-6)*.5;for(let y=6;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%6===0)?'#b49ae8':'#2c2450')(x,y,z);if(cc!==undefined&&cc!==null)vac5.set(x,y,z,cc);}}}
  {const rxF=17.34,rzF=17.34;for(let y=25;y<=27;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#b49ae8';if(cc!==undefined&&cc!==null)vac5.set(x,y,z,cc);}}}
  vac5.cot(30,31,13.600000000000001,13.600000000000001,'#7fe8a8',2.6,0,0);
  vac5.cot(32,34,2.2,2.2,'#a6efe4',2.4,-8,-5);
  vac5.cot(35,37,1.9000000000000001,1.9000000000000001,'#a6efe4',2.4,-4,0);
  vac5.cot(38,40,1.6,1.6,'#a6efe4',2.4,0,5);
  vac5.cot(41,43,1.3000000000000003,1.3000000000000003,'#a6efe4',2.4,4,-5);
  vac5.cot(44,46,1.0000000000000002,1.0000000000000002,'#a6efe4',2.4,8,0);
  {const m=vac5.ra();m.position.copy(nh([-66,0,-30]).position);G.add(m);}
  const vac6=new K();
  {const rxF=9.350000000000001,rzF=9.350000000000001;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#5a4632';if(cc!==undefined&&cc!==null)vac6.set(x,y,z,cc);}}}
  vac6.cot(5,5,9.350000000000001,9.350000000000001,'#5a4632',3.4,0,0);
  {const rxF=y=>12.24+(y-6)*.5,rzF=y=>12.24+(y-6)*.5;for(let y=6;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%6===0)?'#7fe8d8':'#2c2450')(x,y,z);if(cc!==undefined&&cc!==null)vac6.set(x,y,z,cc);}}}
  {const rxF=17.34,rzF=17.34;for(let y=25;y<=27;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7fe8d8';if(cc!==undefined&&cc!==null)vac6.set(x,y,z,cc);}}}
  vac6.cot(30,31,13.600000000000001,13.600000000000001,'#7fe8a8',2.6,0,0);
  vac6.cot(32,34,2.2,2.2,'#a6efe4',2.4,-8,-5);
  vac6.cot(35,37,1.9000000000000001,1.9000000000000001,'#a6efe4',2.4,-4,0);
  vac6.cot(38,40,1.6,1.6,'#a6efe4',2.4,0,5);
  vac6.cot(41,43,1.3000000000000003,1.3000000000000003,'#a6efe4',2.4,4,-5);
  vac6.cot(44,46,1.0000000000000002,1.0000000000000002,'#a6efe4',2.4,8,0);
  {const m=vac6.ra();m.position.copy(nh([68,0,-30]).position);G.add(m);}
  const pha7=new K();
  for(let j=0;j<28;j++){const r=Math.max(1.2,5.88*(1-j/28)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#b49ae8');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,5.88*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(-7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<18;j++){const r=Math.max(1.2,5.88*(1-j/18)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha7.ra();m.position.copy(nh([-86,0,6]).position);G.add(m);}
  const pha8=new K();
  for(let j=0;j<28;j++){const r=Math.max(1.2,5.88*(1-j/28)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#7fe8d8');}}
  for(let j=0;j<14;j++){const r=Math.max(1.2,5.88*(1-j/14)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(-7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<18;j++){const r=Math.max(1.2,5.88*(1-j/18)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha8.ra();m.position.copy(nh([88,0,8]).position);G.add(m);}
  const long9=new K();
  for(let i=-63;i<=63;i++){const yy=80-Math.round(8*(1-Math.pow(i/63,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-53+t*17,cy=80-Math.round(8*(1-Math.pow((cx)/63,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#b49ae8','#f2c67a','#7fe8d8'][t%3]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#b49ae8','#f2c67a','#7fe8d8'][t%3],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-16]).position);G.add(m);}
  const ban10=new K();
  ban10.hop(-22,22,23,25,13,13,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban10.hop(-22,-22,23,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban10.hop(22,22,23,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban10.hop(-21,21,25,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban10.hop(-20,-19,0,22,-11,-10,'#33264f');
  ban10.hop(-20,-19,0,22,10,11,'#33264f');
  ban10.hop(19,20,0,22,-11,-10,'#33264f');
  ban10.hop(19,20,0,22,10,11,'#33264f');
  {const m=ban10.ra();m.position.copy(nh([-72,0,24]).position);G.add(m);}
  const ghe11=new K();
  ghe11.hop(-8,8,15,17,8,8,'#5e4a9e');
  ghe11.hop(-8,-8,15,17,-7,7,'#5e4a9e');
  ghe11.hop(8,8,15,17,-7,7,'#5e4a9e');
  ghe11.hop(-7,7,17,17,-7,7,'#5e4a9e');
  ghe11.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe11.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe11.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe11.hop(6,7,0,14,6,7,'#5a4632');
  ghe11.hop(-8,8,28,32,-9,-8,'#5e4a9e');
  ghe11.hop(-8,-7,18,27,-9,-8,'#5e4a9e');
  ghe11.hop(7,8,18,27,-9,-8,'#5e4a9e');
  ghe11.hop(-8,8,21,23,-9,-8,'#5e4a9e');
  {const m=ghe11.ra();m.position.copy(nh([-72,0,44]).position);G.add(m);}
  const ghe12=new K();
  ghe12.hop(-8,8,15,17,8,8,'#5e4a9e');
  ghe12.hop(-8,-8,15,17,-7,7,'#5e4a9e');
  ghe12.hop(8,8,15,17,-7,7,'#5e4a9e');
  ghe12.hop(-7,7,17,17,-7,7,'#5e4a9e');
  ghe12.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe12.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe12.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe12.hop(6,7,0,14,6,7,'#5a4632');
  ghe12.hop(-8,8,28,32,-9,-8,'#5e4a9e');
  ghe12.hop(-8,-7,18,27,-9,-8,'#5e4a9e');
  ghe12.hop(7,8,18,27,-9,-8,'#5e4a9e');
  ghe12.hop(-8,8,21,23,-9,-8,'#5e4a9e');
  {const m=ghe12.ra();m.position.copy(nh([72,0,42]).position);G.add(m);}
  const ban13=new K();
  ban13.hop(-22,22,23,25,13,13,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban13.hop(-22,-22,23,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban13.hop(22,22,23,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban13.hop(-21,21,25,25,-12,12,(i,j,k)=>(i+k+90)%7===0?'#33264f':'#5e4a76');
  ban13.hop(-20,-19,0,22,-11,-10,'#33264f');
  ban13.hop(-20,-19,0,22,10,11,'#33264f');
  ban13.hop(19,20,0,22,-11,-10,'#33264f');
  ban13.hop(19,20,0,22,10,11,'#33264f');
  {const m=ban13.ra();m.position.copy(nh([72,0,22]).position);G.add(m);}
  return G;}};
