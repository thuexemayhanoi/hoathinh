// gánh chè: ganh che hai noi, don ganh cong, ghe do
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC085',ten:'gánh chè',cam:[0,52,0],
 dung(){const G=nh(null);
  const ganh1=new K();
  for(let i=-46;i<=46;i++){const yy=52-Math.round(Math.pow(Math.abs(i)/46,2)*10);ganh1.hop(i,i,yy,yy+2,-2,2,'#8a5a34');}
  ganh1.hop(-41,-39,34,44,-1,1,'#6e4525');
  {const rxF=15,rzF=15;for(let y=8;y<=20;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-40+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7a4a26';if(c2!==undefined&&c2!==null)ganh1.set(x,y,z,c2);}}}
  ganh1.cot(20,20,15,15,'#7a4a26',3.2,-40,0);
  {const rxF=12.4,rzF=12.4;for(let y=20;y<=32;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-40+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c8d0d4';if(c2!==undefined&&c2!==null)ganh1.set(x,y,z,c2);}}}
  ganh1.cot(32,32,12.4,12.4,'#c8d0d4',3.2,-40,0);
  ganh1.cot(35,37,11,11,'#f7e8c6',2.8,-40,0);
  ganh1.cot(38,40,2.6,2.6,'#3f9e4d',2.6,-48,-4);
  ganh1.cot(38,40,2.6,2.6,'#e84a6e',2.6,-44,4);
  ganh1.cot(38,40,2.6,2.6,'#f2b83a',2.6,-40,-4);
  ganh1.cot(38,40,2.6,2.6,'#3f9e4d',2.6,-36,4);
  ganh1.cot(38,40,2.6,2.6,'#e84a6e',2.6,-32,-4);
  ganh1.hop(39,41,34,44,-1,1,'#6e4525');
  {const rxF=15,rzF=15;for(let y=8;y<=20;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=40+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7a4a26';if(c2!==undefined&&c2!==null)ganh1.set(x,y,z,c2);}}}
  ganh1.cot(20,20,15,15,'#7a4a26',3.2,40,0);
  {const rxF=12.4,rzF=12.4;for(let y=20;y<=32;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=40+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#c8d0d4';if(c2!==undefined&&c2!==null)ganh1.set(x,y,z,c2);}}}
  ganh1.cot(32,32,12.4,12.4,'#c8d0d4',3.2,40,0);
  ganh1.cot(35,37,11,11,'#d8f0c8',2.8,40,0);
  ganh1.cot(38,40,2.6,2.6,'#3f9e4d',2.6,32,-4);
  ganh1.cot(38,40,2.6,2.6,'#e84a6e',2.6,36,4);
  ganh1.cot(38,40,2.6,2.6,'#f2b83a',2.6,40,-4);
  ganh1.cot(38,40,2.6,2.6,'#3f9e4d',2.6,44,4);
  ganh1.cot(38,40,2.6,2.6,'#e84a6e',2.6,48,-4);
  ganh1.hop(-8,8,12,14,38,38,'#c93a2a');
  ganh1.hop(-8,8,12,14,22,22,'#c93a2a');
  ganh1.hop(-8,-8,12,14,23,37,'#c93a2a');
  ganh1.hop(8,8,12,14,23,37,'#c93a2a');
  ganh1.hop(-7,7,14,14,23,37,'#c93a2a');
  ganh1.hop(-7,-6,0,11,23,24,'#a83226');
  ganh1.hop(-7,-6,0,11,35,36,'#a83226');
  ganh1.hop(6,7,0,11,23,24,'#a83226');
  ganh1.hop(6,7,0,11,35,36,'#a83226');
  G.add(ganh1.ra());
  return G;}};
