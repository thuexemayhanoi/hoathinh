// chổi tre: choi tre can dai, dau xoe
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC044',ten:'chổi tre',cam:[0,62,0],
 dung(){const G=nh(null);
  const choi1=new K();
  choi1.cot(34,78,2.2,2.2,'#a56b3e',3,0,0);
  choi1.cot(76,80,3.2,3.2,'#7a4a26',3,0,0);
  {const rxF=6,rzF=6;for(let y=26;y<=35;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#8e2434';if(c2!==undefined&&c2!==null)choi1.set(x,y,z,c2);}}}
  choi1.cot(35,35,6,6,'#8e2434',3.2,0,0);
  for(let i=0;i<30;i++){const a=i*2.4,rr=2+(i%7)*1.9,cx=Math.round(Math.cos(a)*rr*1.5),cz=Math.round(Math.sin(a)*rr);choi1.hop(cx,cx,0,27,cz,cz,i%3?'#d8b877':'#b89a4e');}
  G.add(choi1.ra());
  return G;}};
