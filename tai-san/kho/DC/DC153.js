// cặp lồng: cap long ba tang inox quai xach
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC153',ten:'cặp lồng',cam:[0,53,0],
 dung(){const G=nh(null);
  const caplong1=new K();
  {const rxF=15,rzF=15;for(let y=0;y<=11;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j===10)?'#8d99a5':'#c8d0d4')(x,y,z);if(c2!==undefined&&c2!==null)caplong1.set(x,y,z,c2);}}}
  caplong1.cot(11,11,15,15,(i,j)=>(j===10)?'#8d99a5':'#c8d0d4',3.2,0,0);
  caplong1.hop(-6,6,5,8,14,16,'#5a6a76');
  {const rxF=15,rzF=15;for(let y=13;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j===23)?'#8d99a5':'#e8ecee')(x,y,z);if(c2!==undefined&&c2!==null)caplong1.set(x,y,z,c2);}}}
  caplong1.cot(24,24,15,15,(i,j)=>(j===23)?'#8d99a5':'#e8ecee',3.2,0,0);
  caplong1.hop(-6,6,18,21,14,16,'#5a6a76');
  {const rxF=15,rzF=15;for(let y=26;y<=37;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j)=>(j===36)?'#8d99a5':'#b9c2c8')(x,y,z);if(c2!==undefined&&c2!==null)caplong1.set(x,y,z,c2);}}}
  caplong1.cot(37,37,15,15,(i,j)=>(j===36)?'#8d99a5':'#b9c2c8',3.2,0,0);
  caplong1.hop(-6,6,31,34,14,16,'#5a6a76');
  {const rxF=15.6,rzF=15.6;for(let y=39;y<=42;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#9fb2c0';if(c2!==undefined&&c2!==null)caplong1.set(x,y,z,c2);}}}
  for(let i=0;i<13;i++){const a=i/12*Math.PI;caplong1.set(-13+Math.round(i*2.2),43+Math.round(Math.sin(a)*10),0,'#4a5866');caplong1.set(-13+Math.round(i*2.2),43+Math.round(Math.sin(a)*10),1,'#5a6a76');}
  G.add(caplong1.ra());
  return G;}};
