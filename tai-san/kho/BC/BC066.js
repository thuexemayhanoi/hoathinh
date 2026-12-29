// trường quay: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC066',ten:'trường quay',
 cho:{thuHa:[-18,18],vaiPhu:[26,20]},
 may:[{ten:'toan canh',cam:[0,57,230],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-90,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[92,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-52,52,-1,-1,-34,28,(x,y,z)=>(x%6===0||z%6===0)?'#7a8694':'#5a6470');
  nen1.hop(-52,52,0,48,-35,-35,(x,y)=>y<13?'#1e2632':y===13?'#f2b83a':((x*5+y*3+90)%19===0?'#3a4656':'#2c3644'));
  nen1.hop(-53,-53,0,48,-35,4,(x,y)=>y<13?'#1e2632'.trim():y===13?'#f2b83a'.trim():((x*5+y*3+90)%19===0?'#3a4656':'#2c3644'));
  nen1.hop(53,53,0,48,-35,4,(x,y)=>y<13?'#1e2632'.trim():y===13?'#f2b83a'.trim():((x*5+y*3+90)%19===0?'#3a4656':'#2c3644'));
  nen1.hop(-53,53,49,50,-35,-31,'#f2b83a');
  G.add(nen1.ra({s:2}));
  const bien2=new K();
  bien2.hop(-17,17,40,47,-34,-34,(x,y)=>y===40||y===47||Math.abs(x-(0))===17?'#ffffff':'#f2621b');
  for(let i=0;i<30;i++)if((i*7+289)%7<4)bien2.hop(-15+i,-15+i,42,45,-34+1,-34+1,'#ffffff');
  G.add(bien2.ra({s:2}));
  const sk3=new K();
  sk3.hop(-35,35,0,4,10,10,'#7a4a26');
  sk3.hop(-35,-35,0,4,-9,9,'#7a4a26');
  sk3.hop(35,35,0,4,-9,9,'#7a4a26');
  sk3.hop(-34,34,4,4,-9,9,'#7a4a26');
  sk3.hop(-35,35,4,5,-10,10,(i,j,k)=>Math.floor((i+90)/10)%2?'#a56b3e':'#7a4a26');
  sk3.hop(-35,35,5,6,10,10,'#f2c67a');
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-31,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-23,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-15,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,-7,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,1,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,9,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,17,10);
  sk3.cot(6,8,1.2,1.2,'#ffe6a3',2.6,25,10);
  {const m=sk3.ra({s:2});m.position.copy(nh([0,0,-38]).position);G.add(m);}
  const rem4=new K();
  rem4.hop(-38,38,5,44,0,0,(i,j)=>Math.floor((i+90)/7)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(-38,-38,5,44,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(38,38,5,44,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(-37,37,44,44,-1,-1,(i,j)=>Math.floor((i+90)/7)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(-38,38,40,44,0,1,'#f2c67a');
  rem4.hop(-38,-30,5,44,3,3,(i)=>Math.floor((i+90)/5)%2?'#3a6ea8':'#2e5a8c');
  rem4.hop(-38,-38,5,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a6ea8':'#2e5a8c');
  rem4.hop(-30,-30,5,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a6ea8':'#2e5a8c');
  rem4.hop(-37,-31,44,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#3a6ea8':'#2e5a8c');
  rem4.hop(30,38,5,44,3,3,(i)=>Math.floor((i+90)/5)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(30,30,5,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(38,38,5,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#2e5a8c':'#3a6ea8');
  rem4.hop(31,37,44,44,2,2,(i)=>Math.floor((i+90)/5)%2?'#2e5a8c':'#3a6ea8');
  {const m=rem4.ra({s:2});m.position.copy(nh([0,0,-62]).position);G.add(m);}
  const cam5=new K();
  cam5.hop(-11,-9,0,34,-1,1,'#3a4654');
  cam5.hop(-1,1,0,34,-1,1,'#3a4654');
  cam5.hop(9,11,0,34,-1,1,'#3a4654');
  cam5.hop(-13,13,35,50,9,9,'#26303c');
  cam5.hop(-13,-13,35,50,-8,8,'#26303c');
  cam5.hop(13,13,35,50,-8,8,'#26303c');
  cam5.hop(-12,12,50,50,-8,8,'#26303c');
  cam5.cot(38,47,5,6,'#151c24',3,0,13);
  cam5.cot(40,45,3,2,'#7fc4e8',2.6,0,18);
  cam5.hop(8,11,51,54,-4,4,'#c93a2a');
  {const m=cam5.ra();m.position.copy(nh([-58,0,26]).position);G.add(m);}
  const cam6=new K();
  cam6.hop(-11,-9,0,34,-1,1,'#3a4654');
  cam6.hop(-1,1,0,34,-1,1,'#3a4654');
  cam6.hop(9,11,0,34,-1,1,'#3a4654');
  cam6.hop(-13,13,35,50,9,9,'#26303c');
  cam6.hop(-13,-13,35,50,-8,8,'#26303c');
  cam6.hop(13,13,35,50,-8,8,'#26303c');
  cam6.hop(-12,12,50,50,-8,8,'#26303c');
  cam6.cot(38,47,5,6,'#151c24',3,0,13);
  cam6.cot(40,45,3,2,'#7fc4e8',2.6,0,18);
  cam6.hop(8,11,51,54,-4,4,'#c93a2a');
  {const m=cam6.ra();m.position.copy(nh([62,0,30]).position);G.add(m);}
  const pha7=new K();
  pha7.hop(-10,-8,0,30,-1,1,'#26303c');
  pha7.hop(-1,1,0,30,-1,1,'#26303c');
  pha7.hop(8,10,0,30,-1,1,'#26303c');
  {const rxF=7,rzF=7;for(let y=31;y<=40;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#26303c';if(cc!==undefined&&cc!==null)pha7.set(x,y,z,cc);}}}
  pha7.cot(40,40,7,7,'#26303c',3,0,0);
  pha7.cot(33,38,5.4,5.4,'#ffe6a3',2.6,0,5);
  {const m=pha7.ra();m.position.copy(nh([-84,0,-6]).position);G.add(m);}
  const pha8=new K();
  pha8.hop(-10,-8,0,30,-1,1,'#26303c');
  pha8.hop(-1,1,0,30,-1,1,'#26303c');
  pha8.hop(8,10,0,30,-1,1,'#26303c');
  {const rxF=7,rzF=7;for(let y=31;y<=40;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#26303c';if(cc!==undefined&&cc!==null)pha8.set(x,y,z,cc);}}}
  pha8.cot(40,40,7,7,'#26303c',3,0,0);
  pha8.cot(33,38,5.4,5.4,'#ffe6a3',2.6,0,5);
  {const m=pha8.ra();m.position.copy(nh([86,0,-4]).position);G.add(m);}
  const loa9=new K();
  loa9.hop(-11,11,0,48,9,9,'#26303c');
  loa9.hop(-11,-11,0,48,-8,8,'#26303c');
  loa9.hop(11,11,0,48,-8,8,'#26303c');
  loa9.hop(-10,10,48,48,-8,8,'#26303c');
  loa9.cot(5,19,7,2.2,'#4a5866',2.8,0,10);
  loa9.cot(22,36,6,2.2,'#c93a2a',2.8,0,10);
  {const m=loa9.ra();m.position.copy(nh([-92,0,30]).position);G.add(m);}
  const loa10=new K();
  loa10.hop(-11,11,0,48,9,9,'#26303c');
  loa10.hop(-11,-11,0,48,-8,8,'#26303c');
  loa10.hop(11,11,0,48,-8,8,'#26303c');
  loa10.hop(-10,10,48,48,-8,8,'#26303c');
  loa10.cot(5,19,7,2.2,'#4a5866',2.8,0,10);
  loa10.cot(22,36,6,2.2,'#2e6fb7',2.8,0,10);
  {const m=loa10.ra();m.position.copy(nh([94,0,32]).position);G.add(m);}
  const ban11=new K();
  ban11.hop(-20,20,22,24,12,12,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban11.hop(-20,-20,22,24,-11,11,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban11.hop(20,20,22,24,-11,11,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban11.hop(-19,19,24,24,-11,11,(i,j,k)=>(i+k+90)%7===0?'#33404f':'#e8e2d2');
  ban11.hop(-18,-17,0,21,-10,-9,'#33404f');
  ban11.hop(-18,-17,0,21,9,10,'#33404f');
  ban11.hop(17,18,0,21,-10,-9,'#33404f');
  ban11.hop(17,18,0,21,9,10,'#33404f');
  {const m=ban11.ra();m.position.copy(nh([-70,0,-34]).position);G.add(m);}
  const ghe12=new K();
  ghe12.hop(-8,8,15,17,8,8,'#33404f');
  ghe12.hop(-8,-8,15,17,-7,7,'#33404f');
  ghe12.hop(8,8,15,17,-7,7,'#33404f');
  ghe12.hop(-7,7,17,17,-7,7,'#33404f');
  ghe12.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe12.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe12.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe12.hop(6,7,0,14,6,7,'#5a4632');
  ghe12.hop(-8,8,28,32,-9,-8,'#33404f');
  ghe12.hop(-8,-7,18,27,-9,-8,'#33404f');
  ghe12.hop(7,8,18,27,-9,-8,'#33404f');
  ghe12.hop(-8,8,21,23,-9,-8,'#33404f');
  {const m=ghe12.ra();m.position.copy(nh([-70,0,-10]).position);G.add(m);}
  const bang13=new K();
  bang13.hop(-25,25,34,70,0,0,'#7a5a38');
  bang13.hop(-25,-25,34,70,-1,-1,'#7a5a38');
  bang13.hop(25,25,34,70,-1,-1,'#7a5a38');
  bang13.hop(-24,24,70,70,-1,-1,'#7a5a38');
  bang13.hop(-23,23,36,68,1,1,(i,j)=>j>61?'#f2b83a':(j%7===0&&i>-17&&i<13&&((i*3+j+90)%13<8))?'#f2621b':'#f7f9f7');
  bang13.hop(-23,23,31,33,0,4,'#7a5a38');
  {const m=bang13.ra();m.position.copy(nh([70,0,-64]).position);G.add(m);}
  return G;}};
