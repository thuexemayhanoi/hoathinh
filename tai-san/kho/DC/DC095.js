// túi rác: tui rac den xanh that nut vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC095',ten:'túi rác',cam:[0,40,0],
 dung(){const G=nh(null);
  const rac1=new K();
  {const rxF=y=>15-Math.abs(y-14)*.28,rzF=y=>14-Math.abs(y-14)*.26;for(let y=0;y<=30;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(i+j+k+90)%11===0?'#2c4a3a':'#1e3328')(x,y,z);if(c2!==undefined&&c2!==null)rac1.set(x,y,z,c2);}}}
  rac1.cot(30,30,y=>15-Math.abs(y-14)*.28,y=>14-Math.abs(y-14)*.26,(i,j,k)=>(i+j+k+90)%11===0?'#2c4a3a':'#1e3328',2.6,0,0);
  {const rxF=y=>8-(y-31)*.8,rzF=y=>8-(y-31)*.8;for(let y=31;y<=38;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#16241c';if(c2!==undefined&&c2!==null)rac1.set(x,y,z,c2);}}}
  rac1.cot(38,38,y=>8-(y-31)*.8,y=>8-(y-31)*.8,'#16241c',2.8,0,0);
  rac1.hop(-4,4,39,42,-2,2,'#f2b83a');
  for(let i=0;i<7;i++){const a=i*2.6;rac1.cot(2,6,3,3,i%2?'#e8e2d2':'#c8a06a',2.6,Math.round(Math.cos(a)*15),Math.round(Math.sin(a)*14));}
  G.add(rac1.ra());
  return G;}};
