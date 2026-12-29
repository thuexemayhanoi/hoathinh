// quán họp lớp: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC015',ten:'quán họp lớp',
 cho:{thuHa:[-14,22],vaiPhu:[22,22]},
 may:[{ten:'toan canh',cam:[0,58,224],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-84,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[86,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-46,46,-1,-1,-28,24,(x,y,z)=>Math.floor((z+90)/3)%2?'#a56b3e':((x+90)%11===0?'#c98f63':'#a56b3e'));
  nen1.hop(-46,46,0,42,-29,-29,(x,y)=>y<13?'#8e2434':y===13?'#f4ead2':((x*3+y*5+90)%13===0?'#e8cfa0':'#f2dfbc'));
  nen1.hop(-47,-47,0,42,-29,4,(x,y)=>y<13?'#8e2434'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#e8cfa0':'#f2dfbc'));
  nen1.hop(47,47,0,42,-29,4,(x,y)=>y<13?'#8e2434'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#e8cfa0':'#f2dfbc'));
  nen1.hop(-47,47,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-42,-26,17,35,-28,-28,'#f4ead2');
  cuaSo2.hop(-41,-27,18,34,-28,-28,(x,y)=>(x===-34||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo2.hop(-43,-25,15,16,-28,-27,'#f2b83a');
  G.add(cuaSo2.ra({s:2}));
  const cuaSo3=new K();
  cuaSo3.hop(26,42,17,35,-28,-28,'#f4ead2');
  cuaSo3.hop(27,41,18,34,-28,-28,(x,y)=>(x===34||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo3.hop(25,43,15,16,-28,-27,'#f2b83a');
  G.add(cuaSo3.ra({s:2}));
  const bien4=new K();
  bien4.hop(-17,17,35,42,-28,-28,(x,y)=>y===35||y===42||Math.abs(x-(0))===17?'#f2c67a':'#8e2434');
  for(let i=0;i<30;i++)if((i*6+283)%7<4)bien4.hop(-15+i,-15+i,37,40,-28+1,-28+1,'#f2c67a');
  G.add(bien4.ra({s:2}));
  const ban5=new K();
  ban5.hop(-28,28,24,26,15,15,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban5.hop(-28,-28,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban5.hop(28,28,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban5.hop(-27,27,26,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban5.hop(-26,-25,0,23,-13,-12,'#6e4525');
  ban5.hop(-26,-25,0,23,12,13,'#6e4525');
  ban5.hop(25,26,0,23,-13,-12,'#6e4525');
  ban5.hop(25,26,0,23,12,13,'#6e4525');
  {const m=ban5.ra();m.position.copy(nh([-52,0,-24]).position);G.add(m);}
  const ban6=new K();
  ban6.hop(-28,28,24,26,15,15,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban6.hop(-28,-28,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban6.hop(28,28,24,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban6.hop(-27,27,26,26,-14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban6.hop(-26,-25,0,23,-13,-12,'#6e4525');
  ban6.hop(-26,-25,0,23,12,13,'#6e4525');
  ban6.hop(25,26,0,23,-13,-12,'#6e4525');
  ban6.hop(25,26,0,23,12,13,'#6e4525');
  {const m=ban6.ra();m.position.copy(nh([54,0,-24]).position);G.add(m);}
  const ban7=new K();
  ban7.hop(-32,32,24,26,14,14,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban7.hop(-32,-32,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban7.hop(32,32,24,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban7.hop(-31,31,26,26,-13,13,(i,j,k)=>(i+k+90)%7===0?'#6e4525':'#a56b3e');
  ban7.hop(-30,-29,0,23,-12,-11,'#6e4525');
  ban7.hop(-30,-29,0,23,11,12,'#6e4525');
  ban7.hop(29,30,0,23,-12,-11,'#6e4525');
  ban7.hop(29,30,0,23,11,12,'#6e4525');
  {const m=ban7.ra();m.position.copy(nh([0,0,-48]).position);G.add(m);}
  const ghe8=new K();
  ghe8.hop(-8,8,15,17,8,8,'#c93a2a');
  ghe8.hop(-8,-8,15,17,-7,7,'#c93a2a');
  ghe8.hop(8,8,15,17,-7,7,'#c93a2a');
  ghe8.hop(-7,7,17,17,-7,7,'#c93a2a');
  ghe8.hop(-7,-6,0,14,-7,-6,'#7a2a20');
  ghe8.hop(-7,-6,0,14,6,7,'#7a2a20');
  ghe8.hop(6,7,0,14,-7,-6,'#7a2a20');
  ghe8.hop(6,7,0,14,6,7,'#7a2a20');
  ghe8.hop(-8,8,28,32,-9,-8,'#c93a2a');
  ghe8.hop(-8,-7,18,27,-9,-8,'#c93a2a');
  ghe8.hop(7,8,18,27,-9,-8,'#c93a2a');
  ghe8.hop(-8,8,21,23,-9,-8,'#c93a2a');
  {const m=ghe8.ra();m.position.copy(nh([-68,0,-2]).position);G.add(m);}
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
  {const m=ghe9.ra();m.position.copy(nh([-36,0,-2]).position);G.add(m);}
  const ghe10=new K();
  ghe10.hop(-8,8,15,17,8,8,'#159a97');
  ghe10.hop(-8,-8,15,17,-7,7,'#159a97');
  ghe10.hop(8,8,15,17,-7,7,'#159a97');
  ghe10.hop(-7,7,17,17,-7,7,'#159a97');
  ghe10.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe10.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe10.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe10.hop(6,7,0,14,6,7,'#5a4632');
  ghe10.hop(-8,8,28,32,-9,-8,'#159a97');
  ghe10.hop(-8,-7,18,27,-9,-8,'#159a97');
  ghe10.hop(7,8,18,27,-9,-8,'#159a97');
  ghe10.hop(-8,8,21,23,-9,-8,'#159a97');
  {const m=ghe10.ra();m.position.copy(nh([38,0,-2]).position);G.add(m);}
  const ghe11=new K();
  ghe11.hop(-8,8,15,17,8,8,'#159a97');
  ghe11.hop(-8,-8,15,17,-7,7,'#159a97');
  ghe11.hop(8,8,15,17,-7,7,'#159a97');
  ghe11.hop(-7,7,17,17,-7,7,'#159a97');
  ghe11.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe11.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe11.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe11.hop(6,7,0,14,6,7,'#5a4632');
  ghe11.hop(-8,8,28,32,-9,-8,'#159a97');
  ghe11.hop(-8,-7,18,27,-9,-8,'#159a97');
  ghe11.hop(7,8,18,27,-9,-8,'#159a97');
  ghe11.hop(-8,8,21,23,-9,-8,'#159a97');
  {const m=ghe11.ra();m.position.copy(nh([70,0,-2]).position);G.add(m);}
  const ghe12=new K();
  ghe12.hop(-8,8,15,17,8,8,'#f2b83a');
  ghe12.hop(-8,-8,15,17,-7,7,'#f2b83a');
  ghe12.hop(8,8,15,17,-7,7,'#f2b83a');
  ghe12.hop(-7,7,17,17,-7,7,'#f2b83a');
  ghe12.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe12.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe12.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe12.hop(6,7,0,14,6,7,'#5a4632');
  ghe12.hop(-8,8,28,32,-9,-8,'#f2b83a');
  ghe12.hop(-8,-7,18,27,-9,-8,'#f2b83a');
  ghe12.hop(7,8,18,27,-9,-8,'#f2b83a');
  ghe12.hop(-8,8,21,23,-9,-8,'#f2b83a');
  {const m=ghe12.ra();m.position.copy(nh([-18,0,-28]).position);G.add(m);}
  const ghe13=new K();
  ghe13.hop(-8,8,15,17,8,8,'#f2b83a');
  ghe13.hop(-8,-8,15,17,-7,7,'#f2b83a');
  ghe13.hop(8,8,15,17,-7,7,'#f2b83a');
  ghe13.hop(-7,7,17,17,-7,7,'#f2b83a');
  ghe13.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe13.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe13.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe13.hop(6,7,0,14,6,7,'#5a4632');
  ghe13.hop(-8,8,28,32,-9,-8,'#f2b83a');
  ghe13.hop(-8,-7,18,27,-9,-8,'#f2b83a');
  ghe13.hop(7,8,18,27,-9,-8,'#f2b83a');
  ghe13.hop(-8,8,21,23,-9,-8,'#f2b83a');
  {const m=ghe13.ra();m.position.copy(nh([18,0,-28]).position);G.add(m);}
  const bong14=new K();
  {const rxF=7.4,rzF=7.4;for(let y=52;y<=67;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-22+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc='#d94f7a';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(67,67,7.4,7.4,'#d94f7a',2.6,-22,-2);
  bong14.hop(-22,-22,18,51,-2,-2,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=61;y<=76;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-11+Math.round(Math.cos(a)*Rx),z=3+Math.round(Math.sin(a)*Rz);const cc='#f2b83a';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(76,76,7.4,7.4,'#f2b83a',2.6,-11,3);
  bong14.hop(-11,-11,18,60,3,3,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=70;y<=85;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc='#7fc4e8';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(85,85,7.4,7.4,'#7fc4e8',2.6,0,-2);
  bong14.hop(0,0,18,69,-2,-2,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=52;y<=67;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=11+Math.round(Math.cos(a)*Rx),z=3+Math.round(Math.sin(a)*Rz);const cc='#a6efe4';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(67,67,7.4,7.4,'#a6efe4',2.6,11,3);
  bong14.hop(11,11,18,51,3,3,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=61;y<=76;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=22+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc='#ffa02c';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(76,76,7.4,7.4,'#ffa02c',2.6,22,-2);
  bong14.hop(22,22,18,60,-2,-2,'#8d99a5');
  {const rxF=6,rzF=6;for(let y=0;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7a4fa3';if(cc!==undefined&&cc!==null)bong14.set(x,y,z,cc);}}}
  bong14.cot(17,17,6,6,'#7a4fa3',3,0,0);
  {const m=bong14.ra();m.position.copy(nh([-80,0,-36]).position);G.add(m);}
  const bong15=new K();
  {const rxF=7.4,rzF=7.4;for(let y=52;y<=67;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-22+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc='#7fc4e8';if(cc!==undefined&&cc!==null)bong15.set(x,y,z,cc);}}}
  bong15.cot(67,67,7.4,7.4,'#7fc4e8',2.6,-22,-2);
  bong15.hop(-22,-22,18,51,-2,-2,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=61;y<=76;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-11+Math.round(Math.cos(a)*Rx),z=3+Math.round(Math.sin(a)*Rz);const cc='#a6efe4';if(cc!==undefined&&cc!==null)bong15.set(x,y,z,cc);}}}
  bong15.cot(76,76,7.4,7.4,'#a6efe4',2.6,-11,3);
  bong15.hop(-11,-11,18,60,3,3,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=70;y<=85;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc='#f2b83a';if(cc!==undefined&&cc!==null)bong15.set(x,y,z,cc);}}}
  bong15.cot(85,85,7.4,7.4,'#f2b83a',2.6,0,-2);
  bong15.hop(0,0,18,69,-2,-2,'#8d99a5');
  {const rxF=7.4,rzF=7.4;for(let y=52;y<=67;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=11+Math.round(Math.cos(a)*Rx),z=3+Math.round(Math.sin(a)*Rz);const cc='#d94f7a';if(cc!==undefined&&cc!==null)bong15.set(x,y,z,cc);}}}
  bong15.cot(67,67,7.4,7.4,'#d94f7a',2.6,11,3);
  bong15.hop(11,11,18,51,3,3,'#8d99a5');
  {const rxF=6,rzF=6;for(let y=0;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#7a4fa3';if(cc!==undefined&&cc!==null)bong15.set(x,y,z,cc);}}}
  bong15.cot(17,17,6,6,'#7a4fa3',3,0,0);
  {const m=bong15.ra();m.position.copy(nh([82,0,-36]).position);G.add(m);}
  const co16=new K();
  for(let i=-70;i<=70;i++){const yy=74-Math.round(10*(1-Math.pow(i/70,2)));co16.set(i,yy,0,'#5a4632');if(i%12===0)for(let j=1;j<9;j++)for(let k=-3;k<=3-Math.floor(j/3);k++)co16.set(i+k,yy-j,0,['#c93a2a','#f2b83a','#159a97','#2e6fb7','#d94f7a'][Math.abs(i/12)%5]);}
  {const m=co16.ra();m.position.copy(nh([0,0,-34]).position);G.add(m);}
  const long17=new K();
  for(let i=-60;i<=60;i++){const yy=76-Math.round(8*(1-Math.pow(i/60,2)));long17.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-50+t*16,cy=76-Math.round(8*(1-Math.pow((cx)/60,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long17.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long17.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long17.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long17.ra();m.position.copy(nh([0,0,4]).position);G.add(m);}
  const mh18=new K();
  mh18.hop(-30,30,30,62,0,0,'#26303c');
  mh18.hop(-30,-30,30,62,-1,-1,'#26303c');
  mh18.hop(30,30,30,62,-1,-1,'#26303c');
  mh18.hop(-29,29,62,62,-1,-1,'#26303c');
  mh18.hop(-28,28,32,60,1,1,(i,j)=>j>53?'#f4f7f9':(i*i+j*3+90)%23===0?'#ffffff':(Math.floor((i+90)/9)+Math.floor(j/7))%3===0?'#d94f7a':'#bfe3f2');
  {const m=mh18.ra();m.position.copy(nh([0,0,-56]).position);G.add(m);}
  return G;}};
