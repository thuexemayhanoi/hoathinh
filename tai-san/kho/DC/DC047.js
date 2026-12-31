// khay trà: khay tra go am do ba chen
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC047',ten:'khay trà',cam:[-35,8,0],
 dung(){const G=nh(null);
  const khay1=new K();
  {const rxF=34,rzF=24;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#5a3a26';if(c2!==undefined&&c2!==null)khay1.set(x,y,z,c2);}}}
  khay1.cot(3,3,34,24,'#5a3a26',3.2,0,0);
  {const rxF=31,rzF=21;for(let y=4;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#8a5a34';if(c2!==undefined&&c2!==null)khay1.set(x,y,z,c2);}}}
  khay1.hop(-36,-33,4,9,-4,4,'#c9a24a');
  khay1.hop(33,36,4,9,-4,4,'#c9a24a');
  G.add(khay1.ra());
  const am2=new K();
  am2.cot(0,3,7.92,7.92,'#5a4632',3.4,-13,-2);
  {const rxF=y=>11*(0.82+0.28*Math.sin((y-3)/12*Math.PI)),rzF=y=>11*(0.82+0.28*Math.sin((y-3)/12*Math.PI));for(let y=3;y<=15;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-13+Math.round(Math.cos(a)*Rx),z=-2+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#8e2434'))(x,y,z);if(c2!==undefined&&c2!==null)am2.set(x,y,z,c2);}}}
  am2.cot(3,3,y=>11*(0.82+0.28*Math.sin((y-3)/12*Math.PI)),y=>11*(0.82+0.28*Math.sin((y-3)/12*Math.PI)),(i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#8e2434'),3,-13,-2);
  am2.cot(16,19,6.050000000000001,6.050000000000001,'#f2c67a',3,-13,-2);
  am2.cot(20,23,2.4,2.4,'#8e2434',2.8,-13,-2);
  for(let i=0;i<9;i++){const yy=8+i;am2.cot(yy,yy+1,(4.4-i*.24),(4.4-i*.24),'#8e2434',2.8,-4+i,-2);}
  for(let i=0;i<11;i++){const a=i/10*Math.PI;am2.set(-25-Math.round(Math.sin(a)*7),5+Math.round(i*1.05),-2,'#f2c67a');am2.set(-26-Math.round(Math.sin(a)*7),5+Math.round(i*1.05),-2,'#8e2434');}
  G.add(am2.ra());
  const chen3=new K();
  chen3.cot(0,1,8.4,8.4,'#e8dcc4',3,15,-11);
  chen3.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#ffffff',3,15,-11);
  chen3.cot(8,8,5.699999999999999,5.699999999999999,'#8a5a34',2.8,15,-11);
  G.add(chen3.ra());
  const chen4=new K();
  chen4.cot(0,1,8.4,8.4,'#e8dcc4',3,23,6);
  chen4.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#ffe2b0',3,23,6);
  chen4.cot(8,8,5.699999999999999,5.699999999999999,'#c98a3a',2.8,23,6);
  G.add(chen4.ra());
  const chen5=new K();
  chen5.cot(0,1,8.4,8.4,'#e8dcc4',3,6,13);
  chen5.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#f7d8e0',3,6,13);
  chen5.cot(8,8,5.699999999999999,5.699999999999999,'#8a5a34',2.8,6,13);
  G.add(chen5.ra());
  return G;}};
