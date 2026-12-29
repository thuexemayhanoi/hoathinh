// chai dầu gió: chai dau gio xanh la nho
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC096',ten:'chai dầu gió',cam:[0,22,0],
 dung(){const G=nh(null);
  const chai1=new K();
  {const rxF=7,rzF=7;for(let y=0;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7fc898';if(c2!==undefined&&c2!==null)chai1.set(x,y,z,c2);}}}
  chai1.cot(17,17,7,7,'#7fc898',3.2,0,0);
  chai1.cot(18,21,y=>7-(y-17)*.62,y=>7-(y-17)*.62,'#a8dcb8',3,0,0);
  chai1.cot(22,22,2.66,2.66,'#a8dcb8',3,0,0);
  chai1.cot(23,26,3.08,3.08,'#2e7f5a',3,0,0);
  chai1.hop(-6,6,6,13,6,7,'#f4ead2');
  chai1.hop(-4,3,9,10,8,8,'#2e7f5a');
  G.add(chai1.ra());
  const la2=new K();
  la2.cot(12,17,4.4,1.2,'#2e7f5a',2.6,0,8);
  G.add(la2.ra());
  return G;}};
