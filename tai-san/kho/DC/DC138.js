// lọ thuốc màu: lo thuoc mau tim, tia sang vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC138',ten:'lọ thuốc màu',cam:[0,26,0],
 dung(){const G=nh(null);
  const chai1=new K();
  {const rxF=9,rzF=9;for(let y=0;y<=20;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#8a6ec8';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(20,20,9,9,'#8a6ec8',3.2,0,0);
  {const rxF=y=>9-(y-20)*.62,rzF=y=>9-(y-20)*.62;for(let y=21;y<=25;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#b49ae8';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(25,25,y=>9-(y-20)*.62,y=>9-(y-20)*.62,'#b49ae8',3,0,0);
  chai1.cot(26,26,3.42,3.42,'#b49ae8',3,0,0);
  chai1.cot(27,30,3.96,3.96,'#5e3a7a',3,0,0);
  chai1.hop(-8,8,7,15,8,9,'#f7f3e8');
  chai1.hop(-6,5,11,12,10,10,'#5e3a7a');
  G.add(chai1.ra());
  const sao2=new K();
  sao2.cot(34,36,2.2,2.2,'#ffd23a',2.6,-6,-4);
  sao2.cot(37,39,1.9600000000000002,1.9600000000000002,'#ffd23a',2.6,-3,0);
  sao2.cot(40,42,1.7200000000000002,1.7200000000000002,'#ffd23a',2.6,0,4);
  sao2.cot(43,45,1.4800000000000002,1.4800000000000002,'#ffd23a',2.6,3,-4);
  sao2.cot(46,48,1.2400000000000002,1.2400000000000002,'#ffd23a',2.6,6,0);
  sao2.cot(49,51,1.0000000000000002,1.0000000000000002,'#ffd23a',2.6,9,4);
  G.add(sao2.ra());
  return G;}};
