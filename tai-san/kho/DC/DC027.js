// hũ dưa: hu dua xanh, nap vai do
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC027',ten:'hũ dưa',cam:[0,30,0],
 dung(){const G=nh(null);
  const hu1=new K();
  {const rxF=13,rzF=13;for(let y=0;y<=26;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%6===0)?'#a8c496':'#cfe0b8')(x,y,z);if(c2!==undefined&&c2!==null)hu1.set(x,y,z,c2);}}}
  hu1.cot(26,26,13,13,(i,j,k)=>(j%6===0)?'#a8c496':'#cfe0b8',3.2,0,0);
  for(let i=0;i<14;i++){const a=i*2.4,rr=5+(i%5)*1.7,yy=3+(i*7)%20;hu1.cot(yy,yy+3,2.6,2.6,i%3?'#5a8c3a':'#e8d88a',2.8,Math.round(Math.cos(a)*rr),Math.round(Math.sin(a)*rr));}
  hu1.cot(27,30,11,11,'#8e2434',3.2,0,0);
  hu1.hop(-11,11,31,33,-3,3,'#c93a2a');
  hu1.hop(-8,8,10,19,12,13,'#f4ead2');
  hu1.hop(-5,5,13,16,14,14,'#5a8c3a');
  G.add(hu1.ra());
  return G;}};
