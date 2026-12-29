// cúp vô địch: cup vo dich vang hai quai
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC155',ten:'cúp vô địch',
 dung(){const G=nh(null);
  const cup1=new K();
  cup1.hop(-14,14,0,6,10,10,'#4a3226');
  cup1.hop(-14,14,0,6,-10,-10,'#4a3226');
  cup1.hop(-14,-14,0,6,-9,9,'#4a3226');
  cup1.hop(14,14,0,6,-9,9,'#4a3226');
  cup1.hop(-13,13,6,6,-9,9,'#4a3226');
  cup1.hop(-10,10,7,10,8,8,'#c9a24a');
  cup1.hop(-10,10,7,10,-8,-8,'#c9a24a');
  cup1.hop(-10,-10,7,10,-7,7,'#c9a24a');
  cup1.hop(10,10,7,10,-7,7,'#c9a24a');
  cup1.hop(-9,9,10,10,-7,7,'#c9a24a');
  cup1.cot(11,20,4.4,4.4,'#e8b83a',3,0,0);
  {const rxF=y=>9+(y-20)*.52,rzF=y=>9+(y-20)*.52;for(let y=20;y<=44;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%9===0)?'#fff0b8':'#f2c63a')(x,y,z);if(c2!==undefined&&c2!==null)cup1.set(x,y,z,c2);}}}
  {const rxF=21,rzF=21;for(let y=45;y<=47;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#ffd23a';if(c2!==undefined&&c2!==null)cup1.set(x,y,z,c2);}}}
  for(let i=0;i<13;i++){const a=i/12*Math.PI;cup1.set(-1*19+-1*Math.round(Math.sin(a)*9),26+Math.round(i*1.5),0,'#e8b83a');cup1.set(-1*20+-1*Math.round(Math.sin(a)*9),26+Math.round(i*1.5),0,'#f2c63a');}
  for(let i=0;i<13;i++){const a=i/12*Math.PI;cup1.set(1*19+1*Math.round(Math.sin(a)*9),26+Math.round(i*1.5),0,'#e8b83a');cup1.set(1*20+1*Math.round(Math.sin(a)*9),26+Math.round(i*1.5),0,'#f2c63a');}
  cup1.cot(30,38,5.4,1.6,'#fff6d8',2.8,0,15);
  G.add(cup1.ra());
  return G;}};
