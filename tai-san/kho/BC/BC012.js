// tiệm bán gói sức mạnh: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC012',ten:'tiệm bán gói sức mạnh',
 cho:{thuHa:[-14,20],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#4a3a6e':'#6e5a9e');
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#1e1838':y===13?'#f2c67a':((x*7+y*11+90)%29===0?'#4a3a7a':'#2c2450'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#1e1838'.trim():y===13?'#f2c67a'.trim():((x*7+y*11+90)%29===0?'#4a3a7a':'#2c2450'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#1e1838'.trim():y===13?'#f2c67a'.trim():((x*7+y*11+90)%29===0?'#4a3a7a':'#2c2450'));
  nen1.hop(-43,43,43,44,-29,-25,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-38,-22,15,35,-28,-28,'#f2c67a');
  cuaSo2.hop(-37,-23,16,34,-28,-28,(x,y)=>(x===-30||y===25)?'#f2c67a':((x+y+90)%9===0?'#ffffff':'#7fe8d8'));
  cuaSo2.hop(-39,-21,13,14,-28,-27,'#f2621b');
  G.add(cuaSo2.ra({s:2}));
  const bien3=new K();
  bien3.hop(-18,18,34,41,-28,-28,(x,y)=>y===34||y===41||Math.abs(x-(0))===18?'#fff3d6':'#f2621b');
  for(let i=0;i<32;i++)if((i*3+280)%7<4)bien3.hop(-16+i,-16+i,36,39,-28+1,-28+1,'#fff3d6');
  G.add(bien3.ra({s:2}));
  const quay4=new K();
  quay4.hop(-19,19,0,12,6,6,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#5a3a7a');
  quay4.hop(-19,-19,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#5a3a7a');
  quay4.hop(19,19,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#5a3a7a');
  quay4.hop(-18,18,12,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#5a3a7a');
  quay4.hop(-20,20,12,14,6,6,'#d9dde0');
  quay4.hop(-20,-20,12,14,-5,5,'#d9dde0');
  quay4.hop(20,20,12,14,-5,5,'#d9dde0');
  quay4.hop(-19,19,14,14,-5,5,'#d9dde0');
  quay4.cot(14,16,1.7,1.7,'#f2c67a',3,-14,-2);
  quay4.cot(14,18,1.7,1.7,'#159a97',3,-6,2);
  quay4.cot(14,18,1.7,1.7,'#e8e2d2',3,2,-2);
  quay4.cot(14,16,1.7,1.7,'#d94f7a',3,10,2);
  {const m=quay4.ra({s:2});m.position.copy(nh([10,0,-36]).position);G.add(m);}
  const gia5=new K();
  gia5.hop(-11,-10,0,33,-4,4,'#6e7a86');
  gia5.hop(10,10,0,33,-4,4,'#6e7a86');
  gia5.hop(-11,11,2,2,-4,4,'#9fb2c0');
  gia5.cot(2,6,1.8,1.8,'#f2621b',2.8,-7,-2);
  gia5.cot(2,7,1.8,1.8,'#7fe8d8',2.8,-2,2);
  gia5.cot(2,8,1.8,1.8,'#f2b83a',2.8,2,-2);
  gia5.cot(2,8,1.8,1.8,'#d94f7a',2.8,6,2);
  gia5.cot(2,6,1.8,1.8,'#f2621b',2.8,11,-2);
  gia5.hop(-11,11,10,10,-4,4,'#9fb2c0');
  gia5.cot(10,14,1.8,1.8,'#7fe8d8',2.8,-7,-2);
  gia5.cot(10,15,1.8,1.8,'#f2b83a',2.8,-2,2);
  gia5.cot(10,16,1.8,1.8,'#d94f7a',2.8,2,-2);
  gia5.cot(10,14,1.8,1.8,'#f2621b',2.8,6,2);
  gia5.cot(10,14,1.8,1.8,'#7fe8d8',2.8,11,-2);
  gia5.hop(-11,11,17,17,-4,4,'#9fb2c0');
  gia5.cot(18,22,1.8,1.8,'#f2b83a',2.8,-7,-2);
  gia5.cot(18,23,1.8,1.8,'#d94f7a',2.8,-2,2);
  gia5.cot(18,22,1.8,1.8,'#f2621b',2.8,2,-2);
  gia5.cot(18,22,1.8,1.8,'#7fe8d8',2.8,6,2);
  gia5.cot(18,22,1.8,1.8,'#f2b83a',2.8,11,-2);
  gia5.hop(-11,11,24,24,-4,4,'#9fb2c0');
  gia5.cot(25,30,1.8,1.8,'#d94f7a',2.8,-7,-2);
  gia5.cot(25,29,1.8,1.8,'#f2621b',2.8,-2,2);
  gia5.cot(25,30,1.8,1.8,'#7fe8d8',2.8,2,-2);
  gia5.cot(25,30,1.8,1.8,'#f2b83a',2.8,6,2);
  gia5.cot(25,30,1.8,1.8,'#d94f7a',2.8,11,-2);
  {const m=gia5.ra({s:2});m.position.copy(nh([-62,0,-40]).position);G.add(m);}
  const gia6=new K();
  gia6.hop(-10,-10,0,30,-4,4,'#6e7a86');
  gia6.hop(9,10,0,30,-4,4,'#6e7a86');
  gia6.hop(-10,10,2,2,-4,4,'#9fb2c0');
  gia6.cot(2,6,1.8,1.8,'#7fe8a8',2.8,-6,-2);
  gia6.cot(2,7,1.8,1.8,'#ffa02c',2.8,-2,2);
  gia6.cot(2,8,1.8,1.8,'#7fc4e8',2.8,3,-2);
  gia6.cot(2,8,1.8,1.8,'#ffffff',2.8,8,2);
  gia6.cot(2,6,1.8,1.8,'#7fe8a8',2.8,12,-2);
  gia6.hop(-10,10,10,10,-4,4,'#9fb2c0');
  gia6.cot(10,14,1.8,1.8,'#ffa02c',2.8,-6,-2);
  gia6.cot(10,15,1.8,1.8,'#7fc4e8',2.8,-2,2);
  gia6.cot(10,16,1.8,1.8,'#ffffff',2.8,3,-2);
  gia6.cot(10,14,1.8,1.8,'#7fe8a8',2.8,8,2);
  gia6.cot(10,14,1.8,1.8,'#ffa02c',2.8,12,-2);
  gia6.hop(-10,10,17,17,-4,4,'#9fb2c0');
  gia6.cot(18,22,1.8,1.8,'#7fc4e8',2.8,-6,-2);
  gia6.cot(18,23,1.8,1.8,'#ffffff',2.8,-2,2);
  gia6.cot(18,22,1.8,1.8,'#7fe8a8',2.8,3,-2);
  gia6.cot(18,22,1.8,1.8,'#ffa02c',2.8,8,2);
  gia6.cot(18,22,1.8,1.8,'#7fc4e8',2.8,12,-2);
  gia6.hop(-10,10,24,24,-4,4,'#9fb2c0');
  gia6.cot(25,30,1.8,1.8,'#ffffff',2.8,-6,-2);
  gia6.cot(25,29,1.8,1.8,'#7fe8a8',2.8,-2,2);
  gia6.cot(25,30,1.8,1.8,'#ffa02c',2.8,3,-2);
  gia6.cot(25,30,1.8,1.8,'#7fc4e8',2.8,8,2);
  gia6.cot(25,30,1.8,1.8,'#ffffff',2.8,12,-2);
  {const m=gia6.ra({s:2});m.position.copy(nh([66,0,-42]).position);G.add(m);}
  const pha7=new K();
  for(let j=0;j<30;j++){const r=Math.max(1.2,6.3*(1-j/30)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#7fe8d8');}}
  for(let j=0;j<15;j++){const r=Math.max(1.2,6.3*(1-j/15)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(-8+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<19;j++){const r=Math.max(1.2,6.3*(1-j/19)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha7.set(7+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha7.ra();m.position.copy(nh([-70,0,6]).position);G.add(m);}
  const pha8=new K();
  for(let j=0;j<24;j++){const r=Math.max(1.2,5.04*(1-j/24)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(0+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#f2b83a');}}
  for(let j=0;j<12;j++){const r=Math.max(1.2,5.04*(1-j/12)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(-6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#a6efe4');}}
  for(let j=0;j<15;j++){const r=Math.max(1.2,5.04*(1-j/15)),st=Math.max(10,Math.round(8.8*r));for(let i=0;i<st;i++){const a=i/st*6.2832;pha8.set(6+Math.round(Math.cos(a)*r),j,Math.round(Math.sin(a)*r),'#5fd4c8');}}
  {const m=pha8.ra();m.position.copy(nh([74,0,10]).position);G.add(m);}
  const long9=new K();
  for(let i=-55;i<=55;i++){const yy=72-Math.round(8*(1-Math.pow(i/55,2)));long9.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-45+t*15,cy=72-Math.round(8*(1-Math.pow((cx)/55,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long9.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#7fe8d8','#f2b83a'][t%3]);}}long9.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#7fe8d8','#f2b83a'][t%3],2.8,cx,0);long9.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long9.ra();m.position.copy(nh([0,0,-18]).position);G.add(m);}
  const tham10=new K();
  tham10.hop(-28,28,0,0,-14,14,(i,j,k)=>Math.abs(i)>25||Math.abs(k)>11?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#5a3a7a':'#f2621b');
  {const m=tham10.ra();m.position.copy(nh([0,0,-2]).position);G.add(m);}
  const tuong11=new K();
  tuong11.hop(-17,17,0,10,14,14,'#6e7a86');
  tuong11.hop(-17,-17,0,10,-13,13,'#6e7a86');
  tuong11.hop(17,17,0,10,-13,13,'#6e7a86');
  tuong11.hop(-16,16,10,10,-13,13,'#6e7a86');
  {const rxF=13,rzF=10;for(let y=11;y<=34;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#8d99a5';if(cc!==undefined&&cc!==null)tuong11.set(x,y,z,cc);}}}
  tuong11.cot(34,34,13,10,'#8d99a5',3,0,0);
  {const rxF=10,rzF=9;for(let y=35;y<=48;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#8d99a5';if(cc!==undefined&&cc!==null)tuong11.set(x,y,z,cc);}}}
  tuong11.cot(48,48,10,9,'#8d99a5',3,0,0);
  {const rxF=6.5,rzF=6;for(let y=49;y<=62;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#9fb2c0';if(cc!==undefined&&cc!==null)tuong11.set(x,y,z,cc);}}}
  tuong11.cot(62,62,6.5,6,'#9fb2c0',3,0,0);
  tuong11.hop(-20,-13,18,40,4,4,'#8d99a5');
  tuong11.hop(-20,-20,18,40,-3,3,'#8d99a5');
  tuong11.hop(-13,-13,18,40,-3,3,'#8d99a5');
  tuong11.hop(-19,-14,40,40,-3,3,'#8d99a5');
  tuong11.hop(13,20,18,40,4,4,'#8d99a5');
  tuong11.hop(13,13,18,40,-3,3,'#8d99a5');
  tuong11.hop(20,20,18,40,-3,3,'#8d99a5');
  tuong11.hop(14,19,40,40,-3,3,'#8d99a5');
  tuong11.cot(12,16,4,4,'#f2c67a',2.6,0,12);
  {const m=tuong11.ra();m.position.copy(nh([-46,0,-48]).position);G.add(m);}
  return G;}};
