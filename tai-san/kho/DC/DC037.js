// nước suối: dong suoi chay quanh da
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC037',ten:'nước suối',
 dung(){const G=nh(null);
  const suoi1=new K();
  suoi1.hop(-34,34,0,3,20,20,(i,j,k)=>(i+k+90)%9===0?'#6e7a86':'#8d99a5');
  suoi1.hop(-34,34,0,3,-20,-20,(i,j,k)=>(i+k+90)%9===0?'#6e7a86':'#8d99a5');
  suoi1.hop(-34,-34,0,3,-19,19,(i,j,k)=>(i+k+90)%9===0?'#6e7a86':'#8d99a5');
  suoi1.hop(34,34,0,3,-19,19,(i,j,k)=>(i+k+90)%9===0?'#6e7a86':'#8d99a5');
  suoi1.hop(-33,33,3,3,-19,19,(i,j,k)=>(i+k+90)%9===0?'#6e7a86':'#8d99a5');
  for(let i=-32;i<=32;i++){const cz=Math.round(Math.sin(i*.16)*9);suoi1.hop(i,i,4,5,cz-7,cz+7,(i%9===0)?'#c8f0fa':'#3ab0e0');}
  {const rxF=9,rzF=7.2;for(let y=0;y<=9;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-24+Math.round(Math.cos(a)*Rx),z=-14+Math.round(Math.sin(a)*Rz);const c2='#7e8fa0';if(c2!==undefined&&c2!==null)suoi1.set(x,y,z,c2);}}}
  suoi1.cot(9,9,9,7.2,'#7e8fa0',2.6,-24,-14);
  {const rxF=11,rzF=8.8;for(let y=0;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=22+Math.round(Math.cos(a)*Rx),z=14+Math.round(Math.sin(a)*Rz);const c2='#7e8fa0';if(c2!==undefined&&c2!==null)suoi1.set(x,y,z,c2);}}}
  suoi1.cot(11,11,11,8.8,'#7e8fa0',2.6,22,14);
  suoi1.cot(0,7,7,5.6000000000000005,'#7e8fa0',2.6,28,-16);
  suoi1.cot(0,7,7,5.6000000000000005,'#7e8fa0',2.6,-28,16);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,-26,8);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,-19,-1);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,-12,-8);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,-5,-6);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,2,3);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,9,9);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,16,5);
  suoi1.cot(6,8,2.4,2.4,'#ffffff',2.6,23,-5);
  G.add(suoi1.ra());
  return G;}};
