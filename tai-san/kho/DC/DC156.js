// nồi canh: noi canh cam muoi go hoi nong
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC156',ten:'nồi canh',
 dung(){const G=nh(null);
  const noi1=new K();
  {const rxF=18.919999999999998,rzF=18.919999999999998;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#5a6a76';if(c2!==undefined&&c2!==null)noi1.set(x,y,z,c2);}}}
  noi1.cot(3,3,18.919999999999998,18.919999999999998,'#5a6a76',3.4,0,0);
  {const rxF=22,rzF=22;for(let y=3;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j%8===0)?'#c8d0d4':'#9fb2c0')(x,y,z);if(c2!==undefined&&c2!==null)noi1.set(x,y,z,c2);}}}
  {const rxF=19.8,rzF=19.8;for(let y=25;y<=26;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#f28a3a';if(c2!==undefined&&c2!==null)noi1.set(x,y,z,c2);}}}
  for(let i=0;i<10;i++){const a=i*2.7,rr=4+(i%4)*3.4;noi1.set(0+Math.round(Math.cos(a)*rr),27,0+Math.round(Math.sin(a)*rr),i%2?'#3f9e4d':'#e84a1b');}
  noi1.hop(-28,-23,17,20,-2,2,'#33404f');
  noi1.hop(23,28,17,20,-2,2,'#33404f');
  G.add(noi1.ra());
  const muoi2=new K();
  muoi2.hop(14,30,30,32,-2,2,'#8a5a34');
  muoi2.cot(26,31,5,5,'#a56b3e',2.8,12,0);
  muoi2.cot(34,37,2.6,2.6,'#e8ecee',2.6,-8,-3);
  muoi2.cot(38,41,2.3000000000000003,2.3000000000000003,'#e8ecee',2.6,-2,3);
  muoi2.cot(42,45,2.0,2.0,'#e8ecee',2.6,4,-3);
  muoi2.cot(46,49,1.7000000000000002,1.7000000000000002,'#e8ecee',2.6,10,3);
  G.add(muoi2.ra());
  return G;}};
