// bầu trời trên phố: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC011',ten:'bầu trời trên phố',
 cho:{thuHa:[-16,14],vaiPhu:[20,16]},
 may:[{ten:'toan canh',cam:[0,56,236],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-96,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[98,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-58,58,-1,-1,-34,30,(x,y,z)=>(x*x+z*z+90)%17===0?'#e8f4fa':'#ffffff');
  for(let i=0;i<16;i++){const cx=-54+i*7,cz=-31+((i*11)%56);nen1.cot(-3,-2,5+((i*7)%4),4+((i*5)%3),'#e8f4fa',2.6,cx,cz);}
  G.add(nen1.ra({s:2}));
  const troi2=new K();
  troi2.cot(76,108,yy=>Math.sqrt(Math.max(1,256-(yy-92)*(yy-92))),2.4,'#ffd23a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=19;d<27;d+=2)troi2.set(Math.round(Math.cos(a)*d),92+Math.round(Math.sin(a)*d),0,'#ffa02c');}
  {const m=troi2.ra();m.position.copy(nh([-78,0,-46]).position);G.add(m);}
  const may3=new K();
  {const rxF=yy=>11-Math.abs(yy-71)*.55,rzF=yy=>7.92-Math.abs(yy-71)*.4;for(let y=66;y<=77;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-18+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-73)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-73)*.4;for(let y=66;y<=81;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-71)*.55,rzF=yy=>7.92-Math.abs(yy-71)*.4;for(let y=66;y<=77;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=17+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-72)*.55,rzF=yy=>8.64-Math.abs(yy-72)*.4;for(let y=66;y<=78;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-72)*.55,rzF=yy=>8.64-Math.abs(yy-72)*.4;for(let y=66;y<=78;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const m=may3.ra();m.position.copy(nh([-52,0,-40]).position);G.add(m);}
  const may4=new K();
  {const rxF=yy=>11-Math.abs(yy-81)*.55,rzF=yy=>7.92-Math.abs(yy-81)*.4;for(let y=76;y<=87;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-20+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-83)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-83)*.4;for(let y=76;y<=91;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-81)*.55,rzF=yy=>7.92-Math.abs(yy-81)*.4;for(let y=76;y<=87;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=20+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-82)*.55,rzF=yy=>8.64-Math.abs(yy-82)*.4;for(let y=76;y<=88;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-10+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-82)*.55,rzF=yy=>8.64-Math.abs(yy-82)*.4;for(let y=76;y<=88;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=10+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const m=may4.ra();m.position.copy(nh([58,0,-44]).position);G.add(m);}
  const may5=new K();
  {const rxF=yy=>11-Math.abs(yy-101)*.55,rzF=yy=>7.92-Math.abs(yy-101)*.4;for(let y=96;y<=107;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-15+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may5.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-103)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-103)*.4;for(let y=96;y<=111;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may5.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-101)*.55,rzF=yy=>7.92-Math.abs(yy-101)*.4;for(let y=96;y<=107;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=14+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may5.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-102)*.55,rzF=yy=>8.64-Math.abs(yy-102)*.4;for(let y=96;y<=108;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may5.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-102)*.55,rzF=yy=>8.64-Math.abs(yy-102)*.4;for(let y=96;y<=108;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffffff';if(cc!==undefined&&cc!==null)may5.set(x,y,z,cc);}}}
  {const m=may5.ra();m.position.copy(nh([6,0,-52]).position);G.add(m);}
  const nha6=new K();
  nha6.hop(-12,12,0,26,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha6.hop(-12,-12,0,26,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha6.hop(12,12,0,26,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha6.hop(-11,11,26,26,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2d8a0');
  nha6.hop(-14,14,26,26,-8,8,'#b03a4a');
  nha6.hop(-12,12,28,28,-6,6,'#b03a4a');
  nha6.hop(-10,10,29,30,-4,4,'#b03a4a');
  nha6.hop(-9,9,30,31,-3,3,'#b03a4a');
  nha6.hop(-9,-4,8,14,6,6,'#f4ead2');
  nha6.hop(-8,-4,8,14,7,7,'#7fc4e8');
  nha6.hop(-6,-6,8,14,8,8,'#f4ead2');
  nha6.hop(2,7,8,14,6,6,'#f4ead2');
  nha6.hop(2,6,8,14,7,7,'#7fc4e8');
  nha6.hop(4,4,8,14,8,8,'#f4ead2');
  nha6.hop(-4,4,0,13,6,7,'#6e4525');
  nha6.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha6.ra({s:2});m.position.copy(nh([-66,0,-58]).position);G.add(m);}
  const nha7=new K();
  nha7.hop(-13,13,0,32,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha7.hop(-13,-13,0,32,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha7.hop(13,13,0,32,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha7.hop(-12,12,32,32,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f7e8c6');
  nha7.hop(-15,15,32,32,-8,8,'#33404f');
  nha7.hop(-14,14,34,34,-6,6,'#33404f');
  nha7.hop(-12,12,35,36,-4,4,'#33404f');
  nha7.hop(-10,10,36,37,-3,3,'#33404f');
  nha7.hop(-10,-6,8,14,6,6,'#f4ead2');
  nha7.hop(-10,-6,8,14,7,7,'#7fc4e8');
  nha7.hop(-8,-8,8,14,8,8,'#f4ead2');
  nha7.hop(0,6,8,14,6,6,'#f4ead2');
  nha7.hop(1,5,8,14,7,7,'#7fc4e8');
  nha7.hop(3,3,8,14,8,8,'#f4ead2');
  nha7.hop(-10,-6,23,30,6,6,'#f4ead2');
  nha7.hop(-10,-6,24,29,7,7,'#7fc4e8');
  nha7.hop(-8,-8,24,29,8,8,'#f4ead2');
  nha7.hop(0,6,23,30,6,6,'#f4ead2');
  nha7.hop(1,5,24,29,7,7,'#7fc4e8');
  nha7.hop(3,3,24,29,8,8,'#f4ead2');
  nha7.hop(-4,4,0,13,6,7,'#6e4525');
  nha7.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha7.ra({s:2});m.position.copy(nh([-8,0,-62]).position);G.add(m);}
  const nha8=new K();
  nha8.hop(-11,11,0,24,6,6,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha8.hop(-11,-11,0,24,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha8.hop(11,11,0,24,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha8.hop(-10,10,24,24,-5,5,(i,j)=>(j%14===0)?'#e3c184':'#f2c9b8');
  nha8.hop(-13,13,24,24,-8,8,'#7a4a26');
  nha8.hop(-12,12,26,26,-6,6,'#7a4a26');
  nha8.hop(-10,10,27,28,-4,4,'#7a4a26');
  nha8.hop(-8,8,28,29,-3,3,'#7a4a26');
  nha8.hop(-8,-4,8,14,6,6,'#f4ead2');
  nha8.hop(-8,-4,8,14,7,7,'#7fc4e8');
  nha8.hop(-6,-6,8,14,8,8,'#f4ead2');
  nha8.hop(2,8,8,14,6,6,'#f4ead2');
  nha8.hop(3,7,8,14,7,7,'#7fc4e8');
  nha8.hop(5,5,8,14,8,8,'#f4ead2');
  nha8.hop(-4,4,0,13,6,7,'#6e4525');
  nha8.hop(-2,2,7,12,8,8,'#7fc4e8');
  {const m=nha8.ra({s:2});m.position.copy(nh([54,0,-58]).position);G.add(m);}
  const co9=new K();
  for(let i=-65;i<=65;i++){const yy=58-Math.round(10*(1-Math.pow(i/65,2)));co9.set(i,yy,0,'#5a4632');if(i%12===0)for(let j=1;j<9;j++)for(let k=-3;k<=3-Math.floor(j/3);k++)co9.set(i+k,yy-j,0,['#c93a2a','#f2b83a','#159a97','#2e6fb7','#d94f7a'][Math.abs(i/12)%5]);}
  {const m=co9.ra();m.position.copy(nh([0,0,-30]).position);G.add(m);}
  const long10=new K();
  for(let i=-60;i<=60;i++){const yy=64-Math.round(8*(1-Math.pow(i/60,2)));long10.set(i,yy,0,'#3a2c1e');}for(let t=0;t<7;t++){const cx=-50+t*16,cy=64-Math.round(8*(1-Math.pow((cx)/60,2)))-9;for(let yy=cy-6;yy<=cy+6;yy++){const rr=6.4-Math.abs(yy-cy)*.5,st=Math.max(14,Math.round(8.8*rr));for(let i=0;i<st;i++){const a=i/st*6.2832;long10.set(cx+Math.round(Math.cos(a)*rr),yy,Math.round(Math.sin(a)*rr),['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4]);}}long10.cot(cy+6,cy+6,3.4,3.4,['#f2621b','#ffa02c','#c93a2a','#f2b83a'][t%4],2.8,cx,0);long10.hop(cx,cx,cy+7,cy+8,0,0,'#3a2c1e');}
  {const m=long10.ra();m.position.copy(nh([0,0,34]).position);G.add(m);}
  const cay11=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#159a97';if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#159a97',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay11.set(x,y,z,cc);}}}
  cay11.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay11.ra();m.position.copy(nh([-84,0,8]).position);G.add(m);}
  const cay12=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#c93a2a';if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#c93a2a',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay12.set(x,y,z,cc);}}}
  cay12.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay12.ra();m.position.copy(nh([86,0,4]).position);G.add(m);}
  const chim13=new K();
  chim13.hop(-47,-41,86,87,-30,-30,'#33404f');
  chim13.hop(-39,-33,86,87,-30,-30,'#33404f');
  chim13.hop(-41,-39,85,87,-30,-30,'#4a5866');
  chim13.hop(-23,-17,94,95,-38,-38,'#33404f');
  chim13.hop(-15,-9,94,95,-38,-38,'#33404f');
  chim13.hop(-17,-15,93,95,-38,-38,'#4a5866');
  chim13.hop(15,21,88,89,-32,-32,'#33404f');
  chim13.hop(23,29,88,89,-32,-32,'#33404f');
  chim13.hop(21,23,87,89,-32,-32,'#4a5866');
  chim13.hop(41,47,96,97,-40,-40,'#33404f');
  chim13.hop(49,55,96,97,-40,-40,'#33404f');
  chim13.hop(47,49,95,97,-40,-40,'#4a5866');
  G.add(chim13.ra());
  return G;}};
