// ốc vít bay: sau oc vit bay len khoi hop dung cu
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC159',ten:'ốc vít bay',
 dung(){const G=nh(null);
  const oc1=new K();
  oc1.cot(10,19,2.2,2.2,'#c8d0d4',2.8,-24,-6);
  for(let j=0;j<5;j++)oc1.cot(11+j*2,12+j*2,3.1,3.1,'#9fb2c0',2.8,-24,-6);
  oc1.cot(20,24,5,5,'#b9c2c8',3,-24,-6);
  oc1.hop(-27,-21,25,25,-7,-5,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(-24-j*2,10-j*2,-6,'#a8dcf2');
  oc1.cot(22,31,2.2,2.2,'#c8d0d4',2.8,0,4);
  for(let j=0;j<5;j++)oc1.cot(23+j*2,24+j*2,3.1,3.1,'#9fb2c0',2.8,0,4);
  oc1.cot(32,36,5,5,'#e8b83a',3,0,4);
  oc1.hop(-3,3,37,37,3,5,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(0-j*2,22-j*2,4,'#a8dcf2');
  oc1.cot(12,21,2.2,2.2,'#c8d0d4',2.8,24,-4);
  for(let j=0;j<5;j++)oc1.cot(13+j*2,14+j*2,3.1,3.1,'#9fb2c0',2.8,24,-4);
  oc1.cot(22,26,5,5,'#b9c2c8',3,24,-4);
  oc1.hop(21,27,27,27,-5,-3,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(24-j*2,12-j*2,-4,'#a8dcf2');
  oc1.cot(34,43,2.2,2.2,'#c8d0d4',2.8,-12,8);
  for(let j=0;j<5;j++)oc1.cot(35+j*2,36+j*2,3.1,3.1,'#9fb2c0',2.8,-12,8);
  oc1.cot(44,48,5,5,'#e8b83a',3,-12,8);
  oc1.hop(-15,-9,49,49,7,9,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(-12-j*2,34-j*2,8,'#a8dcf2');
  oc1.cot(38,47,2.2,2.2,'#c8d0d4',2.8,14,-8);
  for(let j=0;j<5;j++)oc1.cot(39+j*2,40+j*2,3.1,3.1,'#9fb2c0',2.8,14,-8);
  oc1.cot(48,52,5,5,'#b9c2c8',3,14,-8);
  oc1.hop(11,17,53,53,-9,-7,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(14-j*2,38-j*2,-8,'#a8dcf2');
  oc1.cot(50,59,2.2,2.2,'#c8d0d4',2.8,0,0);
  for(let j=0;j<5;j++)oc1.cot(51+j*2,52+j*2,3.1,3.1,'#9fb2c0',2.8,0,0);
  oc1.cot(60,64,5,5,'#e8b83a',3,0,0);
  oc1.hop(-3,3,65,65,-1,1,'#5a6a76');
  for(let j=1;j<5;j++)oc1.set(0-j*2,50-j*2,0,'#a8dcf2');
  {const rxF=16,rzF=12;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7a5a38';if(c2!==undefined&&c2!==null)oc1.set(x,y,z,c2);}}}
  oc1.cot(3,3,16,12,'#7a5a38',3,0,0);
  G.add(oc1.ra());
  return G;}};
