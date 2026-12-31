// máy quay: may quay phim chan ba, ong kinh lon
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC115',ten:'máy quay',
 dung(){const G=nh(null);
  const cam1=new K();
  cam1.hop(-13,-11,0,36,-1,1,'#3a4654');
  cam1.hop(-1,1,0,36,-1,1,'#3a4654');
  cam1.hop(11,13,0,36,-1,1,'#3a4654');
  cam1.hop(-16,16,37,54,11,11,'#26303c');
  cam1.hop(-16,16,37,54,-11,-11,'#26303c');
  cam1.hop(-16,-16,37,54,-10,10,'#26303c');
  cam1.hop(16,16,37,54,-10,10,'#26303c');
  cam1.hop(-15,15,54,54,-10,10,'#26303c');
  {const rxF=6,rzF=7;for(let y=40;y<=51;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=15+Math.round(Math.sin(a)*Rz);const c2='#151c24';if(c2!==undefined&&c2!==null)cam1.set(x,y,z,c2);}}}
  cam1.cot(51,51,6,7,'#151c24',3,0,15);
  cam1.cot(42,49,3.6,2.4,'#7fc4e8',2.8,0,21);
  cam1.hop(10,14,55,59,-5,5,'#c93a2a');
  cam1.hop(-16,-10,44,52,-16,-12,'#4a5866');
  cam1.hop(-14,14,55,57,-3,3,'#33404f');
  G.add(cam1.ra());
  return G;}};
