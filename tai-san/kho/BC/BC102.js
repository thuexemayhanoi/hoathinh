// công viên sáng sớm: dung mo mat truoc, cho dung trong, may quay 3 goc. Don vi khoi, Thu Ha cao 58.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'BC102',ten:'công viên sáng sớm',
 cho:{thuHa:[-16,14],vaiPhu:[24,16]},
 may:[{ten:'toan canh',cam:[0,54,234],nhin:[0,32,-14],fov:38},
      {ten:'goc trai',cam:[-94,46,104],nhin:[8,28,-16],fov:34},
      {ten:'goc phai',cam:[96,50,96],nhin:[-8,30,-18],fov:36}],
 dung(){const G=nh(null);
  const nen1=new K();
  nen1.hop(-56,56,-1,-1,-34,30,(x,y,z)=>(x*7+z*13+90)%9===0?'#9ad48a':'#7ab86a');
  nen1.hop(-56,56,-1,0,21,30,(x,y,z)=>(Math.floor((x+90)/7)+Math.floor((z+90)/5))%2?'#c8b490':((x+z+90)%13===0?'#f4ead2':'#c8b490'));
  nen1.hop(-56,56,0,0,20,20,'#f2c67a');
  G.add(nen1.ra({s:2}));
  const troi2=new K();
  troi2.cot(77,107,yy=>Math.sqrt(Math.max(1,225-(yy-92)*(yy-92))),2.4,'#ffd23a',2.6,0,0);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;for(let d=18;d<26;d+=2)troi2.set(Math.round(Math.cos(a)*d),92+Math.round(Math.sin(a)*d),0,'#ffa02c');}
  {const m=troi2.ra();m.position.copy(nh([-84,0,-62]).position);G.add(m);}
  const may3=new K();
  {const rxF=yy=>11-Math.abs(yy-103)*.55,rzF=yy=>7.92-Math.abs(yy-103)*.4;for(let y=98;y<=109;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-17+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#fff0d8';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-105)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-105)*.4;for(let y=98;y<=113;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#fff0d8';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-103)*.55,rzF=yy=>7.92-Math.abs(yy-103)*.4;for(let y=98;y<=109;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#fff0d8';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-104)*.55,rzF=yy=>8.64-Math.abs(yy-104)*.4;for(let y=98;y<=110;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#fff0d8';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-104)*.55,rzF=yy=>8.64-Math.abs(yy-104)*.4;for(let y=98;y<=110;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#fff0d8';if(cc!==undefined&&cc!==null)may3.set(x,y,z,cc);}}}
  {const m=may3.ra();m.position.copy(nh([-30,0,-58]).position);G.add(m);}
  const may4=new K();
  {const rxF=yy=>11-Math.abs(yy-109)*.55,rzF=yy=>7.92-Math.abs(yy-109)*.4;for(let y=104;y<=115;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-16+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffe8c8';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>15-Math.abs(yy-111)*.55,rzF=yy=>10.799999999999999-Math.abs(yy-111)*.4;for(let y=104;y<=119;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffe8c8';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>11-Math.abs(yy-109)*.55,rzF=yy=>7.92-Math.abs(yy-109)*.4;for(let y=104;y<=115;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=15+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffe8c8';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-110)*.55,rzF=yy=>8.64-Math.abs(yy-110)*.4;for(let y=104;y<=116;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-8+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffe8c8';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const rxF=yy=>12-Math.abs(yy-110)*.55,rzF=yy=>8.64-Math.abs(yy-110)*.4;for(let y=104;y<=116;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=7+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc='#ffe8c8';if(cc!==undefined&&cc!==null)may4.set(x,y,z,cc);}}}
  {const m=may4.ra();m.position.copy(nh([58,0,-62]).position);G.add(m);}
  const cay5=new K();
  cay5.cot(0,34,2.7,2.7,'#6e4525',3.4,0,0);
  cay5.cot(22,40,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-48)*.62,rzF=y=>11-Math.abs(y-48)*.62;for(let y=43;y<=53;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(53,53,y=>11-Math.abs(y-48)*.62,y=>11-Math.abs(y-48)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-41)*.62,rzF=y=>7.5-Math.abs(y-41)*.62;for(let y=38.0;y<=44.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(44.0,44.0,y=>7.5-Math.abs(y-41)*.62,y=>7.5-Math.abs(y-41)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-42)*.62,rzF=y=>7.5-Math.abs(y-42)*.62;for(let y=39.0;y<=45.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(45.0,45.0,y=>7.5-Math.abs(y-42)*.62,y=>7.5-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-55)*.62,rzF=y=>7.5-Math.abs(y-55)*.62;for(let y=52.0;y<=58.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay5.set(x,y,z,cc);}}}
  cay5.cot(58.0,58.0,y=>7.5-Math.abs(y-55)*.62,y=>7.5-Math.abs(y-55)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay5.ra();m.position.copy(nh([-84,0,-24]).position);G.add(m);}
  const cay6=new K();
  cay6.cot(0,28,2.7,2.7,'#6e4525',3.4,0,0);
  cay6.cot(18,34,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-42)*.62,rzF=y=>11-Math.abs(y-42)*.62;for(let y=37;y<=47;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(47,47,y=>11-Math.abs(y-42)*.62,y=>11-Math.abs(y-42)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-35)*.62,rzF=y=>7.5-Math.abs(y-35)*.62;for(let y=32.0;y<=38.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(38.0,38.0,y=>7.5-Math.abs(y-35)*.62,y=>7.5-Math.abs(y-35)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-36)*.62,rzF=y=>7.5-Math.abs(y-36)*.62;for(let y=33.0;y<=39.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(39.0,39.0,y=>7.5-Math.abs(y-36)*.62,y=>7.5-Math.abs(y-36)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-49)*.62,rzF=y=>7.5-Math.abs(y-49)*.62;for(let y=46.0;y<=52.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c')(x,y,z);if(cc!==undefined&&cc!==null)cay6.set(x,y,z,cc);}}}
  cay6.cot(52.0,52.0,y=>7.5-Math.abs(y-49)*.62,y=>7.5-Math.abs(y-49)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#67b95c',2.6,0,0);
  {const m=cay6.ra();m.position.copy(nh([-34,0,-44]).position);G.add(m);}
  const cay7=new K();
  cay7.cot(0,30,2.7,2.7,'#6e4525',3.4,0,0);
  cay7.cot(20,36,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-44)*.62,rzF=y=>11-Math.abs(y-44)*.62;for(let y=39;y<=49;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(49,49,y=>11-Math.abs(y-44)*.62,y=>11-Math.abs(y-44)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-37)*.62,rzF=y=>7.5-Math.abs(y-37)*.62;for(let y=34.0;y<=40.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(40.0,40.0,y=>7.5-Math.abs(y-37)*.62,y=>7.5-Math.abs(y-37)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-38)*.62,rzF=y=>7.5-Math.abs(y-38)*.62;for(let y=35.0;y<=41.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(41.0,41.0,y=>7.5-Math.abs(y-38)*.62,y=>7.5-Math.abs(y-38)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-51)*.62,rzF=y=>7.5-Math.abs(y-51)*.62;for(let y=48.0;y<=54.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d')(x,y,z);if(cc!==undefined&&cc!==null)cay7.set(x,y,z,cc);}}}
  cay7.cot(54.0,54.0,y=>7.5-Math.abs(y-51)*.62,y=>7.5-Math.abs(y-51)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f9e4d',2.6,0,0);
  {const m=cay7.ra();m.position.copy(nh([44,0,-46]).position);G.add(m);}
  const cay8=new K();
  cay8.cot(0,33,2.7,2.7,'#6e4525',3.4,0,0);
  cay8.cot(22,39,1.6,1.6,'#7a5130',3,5,0);
  {const rxF=y=>11-Math.abs(y-47)*.62,rzF=y=>11-Math.abs(y-47)*.62;for(let y=42;y<=52;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(52,52,y=>11-Math.abs(y-47)*.62,y=>11-Math.abs(y-47)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d',2.6,0,0);
  {const rxF=y=>7.5-Math.abs(y-40)*.62,rzF=y=>7.5-Math.abs(y-40)*.62;for(let y=37.0;y<=43.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-9+Math.round(Math.cos(a)*Rx),z=2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(43.0,43.0,y=>7.5-Math.abs(y-40)*.62,y=>7.5-Math.abs(y-40)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d',2.6,-9,2);
  {const rxF=y=>7.5-Math.abs(y-41)*.62,rzF=y=>7.5-Math.abs(y-41)*.62;for(let y=38.0;y<=44.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=9+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(44.0,44.0,y=>7.5-Math.abs(y-41)*.62,y=>7.5-Math.abs(y-41)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d',2.6,9,-2);
  {const rxF=y=>7.5-Math.abs(y-54)*.62,rzF=y=>7.5-Math.abs(y-54)*.62;for(let y=51.0;y<=57.0;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const cc=((i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d')(x,y,z);if(cc!==undefined&&cc!==null)cay8.set(x,y,z,cc);}}}
  cay8.cot(57.0,57.0,y=>7.5-Math.abs(y-54)*.62,y=>7.5-Math.abs(y-54)*.62,(i,j,k)=>(i+j+k+90)%6===0?'#67b95c':'#3f8c4d',2.6,0,0);
  {const m=cay8.ra();m.position.copy(nh([90,0,-22]).position);G.add(m);}
  const gheda9=new K();
  gheda9.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda9.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda9.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda9.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda9.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda9.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda9.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda9.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda9.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda9.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda9.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda9.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda9.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda9.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda9.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda9.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda9.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda9.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda9.ra();m.position.copy(nh([-58,0,16]).position);G.add(m);}
  const gheda10=new K();
  gheda10.hop(-20,20,13,16,8,8,'#9fb2c0');
  gheda10.hop(-20,-20,13,16,-7,7,'#9fb2c0');
  gheda10.hop(20,20,13,16,-7,7,'#9fb2c0');
  gheda10.hop(-19,19,16,16,-7,7,'#9fb2c0');
  gheda10.hop(-20,20,24,34,-7,-7,'#9fb2c0');
  gheda10.hop(-20,-20,24,34,-9,-8,'#9fb2c0');
  gheda10.hop(20,20,24,34,-9,-8,'#9fb2c0');
  gheda10.hop(-19,19,34,34,-9,-8,'#9fb2c0');
  gheda10.hop(-18,-13,0,12,7,7,'#7e8fa0');
  gheda10.hop(-18,-18,0,12,-6,6,'#7e8fa0');
  gheda10.hop(-13,-13,0,12,-6,6,'#7e8fa0');
  gheda10.hop(-17,-14,12,12,-6,6,'#7e8fa0');
  gheda10.hop(13,18,0,12,7,7,'#7e8fa0');
  gheda10.hop(13,13,0,12,-6,6,'#7e8fa0');
  gheda10.hop(18,18,0,12,-6,6,'#7e8fa0');
  gheda10.hop(14,17,12,12,-6,6,'#7e8fa0');
  gheda10.hop(-18,-13,17,23,-10,-7,'#7e8fa0');
  gheda10.hop(13,18,17,23,-10,-7,'#7e8fa0');
  {const m=gheda10.ra();m.position.copy(nh([62,0,18]).position);G.add(m);}
  const be11=new K();
  be11.hop(-20,20,0,2,9,9,'#c8d4dc');
  be11.hop(-20,-20,0,2,-8,8,'#c8d4dc');
  be11.hop(20,20,0,2,-8,8,'#c8d4dc');
  be11.hop(-19,19,2,2,-8,8,'#c8d4dc');
  be11.hop(-19,19,0,2,8,8,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#d8f4fc':'#7fd4f2');
  be11.hop(-19,-19,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#d8f4fc':'#7fd4f2');
  be11.hop(19,19,0,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#d8f4fc':'#7fd4f2');
  be11.hop(-18,18,2,2,-7,7,(i,j,k)=>(Math.sin(i*.32)+Math.cos(k*.45))>1.25?'#d8f4fc':'#7fd4f2');
  {const m=be11.ra({s:2});m.position.copy(nh([0,0,-36]).position);G.add(m);}
  const den12=new K();
  den12.cot(0,4,5,5,'#33404f',3.4,0,0);
  den12.cot(5,50,1.7,1.7,'#33404f',3,0,0);
  den12.cot(51,58,y=>5.2-(y-51)*.34,y=>5.2-(y-51)*.34,'#ffe6a3',3,0,0);
  den12.cot(59,61,3.4,3.4,'#33404f',3,0,0);
  {const m=den12.ra();m.position.copy(nh([-84,0,34]).position);G.add(m);}
  const den13=new K();
  den13.cot(0,4,5,5,'#33404f',3.4,0,0);
  den13.cot(5,50,1.7,1.7,'#33404f',3,0,0);
  den13.cot(51,58,y=>5.2-(y-51)*.34,y=>5.2-(y-51)*.34,'#ffe6a3',3,0,0);
  den13.cot(59,61,3.4,3.4,'#33404f',3,0,0);
  {const m=den13.ra();m.position.copy(nh([88,0,36]).position);G.add(m);}
  const rao14=new K();
  for(let i=-80;i<=80;i+=12){ rao14.hop(i,i+1,0,24,-1,0,'#7a9a6a');rao14.hop(i,i+1,25,27,-1,0,'#a56b3e');}
  rao14.hop(-80,80,8,10,-2,-2,'#7a9a6a');
  rao14.hop(-80,80,18,20,-2,-2,'#7a9a6a');
  {const m=rao14.ra();m.position.copy(nh([0,0,50]).position);G.add(m);}
  return G;}};
