// đèn đỏ chờ máy: den do cho may ba mau, hop dem nguoc
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC130',ten:'đèn đỏ chờ máy',
 dung(){const G=nh(null);
  const den1=new K();
  {const rxF=9,rzF=9;for(let y=0;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#33404f';if(c2!==undefined&&c2!==null)den1.set(x,y,z,c2);}}}
  den1.cot(5,5,9,9,'#33404f',3.2,0,0);
  den1.cot(5,34,2.6,2.6,'#26303c',3,0,0);
  den1.hop(-11,11,35,78,8,8,'#1e2632');
  den1.hop(-11,11,35,78,-8,-8,'#1e2632');
  den1.hop(-11,-11,35,78,-7,7,'#1e2632');
  den1.hop(11,11,35,78,-7,7,'#1e2632');
  den1.hop(-10,10,78,78,-7,7,'#1e2632');
  den1.cot(62,74,7.4,2.4,'#e84a1b',2.8,0,9);
  den1.hop(-9,9,75,77,6,13,'#151c24');
  den1.cot(48,60,7.4,2.4,'#f2b83a',2.8,0,9);
  den1.hop(-9,9,61,63,6,13,'#151c24');
  den1.cot(34,46,7.4,2.4,'#3f9e4d',2.8,0,9);
  den1.hop(-9,9,47,49,6,13,'#151c24');
  den1.hop(13,25,56,72,4,4,'#26303c');
  den1.hop(13,25,56,72,-4,-4,'#26303c');
  den1.hop(13,13,56,72,-3,3,'#26303c');
  den1.hop(25,25,56,72,-3,3,'#26303c');
  den1.hop(14,24,72,72,-3,3,'#26303c');
  den1.hop(15,23,59,69,5,5,'#e84a1b');
  G.add(den1.ra());
  return G;}};
