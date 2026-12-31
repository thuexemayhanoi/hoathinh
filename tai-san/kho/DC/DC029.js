// chai nước khoáng: chai nuoc khoang xanh trong
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC029',ten:'chai nước khoáng',cam:[0,30,0],
 dung(){const G=nh(null);
  const chai1=new K();
  {const rxF=8.5,rzF=8.5;for(let y=0;y<=25;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#8fd4f2';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(25,25,8.5,8.5,'#8fd4f2',3.2,0,0);
  {const rxF=y=>8.5-(y-25)*.62,rzF=y=>8.5-(y-25)*.62;for(let y=26;y<=31;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#bfe8fa';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(31,31,y=>8.5-(y-25)*.62,y=>8.5-(y-25)*.62,'#bfe8fa',3,0,0);
  chai1.cot(32,34,3.23,3.23,'#bfe8fa',3,0,0);
  chai1.cot(35,38,3.74,3.74,'#2e6fb7',3,0,0);
  chai1.hop(-7.5,7.5,9,19,7.5,8.5,'#ffffff');
  chai1.hop(-5.5,4.5,14,15,9.5,9.5,'#2e6fb7');
  G.add(chai1.ra());
  return G;}};
