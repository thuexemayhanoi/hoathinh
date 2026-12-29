// phòng photo: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC023',ten:'phòng photo',
 cho:{thuHa:[-14,20],vaiPhu:[22,20]},
 may:[{ten:'toan canh',cam:[0,59,218],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-78,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[80,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-40,40,-1,-1,-28,24,(x,y,z)=>(x%6===0||z%6===0)?'#e4eaee':'#c8d0d4');
  nen1.hop(-40,40,0,42,-29,-29,(x,y)=>y<13?'#2e6fb7':y===13?'#f4ead2':((x*5+y*3+90)%19===0?'#d8e2e8':'#eef2f4'));
  nen1.hop(-41,-41,0,42,-29,4,(x,y)=>y<13?'#2e6fb7'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#d8e2e8':'#eef2f4'));
  nen1.hop(41,41,0,42,-29,4,(x,y)=>y<13?'#2e6fb7'.trim():y===13?'#f4ead2'.trim():((x*5+y*3+90)%19===0?'#d8e2e8':'#eef2f4'));
  nen1.hop(-41,41,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(20,36,19,36,-28,-28,'#f4ead2');
  cuaSo2.hop(21,35,20,35,-28,-28,(x,y)=>(x===28||y===27)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#bfe3f2'));
  cuaSo2.hop(19,37,17,18,-28,-27,'#f2621b');
  G.add(cuaSo2.ra({s:2}));
  const cua3=new K();
  cua3.hop(-36,-24,0,39,-28,-28,'#f4ead2');
  cua3.hop(-35,-25,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(-30))<4?'#bfe3f2':(x%4===0?'#33404f':'#33404f'));
  cua3.cot(18,19,1.1,1.1,'#f2c67a',2.4,-27,-27);
  G.add(cua3.ra({s:2}));
  const bien4=new K();
  bien4.hop(-15,15,35,42,-28,-28,(x,y)=>y===35||y===42||Math.abs(x-(0))===15?'#ffffff':'#2e6fb7');
  for(let i=0;i<26;i++)if((i*5+282)%7<4)bien4.hop(-13+i,-13+i,37,40,-28+1,-28+1,'#ffffff');
  G.add(bien4.ra({s:2}));
  const photo5=new K();
  photo5.hop(-15,15,0,17,10,10,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo5.hop(-15,-15,0,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo5.hop(15,15,0,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo5.hop(-14,14,17,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo5.hop(-15,15,18,20,10,10,'#c8d0d4');
  photo5.hop(-15,-15,18,20,-9,9,'#c8d0d4');
  photo5.hop(15,15,18,20,-9,9,'#c8d0d4');
  photo5.hop(-14,14,20,20,-9,9,'#c8d0d4');
  photo5.hop(-12,8,20,21,-7,7,'#f7f9f7');
  photo5.hop(-15,-7,9,10,10,17,'#9fb2c0');
  photo5.hop(-13,-7,10,11,12,16,'#ffffff');
  photo5.hop(7,13,14,19,10,11,'#26303c');
  photo5.hop(8,12,16,18,12,12,'#7fe8a8');
  photo5.cot(13,14,0.8,0.8,'#c93a2a',2.4,8,12);
  photo5.cot(13,14,0.8,0.8,'#f2b83a',2.4,10,12);
  photo5.cot(13,14,0.8,0.8,'#3f9e4d',2.4,12,12);
  photo5.cot(13,14,0.8,0.8,'#2e6fb7',2.4,14,12);
  {const m=photo5.ra({s:2});m.position.copy(nh([-38,0,-34]).position);G.add(m);}
  const photo6=new K();
  photo6.hop(-11,11,0,17,10,10,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo6.hop(-11,-11,0,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo6.hop(11,11,0,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo6.hop(-10,10,17,17,-9,9,(i,j)=>(j%11===0)?'#b9c2c8':'#e8ecee');
  photo6.hop(-11,11,18,20,10,10,'#c8d0d4');
  photo6.hop(-11,-11,18,20,-9,9,'#c8d0d4');
  photo6.hop(11,11,18,20,-9,9,'#c8d0d4');
  photo6.hop(-10,10,20,20,-9,9,'#c8d0d4');
  photo6.hop(-8,4,20,21,-7,7,'#f7f9f7');
  photo6.hop(-11,-3,9,10,10,17,'#9fb2c0');
  photo6.hop(-9,-3,10,11,12,16,'#ffffff');
  photo6.hop(3,9,14,19,10,11,'#26303c');
  photo6.hop(4,8,16,18,12,12,'#7fe8a8');
  photo6.cot(13,14,0.8,0.8,'#c93a2a',2.4,4,12);
  photo6.cot(13,14,0.8,0.8,'#f2b83a',2.4,6,12);
  photo6.cot(13,14,0.8,0.8,'#3f9e4d',2.4,8,12);
  photo6.cot(13,14,0.8,0.8,'#2e6fb7',2.4,10,12);
  {const m=photo6.ra({s:2});m.position.copy(nh([34,0,-38]).position);G.add(m);}
  const quay7=new K();
  quay7.hop(-16,16,0,12,6,6,(i,j)=>(i+j+90)%8===0?'#f2621b':'#33404f');
  quay7.hop(-16,-16,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2621b':'#33404f');
  quay7.hop(16,16,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2621b':'#33404f');
  quay7.hop(-15,15,12,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2621b':'#33404f');
  quay7.hop(-17,17,12,14,6,6,'#d9dde0');
  quay7.hop(-17,-17,12,14,-5,5,'#d9dde0');
  quay7.hop(17,17,12,14,-5,5,'#d9dde0');
  quay7.hop(-16,16,14,14,-5,5,'#d9dde0');
  quay7.cot(14,16,1.7,1.7,'#f2c67a',3,-11,-2);
  quay7.cot(14,18,1.7,1.7,'#159a97',3,-3,2);
  quay7.cot(14,18,1.7,1.7,'#e8e2d2',3,5,-2);
  {const m=quay7.ra({s:2});m.position.copy(nh([8,0,-6]).position);G.add(m);}
  const gia8=new K();
  gia8.hop(-10,-9,0,31,-4,4,'#6e7a86');
  gia8.hop(8,9,0,31,-4,4,'#6e7a86');
  gia8.hop(-10,10,2,2,-4,4,'#9fb2c0');
  gia8.cot(2,6,1.8,1.8,'#ffffff',2.8,-6,-2);
  gia8.cot(2,7,1.8,1.8,'#f4ead2',2.8,-1,2);
  gia8.cot(2,8,1.8,1.8,'#dfe5e8',2.8,4,-2);
  gia8.cot(2,8,1.8,1.8,'#7fc4e8',2.8,8,2);
  gia8.cot(2,6,1.8,1.8,'#ffffff',2.8,12,-2);
  gia8.hop(-10,10,10,10,-4,4,'#9fb2c0');
  gia8.cot(10,14,1.8,1.8,'#f4ead2',2.8,-6,-2);
  gia8.cot(10,15,1.8,1.8,'#dfe5e8',2.8,-1,2);
  gia8.cot(10,16,1.8,1.8,'#7fc4e8',2.8,4,-2);
  gia8.cot(10,14,1.8,1.8,'#ffffff',2.8,8,2);
  gia8.cot(10,14,1.8,1.8,'#f4ead2',2.8,12,-2);
  gia8.hop(-10,10,17,17,-4,4,'#9fb2c0');
  gia8.cot(18,22,1.8,1.8,'#dfe5e8',2.8,-6,-2);
  gia8.cot(18,23,1.8,1.8,'#7fc4e8',2.8,-1,2);
  gia8.cot(18,22,1.8,1.8,'#ffffff',2.8,4,-2);
  gia8.cot(18,22,1.8,1.8,'#f4ead2',2.8,8,2);
  gia8.cot(18,22,1.8,1.8,'#dfe5e8',2.8,12,-2);
  gia8.hop(-10,10,24,24,-4,4,'#9fb2c0');
  gia8.cot(25,30,1.8,1.8,'#7fc4e8',2.8,-6,-2);
  gia8.cot(25,29,1.8,1.8,'#ffffff',2.8,-1,2);
  gia8.cot(25,30,1.8,1.8,'#f4ead2',2.8,4,-2);
  gia8.cot(25,30,1.8,1.8,'#dfe5e8',2.8,8,2);
  gia8.cot(25,30,1.8,1.8,'#7fc4e8',2.8,12,-2);
  {const m=gia8.ra({s:2});m.position.copy(nh([-68,0,-44]).position);G.add(m);}
  const gia9=new K();
  gia9.hop(-9,-8,0,28,-4,4,'#6e7a86');
  gia9.hop(8,8,0,28,-4,4,'#6e7a86');
  gia9.hop(-9,9,2,2,-4,4,'#9fb2c0');
  gia9.cot(2,6,1.8,1.8,'#f2b83a',2.8,-5,-2);
  gia9.cot(2,7,1.8,1.8,'#ffffff',2.8,0,2);
  gia9.cot(2,8,1.8,1.8,'#d94f7a',2.8,4,-2);
  gia9.cot(2,8,1.8,1.8,'#a6efe4',2.8,8,2);
  gia9.cot(2,6,1.8,1.8,'#f2b83a',2.8,13,-2);
  gia9.hop(-9,9,10,10,-4,4,'#9fb2c0');
  gia9.cot(10,14,1.8,1.8,'#ffffff',2.8,-5,-2);
  gia9.cot(10,15,1.8,1.8,'#d94f7a',2.8,0,2);
  gia9.cot(10,16,1.8,1.8,'#a6efe4',2.8,4,-2);
  gia9.cot(10,14,1.8,1.8,'#f2b83a',2.8,8,2);
  gia9.cot(10,14,1.8,1.8,'#ffffff',2.8,13,-2);
  gia9.hop(-9,9,17,17,-4,4,'#9fb2c0');
  gia9.cot(18,22,1.8,1.8,'#d94f7a',2.8,-5,-2);
  gia9.cot(18,23,1.8,1.8,'#a6efe4',2.8,0,2);
  gia9.cot(18,22,1.8,1.8,'#f2b83a',2.8,4,-2);
  gia9.cot(18,22,1.8,1.8,'#ffffff',2.8,8,2);
  gia9.cot(18,22,1.8,1.8,'#d94f7a',2.8,13,-2);
  {const m=gia9.ra({s:2});m.position.copy(nh([70,0,-8]).position);G.add(m);}
  const thung10=new K();
  thung10.hop(-20,0,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(-20,-20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(-19,-1,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.cot(15,18,5.6,5.6,'#ffffff',2.8,-10,0);
  thung10.hop(0,20,0,14,10,10,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(0,0,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(20,20,0,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(1,19,14,14,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.cot(15,18,5.6,5.6,'#ffffff',2.8,10,0);
  thung10.hop(-20,0,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(-20,-20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(-19,-1,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.cot(31,34,5.6,5.6,'#ffffff',2.8,-10,0);
  thung10.hop(0,20,16,30,10,10,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(0,0,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(20,20,16,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.hop(1,19,30,30,-9,9,(i,j)=>(j%5===0)?'#a67c44':'#e8e2d2');
  thung10.cot(31,34,5.6,5.6,'#ffffff',2.8,10,0);
  {const m=thung10.ra();m.position.copy(nh([-70,0,16]).position);G.add(m);}
  const bang11=new K();
  bang11.hop(-23,23,32,66,0,0,'#7a5a38');
  bang11.hop(-23,-23,32,66,-1,-1,'#7a5a38');
  bang11.hop(23,23,32,66,-1,-1,'#7a5a38');
  bang11.hop(-22,22,66,66,-1,-1,'#7a5a38');
  bang11.hop(-21,21,34,64,1,1,(i,j)=>j>57?'#f2b83a':(j%7===0&&i>-15&&i<11&&((i*3+j+90)%13<8))?'#2e6fb7':'#f7f9f7');
  bang11.hop(-21,21,29,31,0,4,'#7a5a38');
  {const m=bang11.ra();m.position.copy(nh([-30,0,-52]).position);G.add(m);}
  const dh12=new K();
  dh12.cot(55,81,yy=>Math.sqrt(Math.max(1,169-(yy-68)*(yy-68))),2.2,'#f7f3e8',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dh12.set(Math.round(Math.cos(a)*11),68+Math.round(Math.sin(a)*11),3,'#33404f');}
  dh12.hop(0,0,68,76,3,3,'#26303c');
  dh12.hop(0,6,68,68,3,3,'#c93a2a');
  {const m=dh12.ra();m.position.copy(nh([30,0,-52]).position);G.add(m);}
  const cay13=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2e6fb7';if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#2e6fb7',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay13.ra();m.position.copy(nh([76,0,22]).position);G.add(m);}
  return G;}};
