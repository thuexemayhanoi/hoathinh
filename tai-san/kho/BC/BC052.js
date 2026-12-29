// phòng ăn nhà Thu Hà: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC052',ten:'phòng ăn nhà Thu Hà',
 cho:{thuHa:[-56,30],vaiPhu:[58,30]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>Math.floor((z+90)/3)%2?'#c98f63':((x+90)%11===0?'#e3b98c':'#c98f63'));
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#b03a4a':y===13?'#f4ead2':((x*3+y*5+90)%13===0?'#f2dcae':'#f7e8c6'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#b03a4a'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#f2dcae':'#f7e8c6'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#b03a4a'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#f2dcae':'#f7e8c6'));
  nen1.hop(-43,43,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-37,-19,17,35,-28,-28,'#f4ead2');
  cuaSo2.hop(-36,-20,18,34,-28,-28,(x,y)=>(x===-28||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo2.hop(-38,-18,15,16,-28,-27,'#f2b83a');
  G.add(cuaSo2.ra({s:2}));
  const cua3=new K();
  cua3.hop(24,36,0,39,-28,-28,'#f4ead2');
  cua3.hop(25,35,0,38,-28,-28,(x,y)=>y>24&&Math.abs(x-(30))<4?'#bfe3f2':(x%4===0?'#7a4a26':'#7a4a26'));
  cua3.cot(18,19,1.1,1.1,'#f2c67a',2.4,33,-27);
  G.add(cua3.ra({s:2}));
  const ban4=new K();
  ban4.hop(-38,38,25,27,20,20,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban4.hop(-38,-38,25,27,-19,19,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban4.hop(38,38,25,27,-19,19,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban4.hop(-37,37,27,27,-19,19,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban4.hop(-36,-35,0,24,-18,-17,'#6e4525');
  ban4.hop(-36,-35,0,24,17,18,'#6e4525');
  ban4.hop(35,36,0,24,-18,-17,'#6e4525');
  ban4.hop(35,36,0,24,17,18,'#6e4525');
  ban4.hop(-35,35,6,7,-17,17,'#6e4525');
  {const m=ban4.ra();m.position.copy(nh([0,0,-16]).position);G.add(m);}
  const ghe5=new K();
  ghe5.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe5.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe5.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe5.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe5.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe5.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe5.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe5.hop(6,7,0,14,6,7,'#7a2a20');
  ghe5.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe5.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe5.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe5.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe5.ra();m.position.copy(nh([-26,0,14]).position);G.add(m);}
  const ghe6=new K();
  ghe6.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe6.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe6.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe6.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe6.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe6.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe6.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe6.hop(6,7,0,14,6,7,'#7a2a20');
  ghe6.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe6.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe6.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe6.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe6.ra();m.position.copy(nh([0,0,16]).position);G.add(m);}
  const ghe7=new K();
  ghe7.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe7.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe7.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe7.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe7.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe7.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe7.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe7.hop(6,7,0,14,6,7,'#7a2a20');
  ghe7.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe7.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe7.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe7.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe7.ra();m.position.copy(nh([26,0,14]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#159a97');
  ghe8.hop(-8,-8,15,17,-7,7,'#159a97');
  ghe8.hop(8,8,15,17,-7,7,'#159a97');
  ghe8.hop(-7,7,17,17,-7,7,'#159a97');
  ghe8.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe8.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe8.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe8.hop(6,7,0,14,6,7,'#5a4632');
  ghe8.hop(-8,8,28,32,-9,-8,'#159a97');
  ghe8.hop(-8,-7,18,27,-9,-8,'#159a97');
  ghe8.hop(7,8,18,27,-9,-8,'#159a97');
  ghe8.hop(-8,8,21,23,-9,-8,'#159a97');
  {const m=ghe8.ra();m.position.copy(nh([-26,0,-46]).position);G.add(m);}
  const ghe9=new K();
  ghe9.hop(-8,8,15,17,8,8,'#159a97');
  ghe9.hop(-8,-8,15,17,-7,7,'#159a97');
  ghe9.hop(8,8,15,17,-7,7,'#159a97');
  ghe9.hop(-7,7,17,17,-7,7,'#159a97');
  ghe9.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe9.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe9.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe9.hop(6,7,0,14,6,7,'#5a4632');
  ghe9.hop(-8,8,28,32,-9,-8,'#159a97');
  ghe9.hop(-8,-7,18,27,-9,-8,'#159a97');
  ghe9.hop(7,8,18,27,-9,-8,'#159a97');
  ghe9.hop(-8,8,21,23,-9,-8,'#159a97');
  {const m=ghe9.ra();m.position.copy(nh([26,0,-46]).position);G.add(m);}
  const tu10=new K();
  tu10.hop(-10,10,0,32,4,4,(i,j)=>(i+90)%9===0?'#8a5a34':'#a56b3e');
  tu10.hop(-10,-10,0,32,-3,3,(i,j)=>(i+90)%9===0?'#8a5a34':'#a56b3e');
  tu10.hop(10,10,0,32,-3,3,(i,j)=>(i+90)%9===0?'#8a5a34':'#a56b3e');
  tu10.hop(-9,9,32,32,-3,3,(i,j)=>(i+90)%9===0?'#8a5a34':'#a56b3e');
  tu10.hop(0,0,2,30,4,4,'#8a5a34');
  tu10.cot(16,18,0.6,0.6,'#f2c67a',2.4,-2,5);
  tu10.hop(9,10,2,30,4,4,'#8a5a34');
  tu10.cot(16,18,0.6,0.6,'#f2c67a',2.4,11,5);
  tu10.hop(-10,10,32,34,-4,4,'#8a5a34');
  {const m=tu10.ra({s:2});m.position.copy(nh([-68,0,-42]).position);G.add(m);}
  const ke11=new K();
  ke11.hop(-10,-9,0,31,-3,3,'#7a4a26');
  ke11.hop(9,10,0,31,-3,3,'#7a4a26');
  ke11.hop(-10,10,30,31,-3,3,'#7a4a26');
  ke11.hop(-10,10,0,31,-4,-3,'#5f3a1e');
  ke11.hop(-8,8,2,2,-2,2,'#7a4a26');
  ke11.hop(-8,-8,2,7,0,2,'#7a4fa3');
  ke11.hop(-6,-6,2,7,0,2,'#c93a2a');
  ke11.hop(-4,-4,2,7,0,2,'#3f9e4d');
  ke11.hop(-2,-2,2,7,0,2,'#7a4fa3');
  ke11.hop(0,0,2,7,0,2,'#c93a2a');
  ke11.hop(2,2,2,7,0,2,'#7a4fa3');
  ke11.hop(4,4,2,7,0,2,'#3f9e4d');
  ke11.hop(6,6,2,7,0,2,'#c93a2a');
  ke11.hop(-8,8,10,10,-2,2,'#7a4a26');
  ke11.hop(-8,-8,10,16,0,2,'#2e6fb7');
  ke11.hop(-6,-6,10,16,0,2,'#f2b83a');
  ke11.hop(-4,-4,10,16,0,2,'#159a97');
  ke11.hop(-2,-2,10,16,0,2,'#2e6fb7');
  ke11.hop(0,0,10,16,0,2,'#f2b83a');
  ke11.hop(2,2,10,16,0,2,'#2e6fb7');
  ke11.hop(4,4,10,16,0,2,'#159a97');
  ke11.hop(6,6,10,16,0,2,'#f2b83a');
  ke11.hop(-8,8,18,18,-2,2,'#7a4a26');
  ke11.hop(-6,-6,18,22,0,2,'#c93a2a');
  ke11.hop(-4,-4,18,22,0,2,'#3f9e4d');
  ke11.hop(-2,-2,18,22,0,2,'#3f9e4d');
  ke11.hop(0,0,18,22,0,2,'#c93a2a');
  ke11.hop(2,2,18,22,0,2,'#7a4fa3');
  ke11.hop(4,4,18,22,0,2,'#3f9e4d');
  ke11.hop(6,6,18,22,0,2,'#c93a2a');
  {const m=ke11.ra({s:2});m.position.copy(nh([68,0,-44]).position);G.add(m);}
  const dentran12=new K();
  dentran12.hop(0,0,78,92,0,0,'#5a4632');
  {const rxF=yy=>11-(yy-70)*.9,rzF=yy=>11-(yy-70)*.9;for(let y=70;y<=77;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f2c67a';if(cc!==undefined&&cc!==null)dentran12.set(x,y,z,cc);}}}
  dentran12.cot(66,69,4,4,'#ffe6a3',2.6,0,0);
  {const m=dentran12.ra();m.position.copy(nh([0,0,-16]).position);G.add(m);}
  const tranh13=new K();
  tranh13.hop(-22,22,40,72,0,0,'#8a5a34');
  tranh13.hop(-22,-22,40,72,-1,-1,'#8a5a34');
  tranh13.hop(22,22,40,72,-1,-1,'#8a5a34');
  tranh13.hop(-21,21,72,72,-1,-1,'#8a5a34');
  tranh13.hop(-20,20,42,70,1,1,(i,j)=>j>61?(Math.abs(i-8)<5&&j>63?'#ffd23a':'#ffe2b0'):j<49?'#f2621b':(Math.abs(i)+j)%13===0?'#f2621b':'#a8d8a0');
  {const m=tranh13.ra();m.position.copy(nh([-8,0,-52]).position);G.add(m);}
  const tham14=new K();
  tham14.hop(-46,46,0,0,-29,29,(i,j,k)=>Math.abs(i)>43||Math.abs(k)>26?'#f2d8a0':(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#b03a4a':'#f2d8a0');
  {const m=tham14.ra();m.position.copy(nh([0,0,-14]).position);G.add(m);}
  const cay15=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#159a97';if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#159a97',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay15.set(x,y,z,cc);}}}
  cay15.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay15.ra();m.position.copy(nh([80,0,10]).position);G.add(m);}
  return G;}};
