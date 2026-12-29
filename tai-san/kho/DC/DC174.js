// loa công viên: loa cong vien tren cot, mai xanh
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC174',ten:'loa công viên',
 dung(){const G=nh(null);
  const loa1=new K();
  {const rxF=10,rzF=10;for(let y=0;y<=8;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#4a5866';if(c2!==undefined&&c2!==null)loa1.set(x,y,z,c2);}}}
  loa1.cot(8,8,10,10,'#4a5866',3.2,0,0);
  loa1.cot(8,54,3,3,'#33404f',3,0,0);
  loa1.hop(-13,13,55,82,10,10,'#26303c');
  loa1.hop(-13,13,55,82,-10,-10,'#26303c');
  loa1.hop(-13,-13,55,82,-9,9,'#26303c');
  loa1.hop(13,13,55,82,-9,9,'#26303c');
  loa1.hop(-12,12,82,82,-9,9,'#26303c');
  loa1.cot(63.6,80.4,8.4,2.4,'#4a5866',2.8,0,11);
  loa1.cot(69,75,3,2.8,'#151c24',2.8,0,12);
  loa1.cot(54,66,6,2.4,'#c93a2a',2.8,0,11);
  loa1.cot(57,63,3,2.8,'#151c24',2.8,0,12);
  loa1.hop(-15,15,83,86,12,12,'#159a97');
  loa1.hop(-15,15,83,86,-12,-12,'#159a97');
  loa1.hop(-15,-15,83,86,-11,11,'#159a97');
  loa1.hop(15,15,83,86,-11,11,'#159a97');
  loa1.hop(-14,14,86,86,-11,11,'#159a97');
  G.add(loa1.ra());
  return G;}};
