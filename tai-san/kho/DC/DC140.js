// chai nước mắm: chai nuoc mam nau do nhan vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC140',ten:'chai nước mắm',cam:[0,28,0],
 dung(){const G=nh(null);
  const chai1=new K();
  {const rxF=8,rzF=8;for(let y=0;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#a85a2e';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(24,24,8,8,'#a85a2e',3.2,0,0);
  {const rxF=y=>8-(y-24)*.62,rzF=y=>8-(y-24)*.62;for(let y=25;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c98a5a';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(30,30,y=>8-(y-24)*.62,y=>8-(y-24)*.62,'#c98a5a',3,0,0);
  chai1.cot(31,32,3.04,3.04,'#c98a5a',3,0,0);
  chai1.cot(33,36,3.52,3.52,'#8e2434',3,0,0);
  chai1.hop(-7,7,8,18,7,8,'#f7e8c6');
  chai1.hop(-5,4,13,15,9,9,'#8e2434');
  G.add(chai1.ra());
  return G;}};
