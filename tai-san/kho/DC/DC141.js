// mẹt bún đậu: met bun dau mam tom, dau vang rau xanh
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC141',ten:'mẹt bún đậu',
 dung(){const G=nh(null);
  const met1=new K();
  {const rxF=34,rzF=34;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#c8a06a':'#e0bc84')(x,y,z);if(c2!==undefined&&c2!==null)met1.set(x,y,z,c2);}}}
  met1.cot(3,3,34,34,(i,j,k)=>(Math.floor((i+90)/6)+Math.floor((k+90)/6))%2?'#c8a06a':'#e0bc84',3,0,0);
  {const rxF=34,rzF=34;for(let y=4;y<=6;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#a67c44';if(c2!==undefined&&c2!==null)met1.set(x,y,z,c2);}}}
  G.add(met1.ra());
  const bat2=new K();
  bat2.cot(0,2,5.4,5.4,'#f4ead2',3.2,0,0);
  {const rxF=y=>6.6000000000000005+(y-2)*0.86,rzF=y=>6.6000000000000005+(y-2)*0.86;for(let y=2;y<=9;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j%4===0)?'#ffffff':'#f4ead2')(x,y,z);if(c2!==undefined&&c2!==null)bat2.set(x,y,z,c2);}}}
  bat2.cot(9,9,y=>6.6000000000000005+(y-2)*0.86,y=>6.6000000000000005+(y-2)*0.86,(i,j)=>(j%4===0)?'#ffffff':'#f4ead2',3,0,0);
  bat2.cot(2,2,y=>6.6000000000000005+(y-2)*0.86,y=>6.6000000000000005+(y-2)*0.86,(i,j)=>(j%4===0)?'#ffffff':'#f4ead2',3,0,0);
  bat2.cot(9,10,11.040000000000001,11.040000000000001,'#8a5a7a',2.8,0,0);
  for(let i=0;i<12;i++){const a=i*2.4,rr=3+(i%4)*2.2;bat2.set(0+Math.round(Math.cos(a)*rr),11,0+Math.round(Math.sin(a)*rr),i%3?'#e8d88a':'#e84a1b');}
  G.add(bat2.ra());
  const bun3=new K();
  {const rxF=8,rzF=8;for(let y=6;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-20+Math.round(Math.cos(a)*Rx),z=-12+Math.round(Math.sin(a)*Rz);const c2='#ffffff';if(c2!==undefined&&c2!==null)bun3.set(x,y,z,c2);}}}
  bun3.cot(11,11,8,8,'#ffffff',2.8,-20,-12);
  for(let j=0;j<8;j++){const a=j*2.4;bun3.set(-20+Math.round(Math.cos(a)*5),12,-12+Math.round(Math.sin(a)*5),'#e8e2d2');}
  {const rxF=8,rzF=8;for(let y=6;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-22+Math.round(Math.cos(a)*Rx),z=8+Math.round(Math.sin(a)*Rz);const c2='#ffffff';if(c2!==undefined&&c2!==null)bun3.set(x,y,z,c2);}}}
  bun3.cot(11,11,8,8,'#ffffff',2.8,-22,8);
  for(let j=0;j<8;j++){const a=j*2.4;bun3.set(-22+Math.round(Math.cos(a)*5),12,8+Math.round(Math.sin(a)*5),'#e8e2d2');}
  {const rxF=8,rzF=8;for(let y=6;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=20+Math.round(Math.cos(a)*Rx),z=-14+Math.round(Math.sin(a)*Rz);const c2='#ffffff';if(c2!==undefined&&c2!==null)bun3.set(x,y,z,c2);}}}
  bun3.cot(11,11,8,8,'#ffffff',2.8,20,-14);
  for(let j=0;j<8;j++){const a=j*2.4;bun3.set(20+Math.round(Math.cos(a)*5),12,-14+Math.round(Math.sin(a)*5),'#e8e2d2');}
  {const rxF=8,rzF=8;for(let y=6;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=22+Math.round(Math.cos(a)*Rx),z=10+Math.round(Math.sin(a)*Rz);const c2='#ffffff';if(c2!==undefined&&c2!==null)bun3.set(x,y,z,c2);}}}
  bun3.cot(11,11,8,8,'#ffffff',2.8,22,10);
  for(let j=0;j<8;j++){const a=j*2.4;bun3.set(22+Math.round(Math.cos(a)*5),12,10+Math.round(Math.sin(a)*5),'#e8e2d2');}
  {const rxF=8,rzF=8;for(let y=6;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=22+Math.round(Math.sin(a)*Rz);const c2='#ffffff';if(c2!==undefined&&c2!==null)bun3.set(x,y,z,c2);}}}
  bun3.cot(11,11,8,8,'#ffffff',2.8,0,22);
  for(let j=0;j<8;j++){const a=j*2.4;bun3.set(0+Math.round(Math.cos(a)*5),12,22+Math.round(Math.sin(a)*5),'#e8e2d2');}
  bun3.hop(-17,-7,6,11,14,22,'#f2c67a');
  bun3.hop(-17,-7,12,13,14,22,'#e8a83a');
  bun3.hop(9,19,6,11,16,24,'#f2c67a');
  bun3.hop(9,19,12,13,16,24,'#e8a83a');
  bun3.hop(-31,-21,6,11,-6,2,'#f2c67a');
  bun3.hop(-31,-21,12,13,-6,2,'#e8a83a');
  bun3.hop(21,31,6,11,-8,0,'#f2c67a');
  bun3.hop(21,31,12,13,-8,0,'#e8a83a');
  bun3.cot(7,10,3.4,3.4,'#67b95c',2.6,-24,24);
  bun3.cot(7,10,3.4,3.4,'#3f9e4d',2.6,-19,20);
  bun3.cot(7,10,3.4,3.4,'#67b95c',2.6,-14,16);
  bun3.cot(7,10,3.4,3.4,'#3f9e4d',2.6,-9,24);
  bun3.cot(7,10,3.4,3.4,'#67b95c',2.6,-4,20);
  bun3.cot(7,10,3.4,3.4,'#3f9e4d',2.6,1,16);
  bun3.cot(7,10,3.4,3.4,'#67b95c',2.6,6,24);
  bun3.cot(7,10,3.4,3.4,'#3f9e4d',2.6,11,20);
  bun3.cot(7,10,3.4,3.4,'#67b95c',2.6,16,16);
  bun3.cot(7,10,3.4,3.4,'#3f9e4d',2.6,21,24);
  G.add(bun3.ra());
  return G;}};
