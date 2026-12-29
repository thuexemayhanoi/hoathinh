// nhà hàng buffet: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC091',ten:'nhà hàng buffet',
 cho:{thuHa:[-16,24],vaiPhu:[26,24]},
 may:[{ten:'toan canh',cam:[0,60,226],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-86,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[88,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-48,48,-1,-1,-28,24,(x,y,z)=>(Math.floor((x+90)/4)+Math.floor((z+90)/4))%2?'#e8dcc4':'#f7ecd4');
  nen1.hop(-48,48,0,42,-29,-29,(x,y)=>y<13?'#8e2434':y===13?'#f4ead2':((x*3+y*5+90)%13===0?'#f0dcb0':'#f7ecd4'));
  nen1.hop(-49,-49,0,42,-29,4,(x,y)=>y<13?'#8e2434'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#f0dcb0':'#f7ecd4'));
  nen1.hop(49,49,0,42,-29,4,(x,y)=>y<13?'#8e2434'.trim():y===13?'#f4ead2'.trim():((x*3+y*5+90)%13===0?'#f0dcb0':'#f7ecd4'));
  nen1.hop(-49,49,43,44,-29,-25,'#f4ead2');
  G.add(nen1.ra({s:2}));
  const cuaSo2=new K();
  cuaSo2.hop(-44,-28,17,35,-28,-28,'#f4ead2');
  cuaSo2.hop(-43,-29,18,34,-28,-28,(x,y)=>(x===-36||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo2.hop(-45,-27,15,16,-28,-27,'#f2b83a');
  G.add(cuaSo2.ra({s:2}));
  const cuaSo3=new K();
  cuaSo3.hop(28,44,17,35,-28,-28,'#f4ead2');
  cuaSo3.hop(29,43,18,34,-28,-28,(x,y)=>(x===36||y===26)?'#f4ead2':((x+y+90)%9===0?'#ffffff':'#ffe2b0'));
  cuaSo3.hop(27,45,15,16,-28,-27,'#f2b83a');
  G.add(cuaSo3.ra({s:2}));
  const bien4=new K();
  bien4.hop(-18,18,36,43,-28,-28,(x,y)=>y===36||y===43||Math.abs(x-(0))===18?'#f2c67a':'#8e2434');
  for(let i=0;i<32;i++)if((i*5+287)%7<4)bien4.hop(-16+i,-16+i,38,41,-28+1,-28+1,'#f2c67a');
  G.add(bien4.ra({s:2}));
  const quay5=new K();
  quay5.hop(-18,18,0,12,6,6,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#8e2434');
  quay5.hop(-18,-18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#8e2434');
  quay5.hop(18,18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#8e2434');
  quay5.hop(-17,17,12,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#8e2434');
  quay5.hop(-19,19,12,14,6,6,'#d9dde0');
  quay5.hop(-19,-19,12,14,-5,5,'#d9dde0');
  quay5.hop(19,19,12,14,-5,5,'#d9dde0');
  quay5.hop(-18,18,14,14,-5,5,'#d9dde0');
  quay5.cot(14,16,1.7,1.7,'#f2c67a',3,-13,-2);
  quay5.cot(14,18,1.7,1.7,'#159a97',3,-5,2);
  quay5.cot(14,18,1.7,1.7,'#e8e2d2',3,3,-2);
  quay5.cot(14,16,1.7,1.7,'#d94f7a',3,11,2);
  {const m=quay5.ra({s:2});m.position.copy(nh([-44,0,-40]).position);G.add(m);}
  const quay6=new K();
  quay6.hop(-18,18,0,12,6,6,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#2e7f5a');
  quay6.hop(-18,-18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#2e7f5a');
  quay6.hop(18,18,0,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#2e7f5a');
  quay6.hop(-17,17,12,12,-5,5,(i,j)=>(i+j+90)%8===0?'#f2c67a':'#2e7f5a');
  quay6.hop(-19,19,12,14,6,6,'#d9dde0');
  quay6.hop(-19,-19,12,14,-5,5,'#d9dde0');
  quay6.hop(19,19,12,14,-5,5,'#d9dde0');
  quay6.hop(-18,18,14,14,-5,5,'#d9dde0');
  quay6.cot(14,16,1.7,1.7,'#f2c67a',3,-13,-2);
  quay6.cot(14,18,1.7,1.7,'#159a97',3,-5,2);
  quay6.cot(14,18,1.7,1.7,'#e8e2d2',3,3,-2);
  quay6.cot(14,16,1.7,1.7,'#d94f7a',3,11,2);
  {const m=quay6.ra({s:2});m.position.copy(nh([48,0,-40]).position);G.add(m);}
  const gia7=new K();
  gia7.hop(-12,-12,0,31,-4,4,'#6e7a86');
  gia7.hop(11,12,0,31,-4,4,'#6e7a86');
  gia7.hop(-12,12,2,2,-4,4,'#9fb2c0');
  gia7.cot(2,6,1.8,1.8,'#f2621b',2.8,-8,-2);
  gia7.cot(2,7,1.8,1.8,'#f2b83a',2.8,-4,2);
  gia7.cot(2,8,1.8,1.8,'#3f9e4d',2.8,1,-2);
  gia7.cot(2,8,1.8,1.8,'#e84a6e',2.8,6,2);
  gia7.cot(2,6,1.8,1.8,'#f2621b',2.8,10,-2);
  gia7.hop(-12,12,10,10,-4,4,'#9fb2c0');
  gia7.cot(10,14,1.8,1.8,'#f2b83a',2.8,-8,-2);
  gia7.cot(10,15,1.8,1.8,'#3f9e4d',2.8,-4,2);
  gia7.cot(10,16,1.8,1.8,'#e84a6e',2.8,1,-2);
  gia7.cot(10,14,1.8,1.8,'#f2621b',2.8,6,2);
  gia7.cot(10,14,1.8,1.8,'#f2b83a',2.8,10,-2);
  gia7.hop(-12,12,17,17,-4,4,'#9fb2c0');
  gia7.cot(18,22,1.8,1.8,'#3f9e4d',2.8,-8,-2);
  gia7.cot(18,23,1.8,1.8,'#e84a6e',2.8,-4,2);
  gia7.cot(18,22,1.8,1.8,'#f2621b',2.8,1,-2);
  gia7.cot(18,22,1.8,1.8,'#f2b83a',2.8,6,2);
  gia7.cot(18,22,1.8,1.8,'#3f9e4d',2.8,10,-2);
  gia7.hop(-12,12,24,24,-4,4,'#9fb2c0');
  gia7.cot(25,30,1.8,1.8,'#e84a6e',2.8,-8,-2);
  gia7.cot(25,29,1.8,1.8,'#f2621b',2.8,-4,2);
  gia7.cot(25,30,1.8,1.8,'#f2b83a',2.8,1,-2);
  gia7.cot(25,30,1.8,1.8,'#3f9e4d',2.8,6,2);
  gia7.cot(25,30,1.8,1.8,'#e84a6e',2.8,10,-2);
  {const m=gia7.ra({s:2});m.position.copy(nh([0,0,-50]).position);G.add(m);}
  const ban8=new K();
  ban8.hop(-26,26,24,26,16,16,(i,j,k)=>(i+k+90)%7===0?'#8e2434':'#f4ead2');
  ban8.hop(-26,-26,24,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#8e2434':'#f4ead2');
  ban8.hop(26,26,24,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#8e2434':'#f4ead2');
  ban8.hop(-25,25,26,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#8e2434':'#f4ead2');
  ban8.hop(-24,-23,0,23,-14,-13,'#8e2434');
  ban8.hop(-24,-23,0,23,13,14,'#8e2434');
  ban8.hop(23,24,0,23,-14,-13,'#8e2434');
  ban8.hop(23,24,0,23,13,14,'#8e2434');
  {const m=ban8.ra();m.position.copy(nh([-62,0,4]).position);G.add(m);}
  const ban9=new K();
  ban9.hop(-26,26,24,26,16,16,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#f4ead2');
  ban9.hop(-26,-26,24,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#f4ead2');
  ban9.hop(26,26,24,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#f4ead2');
  ban9.hop(-25,25,26,26,-15,15,(i,j,k)=>(i+k+90)%7===0?'#2e7f5a':'#f4ead2');
  ban9.hop(-24,-23,0,23,-14,-13,'#2e7f5a');
  ban9.hop(-24,-23,0,23,13,14,'#2e7f5a');
  ban9.hop(23,24,0,23,-14,-13,'#2e7f5a');
  ban9.hop(23,24,0,23,13,14,'#2e7f5a');
  {const m=ban9.ra();m.position.copy(nh([64,0,6]).position);G.add(m);}
  const ghe10=new K();
  ghe10.hop(-8,8,15,17,8,8,'#8e2434');
  ghe10.hop(-8,-8,15,17,-7,7,'#8e2434');
  ghe10.hop(8,8,15,17,-7,7,'#8e2434');
  ghe10.hop(-7,7,17,17,-7,7,'#8e2434');
  ghe10.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe10.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe10.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe10.hop(6,7,0,14,6,7,'#5a4632');
  ghe10.hop(-8,8,28,32,-9,-8,'#8e2434');
  ghe10.hop(-8,-7,18,27,-9,-8,'#8e2434');
  ghe10.hop(7,8,18,27,-9,-8,'#8e2434');
  ghe10.hop(-8,8,21,23,-9,-8,'#8e2434');
  {const m=ghe10.ra();m.position.copy(nh([-78,0,28]).position);G.add(m);}
  const ghe11=new K();
  ghe11.hop(-8,8,15,17,8,8,'#8e2434');
  ghe11.hop(-8,-8,15,17,-7,7,'#8e2434');
  ghe11.hop(8,8,15,17,-7,7,'#8e2434');
  ghe11.hop(-7,7,17,17,-7,7,'#8e2434');
  ghe11.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe11.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe11.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe11.hop(6,7,0,14,6,7,'#5a4632');
  ghe11.hop(-8,8,28,32,-9,-8,'#8e2434');
  ghe11.hop(-8,-7,18,27,-9,-8,'#8e2434');
  ghe11.hop(7,8,18,27,-9,-8,'#8e2434');
  ghe11.hop(-8,8,21,23,-9,-8,'#8e2434');
  {const m=ghe11.ra();m.position.copy(nh([-46,0,28]).position);G.add(m);}
  const ghe12=new K();
  ghe12.hop(-8,8,15,17,8,8,'#2e7f5a');
  ghe12.hop(-8,-8,15,17,-7,7,'#2e7f5a');
  ghe12.hop(8,8,15,17,-7,7,'#2e7f5a');
  ghe12.hop(-7,7,17,17,-7,7,'#2e7f5a');
  ghe12.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe12.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe12.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe12.hop(6,7,0,14,6,7,'#5a4632');
  ghe12.hop(-8,8,28,32,-9,-8,'#2e7f5a');
  ghe12.hop(-8,-7,18,27,-9,-8,'#2e7f5a');
  ghe12.hop(7,8,18,27,-9,-8,'#2e7f5a');
  ghe12.hop(-8,8,21,23,-9,-8,'#2e7f5a');
  {const m=ghe12.ra();m.position.copy(nh([48,0,30]).position);G.add(m);}
  const ghe13=new K();
  ghe13.hop(-8,8,15,17,8,8,'#2e7f5a');
  ghe13.hop(-8,-8,15,17,-7,7,'#2e7f5a');
  ghe13.hop(8,8,15,17,-7,7,'#2e7f5a');
  ghe13.hop(-7,7,17,17,-7,7,'#2e7f5a');
  ghe13.hop(-7,-6,0,14,-7,-6,'#5a4632');
  ghe13.hop(-7,-6,0,14,6,7,'#5a4632');
  ghe13.hop(6,7,0,14,-7,-6,'#5a4632');
  ghe13.hop(6,7,0,14,6,7,'#5a4632');
  ghe13.hop(-8,8,28,32,-9,-8,'#2e7f5a');
  ghe13.hop(-8,-7,18,27,-9,-8,'#2e7f5a');
  ghe13.hop(7,8,18,27,-9,-8,'#2e7f5a');
  ghe13.hop(-8,8,21,23,-9,-8,'#2e7f5a');
  {const m=ghe13.ra();m.position.copy(nh([80,0,30]).position);G.add(m);}
  const dentran14=new K();
  dentran14.hop(0,0,80,94,0,0,'#5a4632');
  {const rxF=yy=>11-(yy-72)*.9,rzF=yy=>11-(yy-72)*.9;for(let y=72;y<=79;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f2c67a';if(cc!==undefined&&cc!==null)dentran14.set(x,y,z,cc);}}}
  dentran14.cot(68,71,4,4,'#ffe6a3',2.6,0,0);
  {const m=dentran14.ra();m.position.copy(nh([-40,0,-8]).position);G.add(m);}
  const dentran15=new K();
  dentran15.hop(0,0,80,94,0,0,'#5a4632');
  {const rxF=yy=>11-(yy-72)*.9,rzF=yy=>11-(yy-72)*.9;for(let y=72;y<=79;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#f2c67a';if(cc!==undefined&&cc!==null)dentran15.set(x,y,z,cc);}}}
  dentran15.cot(68,71,4,4,'#ffe6a3',2.6,0,0);
  {const m=dentran15.ra();m.position.copy(nh([44,0,-8]).position);G.add(m);}
  const cay16=new K();
  {const rxF=y=>7+(y-6)*.22,rzF=y=>7+(y-6)*.22;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#8e2434';if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(12,12,y=>7+(y-6)*.22,y=>7+(y-6)*.22,'#8e2434',3.4,0,0);
  {const rxF=y=>11-Math.abs(y-26)*.62,rzF=y=>11-Math.abs(y-26)*.62;for(let y=21;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(31,31,y=>11-Math.abs(y-26)*.62,y=>11-Math.abs(y-26)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-19)*.62,rzF=y=>7.5-Math.abs(y-19)*.62;for(let y=16.0;y<=22.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(22.0,22.0,y=>7.5-Math.abs(y-19)*.62,y=>7.5-Math.abs(y-19)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-20)*.62,rzF=y=>7.5-Math.abs(y-20)*.62;for(let y=17.0;y<=23.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(23.0,23.0,y=>7.5-Math.abs(y-20)*.62,y=>7.5-Math.abs(y-20)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-33)*.62,rzF=y=>7.5-Math.abs(y-33)*.62;for(let y=30.0;y<=36.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay16.set(x,y,z,cc);}}}
  cay16.cot(36.0,36.0,y=>7.5-Math.abs(y-33)*.62,y=>7.5-Math.abs(y-33)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay16.ra();m.position.copy(nh([-88,0,-36]).position);G.add(m);}
  return G;}};
