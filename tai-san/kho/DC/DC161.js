// chiếc ô: chiec o xanh trang soc, tay cam cong
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC161',ten:'chiếc ô',cam:[0,14,0],
 dung(){const G=nh(null);
  const o1=new K();
  o1.cot(0,52,1.9,1.9,'#5a4632',3,0,0);
  for(let i=0;i<9;i++){const a=i/8*Math.PI;o1.set(Math.round(Math.cos(a)*6),1+Math.round(Math.sin(a)*5),0,'#8a5a34');}
  {const rxF=y=>30-(y-50)*1.55,rzF=y=>30-(y-50)*1.55;for(let y=50;y<=66;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>Math.floor(Math.atan2(k,i)*4/Math.PI)%2?'#159a97':'#f4ead2')(x,y,z);if(c2!==undefined&&c2!==null)o1.set(x,y,z,c2);}}}
  o1.cot(66,66,y=>30-(y-50)*1.55,y=>30-(y-50)*1.55,(i,j,k)=>Math.floor(Math.atan2(k,i)*4/Math.PI)%2?'#159a97':'#f4ead2',2.8,0,0);
  o1.cot(67,72,2.4,2.4,'#f2621b',2.8,0,0);
  for(let i=0;i<16;i++){const a=i*Math.PI/8;o1.set(Math.round(Math.cos(a)*30),49,Math.round(Math.sin(a)*30),'#f2621b');}
  G.add(o1.ra());
  return G;}};
