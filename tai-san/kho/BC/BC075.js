// nhà phù thủy già: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC075',ten:'nhà phù thủy già',
 cho:{thuHa:[-14,20],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>Math.floor((z+90)/3)%2?'#6e5548':((x+90)%11===0?'#8a6e5a':'#6e5548'));
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#33264a':y===13?'#b49ae8':((x*7+y*11+90)%29===0?'#5e4a76':'#4a3a5e'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#33264a'.trim():y===13?'#b49ae8'.trim():((x*7+y*11+90)%29===0?'#5e4a76':'#4a3a5e'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#33264a'.trim():y===13?'#b49ae8'.trim():((x*7+y*11+90)%29===0?'#5e4a76':'#4a3a5e'));
  nen1.hop(-43,43,43,44,-29,-25,'#b49ae8');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-36,-20,19,37,-28,-28,'#b49ae8');
  cuaSo2.hop(-35,-21,20,36,-28,-28,(x,y)=>(x===-28||y===28)?'#b49ae8':((x+y+90)%9===0?'#ffffff':'#b49ae8'));
  cuaSo2.hop(-37,-19,17,18,-28,-27,'#7fe8d8');
  G.add(cuaSo2.ra({s:2}));
  const cua3=new K();
  cua3.hop(24,36,0,39,-28,-28,'#b49ae8');
  cua3.hop(25,35,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(30))<4?'#bfe3f2':(x%4===0?'#4a3226':'#4a3226'));
  cua3.cot(18,19,1.1,1.1,'#f2c67a',2.4,33,-27);
  G.add(cua3.ra({s:2}));
  const vac4=new K();
  {const rxF=11.55,rzF=11.55;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#5a4632';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  vac4.cot(5,5,11.55,11.55,'#5a4632',3.4,0,0);
  {const rxF=y=>15.12+(y-6)*.5,rzF=y=>15.12+(y-6)*.5;for(let y=6;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j)=>(j%6===0)?'#b49ae8':'#3a2c5e')(x,y,z);if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  {const rxF=21.42,rzF=21.42;for(let y=25;y<=27;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#b49ae8';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  {const rxF=16.8,rzF=16.8;for(let y=30;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7fe8a8';if(cc!==undefined&&cc!==null)vac4.set(x,y,z,cc);}}}
  vac4.cot(32,34,2.2,2.2,'#a6efe4',2.4,-8,-5);
  vac4.cot(35,37,1.9000000000000001,1.9000000000000001,'#a6efe4',2.4,-4,0);
  vac4.cot(38,40,1.6,1.6,'#a6efe4',2.4,0,5);
  vac4.cot(41,43,1.3000000000000003,1.3000000000000003,'#a6efe4',2.4,4,-5);
  vac4.cot(44,46,1.0000000000000002,1.0000000000000002,'#a6efe4',2.4,8,0);
  {const m=vac4.ra();m.position.copy(nh([-46,0,-34]).position);G.add(m);}
  const ke5=new K();
  ke5.hop(-12,-10,0,36,3,3,'#4a3226');
  ke5.hop(-12,-12,0,36,-2,2,'#4a3226');
  ke5.hop(-10,-10,0,36,-2,2,'#4a3226');
  ke5.hop(-11,-11,36,36,-2,2,'#4a3226');
  ke5.hop(10,12,0,36,3,3,'#4a3226');
  ke5.hop(10,10,0,36,-2,2,'#4a3226');
  ke5.hop(12,12,0,36,-2,2,'#4a3226');
  ke5.hop(11,11,36,36,-2,2,'#4a3226');
  ke5.hop(-12,12,35,36,-3,3,'#4a3226');
  ke5.hop(-12,12,0,36,-4,-3,'#5f3a1e');
  ke5.hop(-10,10,2,2,-2,2,'#4a3226');
  ke5.hop(-10,-9,2,6,0,2,'#2c5e4a');
  ke5.hop(-8,-7,2,6,0,2,'#c9a24a');
  ke5.hop(-6,-5,2,6,0,2,'#5e4a76');
  ke5.hop(-4,-3,2,6,0,2,'#2c5e4a');
  ke5.hop(-2,-1,2,6,0,2,'#c9a24a');
  ke5.hop(0,1,2,6,0,2,'#2c5e4a');
  ke5.hop(2,3,2,6,0,2,'#5e4a76');
  ke5.hop(6,7,2,6,0,2,'#2c5e4a');
  ke5.hop(8,9,2,6,0,2,'#5e4a76');
  ke5.hop(-10,10,10,10,-2,2,'#4a3226');
  ke5.hop(-10,-9,10,15,0,2,'#33408a');
  ke5.hop(-8,-7,10,15,0,2,'#7a4fa3');
  ke5.hop(-6,-5,10,15,0,2,'#8e2434');
  ke5.hop(-4,-3,10,15,0,2,'#33408a');
  ke5.hop(-2,-1,10,15,0,2,'#7a4fa3');
  ke5.hop(0,1,10,15,0,2,'#33408a');
  ke5.hop(2,3,10,15,0,2,'#8e2434');
  ke5.hop(4,5,10,15,0,2,'#7a4fa3');
  ke5.hop(8,9,10,15,0,2,'#8e2434');
  ke5.hop(-10,10,18,18,-2,2,'#4a3226');
  ke5.hop(-10,-9,18,24,0,2,'#2c5e4a');
  ke5.hop(-8,-7,18,24,0,2,'#c9a24a');
  ke5.hop(-6,-5,18,24,0,2,'#5e4a76');
  ke5.hop(-4,-3,18,24,0,2,'#2c5e4a');
  ke5.hop(-2,-1,18,24,0,2,'#c9a24a');
  ke5.hop(0,1,18,24,0,2,'#2c5e4a');
  ke5.hop(2,3,18,24,0,2,'#5e4a76');
  ke5.hop(4,5,18,24,0,2,'#c9a24a');
  ke5.hop(6,7,18,24,0,2,'#2c5e4a');
  ke5.hop(-10,10,26,26,-2,2,'#4a3226');
  ke5.hop(-10,-9,26,30,0,2,'#33408a');
  ke5.hop(-8,-7,26,30,0,2,'#7a4fa3');
  ke5.hop(-6,-5,26,30,0,2,'#8e2434');
  ke5.hop(-4,-3,26,30,0,2,'#8e2434');
  ke5.hop(-2,-1,26,30,0,2,'#7a4fa3');
  ke5.hop(0,1,26,30,0,2,'#33408a');
  ke5.hop(2,3,26,30,0,2,'#8e2434');
  ke5.hop(4,5,26,30,0,2,'#7a4fa3');
  ke5.hop(6,7,26,30,0,2,'#33408a');
  ke5.hop(8,9,26,30,0,2,'#8e2434');
  {const m=ke5.ra({s:2});m.position.copy(nh([44,0,-44]).position);G.add(m);}
  const ban6=new K();
  ban6.hop(-23,23,23,25,14,14,(i,j,k)=>(i+k+90)%7===0?'#4a3226':'#6e4a2e');
  ban6.hop(-23,-23,23,25,-13,13,(i,j,k)=>(i+k+90)%7===0?'#4a3226':'#6e4a2e');
  ban6.hop(23,23,23,25,-13,13,(i,j,k)=>(i+k+90)%7===0?'#4a3226':'#6e4a2e');
  ban6.hop(-22,22,25,25,-13,13,(i,j,k)=>(i+k+90)%7===0?'#4a3226':'#6e4a2e');
  ban6.hop(-21,-20,0,22,-12,-11,'#4a3226');
  ban6.hop(-21,-20,0,22,11,12,'#4a3226');
  ban6.hop(20,21,0,22,-12,-11,'#4a3226');
  ban6.hop(20,21,0,22,11,12,'#4a3226');
  {const m=ban6.ra();m.position.copy(nh([34,0,-6]).position);G.add(m);}
  const ghe7=new K();
  ghe7.hop(-8,8,15,17,8,8,'#5e4a76');
  ghe7.hop(-8,-8,15,17,-7,7,'#5e4a76');
  ghe7.hop(8,8,15,17,-7,7,'#5e4a76');
  ghe7.hop(-7,7,17,17,-7,7,'#5e4a76');
  ghe7.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe7.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe7.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe7.hop(6,7,0,14,6,7,'#5a4632');
  ghe7.hop(-8,8,28,32,-9,-8,'#5e4a76');
  ghe7.hop(-8,-7,18,27,-9,-8,'#5e4a76');
  ghe7.hop(7,8,18,27,-9,-8,'#5e4a76');
  ghe7.hop(-8,8,21,23,-9,-8,'#5e4a76');
  {const m=ghe7.ra();m.position.copy(nh([44,0,14]).position);G.add(m);}
  const giuong8=new K();
  giuong8.hop(-11,11,0,5,16,16,'#8a5a34');
  giuong8.hop(-11,-11,0,5,-15,15,'#8a5a34');
  giuong8.hop(11,11,0,5,-15,15,'#8a5a34');
  giuong8.hop(-10,10,5,5,-15,15,'#8a5a34');
  giuong8.hop(-10,10,6,8,16,16,'#f4ead2');
  giuong8.hop(-10,-10,6,8,-15,15,'#f4ead2');
  giuong8.hop(10,10,6,8,-15,15,'#f4ead2');
  giuong8.hop(-9,9,8,8,-15,15,'#f4ead2');
  giuong8.hop(-10,10,9,10,-8,16,(i,j,k)=>(i+k+90)%9===0?'#ffffff':'#7a4fa3');
  giuong8.hop(-11,11,6,19,-16,-16,'#7a4a26');
  giuong8.hop(-11,-11,6,19,-17,-17,'#7a4a26');
  giuong8.hop(11,11,6,19,-17,-17,'#7a4a26');
  giuong8.hop(-10,10,19,19,-17,-17,'#7a4a26');
  giuong8.hop(-8,-2,9,12,-15,-9,'#ffffff');
  giuong8.hop(2,8,9,12,-15,-9,'#fff6e8');
  {const m=giuong8.ra({s:2});m.position.copy(nh([-58,0,16]).position);G.add(m);}
  const long9=new K();
  for(let i=-50;i<=50;i++){const yy=76-Math.round(8*(1-Math.pow(i/50,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-40+t*13,cy=76-Math.round(8*(1-Math.pow((cx)/50,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#b49ae8','#7fe8d8','#f2b83a'][t%3]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#b49ae8','#7fe8d8','#f2b83a'][t%3],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-24]).position);G.add(m);}
  const pha10=new K();
  for(let j=0;j<24;j++){const r=Math.max(1.2,5.04*(1-j/24)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#b49ae8');}}
  for(let j=0;j<12;j++){const r=Math.max(1.2,5.04*(1-j/12)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<15;j++){const r=Math.max(1.2,5.04*(1-j/15)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha10.set(6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha10.ra();m.position.copy(nh([76,0,-30]).position);G.add(m);}
  const nam11=new K();
  nam11.cot(0,12,4.08,4.08,'#f4ead2',3,0,0);
  {const rxF=y=>12-(y-12)*1.1,rzF=y=>12-(y-12)*1.1;for(let y=12;y<=19;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i*i+k*k+90)%19===0?'#ffffff':'#7a4fa3')(x,y,z);if(cc!==undefined&&cc!==null)nam11.set(x,y,z,cc);}}}
  nam11.cot(19,19,y=>12-(y-12)*1.1,y=>12-(y-12)*1.1,(i,j,k)=>(i*i+k*k+90)%19===0?'#ffffff':'#7a4fa3',2.8,0,0);
  {const m=nam11.ra();m.position.copy(nh([72,0,18]).position);G.add(m);}
  const tham12=new K();
  tham12.hop(-27,27,0,0,-15,15,(i,j,k)=>Math.abs(i)>24||Math.abs(k)>12?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#4a3a6e':'#b49ae8');
  {const m=tham12.ra();m.position.copy(nh([6,0,-2]).position);G.add(m);}
  return G;}};
