// nồi cơm điện: noi com dien trang nut do xanh
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC157',ten:'nồi cơm điện',
 dung(){const G=nh(null);
  const noi1=new K();
  {const rxF=20,rzF=20;for(let y=0;y<=26;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>j<5?'#c8d0d4':((i+j+k+90)%17===0?'#f7d8e0':'#f4f0e8'))(x,y,z);if(c2!==undefined&&c2!==null)noi1.set(x,y,z,c2);}}}
  {const rxF=y=>20-(y-27)*1.1,rzF=y=>20-(y-27)*1.1;for(let y=27;y<=32;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#e8e2d2';if(c2!==undefined&&c2!==null)noi1.set(x,y,z,c2);}}}
  noi1.cot(32,32,y=>20-(y-27)*1.1,y=>20-(y-27)*1.1,'#e8e2d2',3.2,0,0);
  noi1.cot(33,36,6,6,'#8e2434',3,0,0);
  noi1.hop(-8,8,12,20,19,21,'#26303c');
  noi1.cot(15,17,2.4,1.4,'#e84a1b',2.8,-4,22);
  noi1.cot(15,17,2.4,1.4,'#3f9e4d',2.8,4,22);
  noi1.hop(-26,-20,18,22,-3,3,'#9fb2c0');
  noi1.hop(20,26,18,22,-3,3,'#9fb2c0');
  noi1.hop(-3,3,6,10,20,22,'#f2b83a');
  G.add(noi1.ra());
  return G;}};
