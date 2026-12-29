// kẹo bạc hà: keo bac ha goi xoan hai dau
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC039',ten:'kẹo bạc hà',cam:[0,10,0],
 dung(){const G=nh(null);
  const keo1=new K();
  {const rxF=11,rzF=11;for(let y=0;y<=12;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(Math.floor((i+90)/4)+Math.floor((k+90)/4))%2?'#a6efe4':'#ffffff')(x,y,z);if(c2!==undefined&&c2!==null)keo1.set(x,y,z,c2);}}}
  keo1.cot(12,12,11,11,(i,j,k)=>(Math.floor((i+90)/4)+Math.floor((k+90)/4))%2?'#a6efe4':'#ffffff',3,0,0);
  keo1.cot(13,15,8,8,'#7fd8c8',3,0,0);
  for(let i=0;i<8;i++){const w=7-i*.6;keo1.hop(-1*11+-1*i,-1*11+-1*i,4,10,-Math.round(w),Math.round(w),i%2?'#7fd8c8':'#d8faf2');}
  for(let i=0;i<8;i++){const w=7-i*.6;keo1.hop(1*11+1*i,1*11+1*i,4,10,-Math.round(w),Math.round(w),i%2?'#7fd8c8':'#d8faf2');}
  keo1.cot(16,19,4.4,2.6,'#3f9e4d',2.6,-4,0);
  keo1.cot(16,19,4.4,2.6,'#3f9e4d',2.6,4,0);
  keo1.hop(0,0,16,20,0,0,'#2e7a3a');
  G.add(keo1.ra());
  return G;}};
