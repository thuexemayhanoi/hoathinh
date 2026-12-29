// quán trà: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC095',ten:'quán trà',
 cho:{thuHa:[-14,22],vaiPhu:[24,22]},
 may:[{ten:'toan canh',cam:[0,54,220],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-80,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[82,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-42,42,-1,-1,-28,24,(x,y,z)=>Math.floor((z+90)/3)%2?'#a56b3e':((x+90)%11===0?'#c98f63':'#a56b3e'));
  nen1.hop(-42,42,0,42,-29,-29,(x,y)=>y<13?'#2e7f5a':y===13?'#f4ead2':((x+y*2+90)%11===0||(x-y+90)%17===0?'#e8d0a4':'#f2e2c4'));
  nen1.hop(-43,-43,0,42,-29,4,(x,y)=>y<13?'#2e7f5a'.trim():y===13?'#f4ead2'.trim():((x+y*2+90)%11===0||(x-y+90)%17===0?'#e8d0a4':'#f2e2c4'));
  nen1.hop(43,43,0,42,-29,4,(x,y)=>y<13?'#2e7f5a'.trim():y===13?'#f4ead2'.trim():((x+y*2+90)%11===0||(x-y+90)%17===0?'#e8d0a4':'#f2e2c4'));
  nen1.hop(-43,43,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-38,-22,17,35,-28,-28,'#f4ead2');
  cuaSo2.hop(-37,-23,18,34,-28,-28,(x,y)=>(x===-30||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo2.hop(-39,-21,15,16,-28,-27,'#c93a2a');
  G.add(cuaSo2.ra({s:2}));
  const cuaSo3=new K();
  cuaSo3.hop(22,38,17,35,-28,-28,'#f4ead2');
  cuaSo3.hop(23,37,18,34,-28,-28,(x,y)=>(x===30||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#d8f0d8'));
  cuaSo3.hop(21,39,15,16,-28,-27,'#c93a2a');
  G.add(cuaSo3.ra({s:2}));
  const bien4=new K();
  bien4.hop(-15,15,35,42,-28,-28,(x,y)=>y===35||y===42||Math.abs(x-(0))===15?'#f4ead2':'#2e7f5a');
  for(let i=0;i<26;i++)if((i*4+291)%7<4)bien4.hop(-13+i,-13+i,37,40,-28+1,-28+1,'#f4ead2');
  G.add(bien4.ra({s:2}));
  const quay5=new K();
  quay5.hop(-18,18,0,12,6,6,(i,j)=>(i+j+90)%8===0?'#2e7f5a':'#6e4a2e');
  quay5.hop(-18,-18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#2e7f5a':'#6e4a2e');
  quay5.hop(18,18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#2e7f5a':'#6e4a2e');
  quay5.hop(-17,17,12,12,-5,5,(i,j)=>(i+j+90)%8===0?'#2e7f5a':'#6e4a2e');
  quay5.hop(-18,18,12,14,6,6,'#d9dde0');
  quay5.hop(-18,-18,12,14,-5,5,'#d9dde0');
  quay5.hop(18,18,12,14,-5,5,'#d9dde0');
  quay5.hop(-17,17,14,14,-5,5,'#d9dde0');
  quay5.cot(14,16,1.7,1.7,'#f2c67a',3,-12,-2);
  quay5.cot(14,18,1.7,1.7,'#159a97',3,-4,2);
  quay5.cot(14,18,1.7,1.7,'#e8e2d2',3,4,-2);
  quay5.cot(14,16,1.7,1.7,'#d94f7a',3,12,2);
  {const m=quay5.ra({s:2});m.position.copy(nh([0,0,-42]).position);G.add(m);}
  const ban6=new K();
  ban6.hop(-22,22,22,24,14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban6.hop(-22,-22,22,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban6.hop(22,22,22,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban6.hop(-21,21,24,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban6.hop(-20,-19,0,21,-12,-11,'#6e4525');
  ban6.hop(-20,-19,0,21,11,12,'#6e4525');
  ban6.hop(19,20,0,21,-12,-11,'#6e4525');
  ban6.hop(19,20,0,21,11,12,'#6e4525');
  {const m=ban6.ra();m.position.copy(nh([-52,0,-4]).position);G.add(m);}
  const ban7=new K();
  ban7.hop(-22,22,22,24,14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-22,-22,22,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(22,22,22,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-21,21,24,24,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#8a5a34');
  ban7.hop(-20,-19,0,21,-12,-11,'#6e4525');
  ban7.hop(-20,-19,0,21,11,12,'#6e4525');
  ban7.hop(19,20,0,21,-12,-11,'#6e4525');
  ban7.hop(19,20,0,21,11,12,'#6e4525');
  {const m=ban7.ra();m.position.copy(nh([54,0,-2]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#2e7f5a');
  ghe8.hop(-8,-8,15,17,-7,7,'#2e7f5a');
  ghe8.hop(8,8,15,17,-7,7,'#2e7f5a');
  ghe8.hop(-7,7,17,17,-7,7,'#2e7f5a');
  ghe8.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe8.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe8.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe8.hop(6,7,0,14,6,7,'#5a4632');
  ghe8.hop(-8,8,28,32,-9,-8,'#2e7f5a');
  ghe8.hop(-8,-7,18,27,-9,-8,'#2e7f5a');
  ghe8.hop(7,8,18,27,-9,-8,'#2e7f5a');
  ghe8.hop(-8,8,21,23,-9,-8,'#2e7f5a');
  {const m=ghe8.ra();m.position.copy(nh([-66,0,20]).position);G.add(m);}
  const ghe9=new K();
  ghe9.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe9.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe9.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe9.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe9.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe9.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe9.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe9.hop(6,7,0,14,6,7,'#7a2a20');
  ghe9.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe9.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe9.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe9.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe9.ra();m.position.copy(nh([-38,0,20]).position);G.add(m);}
  const ghe10=new K();
  ghe10.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe10.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe10.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe10.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe10.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe10.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe10.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe10.hop(6,7,0,14,6,7,'#7a2a20');
  ghe10.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe10.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe10.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe10.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe10.ra();m.position.copy(nh([48,0,24]).position);G.add(m);}
  const ghe11=new K();
  ghe11.hop(-8,8,15,17,8,8,'#2e7f5a');
  ghe11.hop(-8,-8,15,17,-7,7,'#2e7f5a');
  ghe11.hop(8,8,15,17,-7,7,'#2e7f5a');
  ghe11.hop(-7,7,17,17,-7,7,'#2e7f5a');
  ghe11.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe11.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe11.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe11.hop(6,7,0,14,6,7,'#5a4632');
  ghe11.hop(-8,8,28,32,-9,-8,'#2e7f5a');
  ghe11.hop(-8,-7,18,27,-9,-8,'#2e7f5a');
  ghe11.hop(7,8,18,27,-9,-8,'#2e7f5a');
  ghe11.hop(-8,8,21,23,-9,-8,'#2e7f5a');
  {const m=ghe11.ra();m.position.copy(nh([76,0,24]).position);G.add(m);}
  const ke12=new K();
  ke12.hop(-9,-8,0,30,-3,3,'#6e4a2e');
  ke12.hop(8,9,0,30,-3,3,'#6e4a2e');
  ke12.hop(-9,9,29,30,-3,3,'#6e4a2e');
  ke12.hop(-9,9,0,30,-4,-3,'#5f3a1e');
  ke12.hop(-8,8,2,2,-2,2,'#6e4a2e');
  ke12.hop(-7,-6,2,6,0,2,'#3f9e4d');
  ke12.hop(-5,-4,2,6,0,2,'#7a4fa3');
  ke12.hop(-3,-2,2,6,0,2,'#c93a2a');
  ke12.hop(1,2,2,6,0,2,'#3f9e4d');
  ke12.hop(3,4,2,6,0,2,'#c93a2a');
  ke12.hop(5,6,2,6,0,2,'#7a4fa3');
  ke12.hop(-8,8,10,10,-2,2,'#6e4a2e');
  ke12.hop(-7,-6,10,14,0,2,'#159a97');
  ke12.hop(-5,-4,10,14,0,2,'#2e6fb7');
  ke12.hop(-3,-2,10,14,0,2,'#f2b83a');
  ke12.hop(-1,0,10,14,0,2,'#2e6fb7');
  ke12.hop(3,4,10,14,0,2,'#f2b83a');
  ke12.hop(5,6,10,14,0,2,'#2e6fb7');
  ke12.hop(-8,8,18,18,-2,2,'#6e4a2e');
  ke12.hop(-7,-6,18,23,0,2,'#3f9e4d');
  ke12.hop(-5,-4,18,23,0,2,'#7a4fa3');
  ke12.hop(-3,-2,18,23,0,2,'#c93a2a');
  ke12.hop(-1,0,18,23,0,2,'#7a4fa3');
  ke12.hop(1,2,18,23,0,2,'#3f9e4d');
  ke12.hop(5,6,18,23,0,2,'#7a4fa3');
  {const m=ke12.ra({s:2});m.position.copy(nh([-70,0,-44]).position);G.add(m);}
  const cay13=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#2e7f5a';if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#2e7f5a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay13.set(x,y,z,cc);}}}
  cay13.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay13.ra();m.position.copy(nh([76,0,-40]).position);G.add(m);}
  const long14=new K();
  for(let i=-52;i<=52;i++){const yy=74-Math.round(8*(1-Math.pow(i/52,2)));long14.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-42+t*14,cy=74-Math.round(8*(1-Math.pow((cx)/52,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long14.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2b83a','#c93a2a','#a8d84a'][t%3]);}}long14.cot(cy+6,cy+6,3.4,3.4,['#f2b83a','#c93a2a','#a8d84a'][t%3],2.8,cx,0);long14.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long14.ra();m.position.copy(nh([0,0,-18]).position);G.add(m);}
  const tranh15=new K();
  tranh15.hop(-20,20,38,68,0,0,'#8a5a34');
  tranh15.hop(-20,-20,38,68,-1,-1,'#8a5a34');
  tranh15.hop(20,20,38,68,-1,-1,'#8a5a34');
  tranh15.hop(-19,19,68,68,-1,-1,'#8a5a34');
  tranh15.hop(-18,18,40,66,1,1,(i,j)=>j>57?(Math.abs(i-8)<5&&j>59?'#ffd23a':'#d8f0d8'):j<47?'#2e7f5a':(Math.abs(i)+j)%13===0?'#f2621b':'#a8d8a0');
  {const m=tranh15.ra();m.position.copy(nh([0,0,-54]).position);G.add(m);}
  return G;}};
