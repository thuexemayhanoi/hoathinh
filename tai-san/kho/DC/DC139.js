// vạc thuốc: vac thuoc tim soi xanh, lua duoi day
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC139',ten:'vạc thuốc',
 dung(){const G=nh(null);
  const vac1=new K();
  vac1.hop(-16,-12,0,8,-2,2,'#4a3226');
  vac1.hop(-2,2,0,8,-2,2,'#4a3226');
  vac1.hop(12,16,0,8,-2,2,'#4a3226');
  {const rxF=10,rzF=10;for(let y=6;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#e84a1b';if(c2!==undefined&&c2!==null)vac1.set(x,y,z,c2);}}}
  vac1.cot(12,12,10,10,'#e84a1b',2.8,0,0);
  {const rxF=6,rzF=6;for(let y=10;y<=14;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#ffb03a';if(c2!==undefined&&c2!==null)vac1.set(x,y,z,c2);}}}
  vac1.cot(14,14,6,6,'#ffb03a',2.8,0,0);
  {const rxF=y=>16+(y-13)*.42,rzF=y=>16+(y-13)*.42;for(let y=13;y<=36;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j%7===0)?'#5e4a76':'#3a2c4f')(x,y,z);if(c2!==undefined&&c2!==null)vac1.set(x,y,z,c2);}}}
  {const rxF=26,rzF=26;for(let y=37;y<=39;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7a5a9e';if(c2!==undefined&&c2!==null)vac1.set(x,y,z,c2);}}}
  {const rxF=22,rzF=22;for(let y=42;y<=43;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7fe8a8';if(c2!==undefined&&c2!==null)vac1.set(x,y,z,c2);}}}
  vac1.cot(44,46,3.0,3.0,'#a6efe4',2.6,-14,-7);
  vac1.cot(47,49,2.7,2.7,'#a6efe4',2.6,-9,0);
  vac1.cot(50,52,2.4,2.4,'#a6efe4',2.6,-4,7);
  vac1.cot(53,55,2.1,2.1,'#a6efe4',2.6,1,-7);
  vac1.cot(56,58,1.8,1.8,'#a6efe4',2.6,6,0);
  vac1.cot(59,61,1.5,1.5,'#a6efe4',2.6,11,7);
  vac1.cot(62,64,1.2000000000000002,1.2000000000000002,'#a6efe4',2.6,16,-7);
  vac1.hop(18,34,42,44,-2,2,'#8a5a34');
  vac1.cot(40,46,4.4,4.4,'#a56b3e',2.8,36,0);
  G.add(vac1.ra());
  return G;}};
