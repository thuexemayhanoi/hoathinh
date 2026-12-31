// bộ ấm trà: am tra xanh ngoc, bon chen tren khay go
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC019',ten:'bộ ấm trà',
 dung(){const G=nh(null);
  const khay1=new K();
  {const rxF=36,rzF=26;for(let y=0;y<=3;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#7a4a26';if(c2!==undefined&&c2!==null)khay1.set(x,y,z,c2);}}}
  khay1.cot(3,3,36,26,'#7a4a26',3.2,0,0);
  {const rxF=33,rzF=23;for(let y=4;y<=5;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#a56b3e';if(c2!==undefined&&c2!==null)khay1.set(x,y,z,c2);}}}
  G.add(khay1.ra());
  const am2=new K();
  am2.cot(0,3,9.36,9.36,'#5a4632',3.4,-14,-4);
  {const rxF=y=>13*(0.82+0.28*Math.sin((y-3)/14*Math.PI)),rzF=y=>13*(0.82+0.28*Math.sin((y-3)/14*Math.PI));for(let y=3;y<=17;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=-14+Math.round(Math.cos(a)*Rx),z=-4+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#2e7f86'))(x,y,z);if(c2!==undefined&&c2!==null)am2.set(x,y,z,c2);}}}
  am2.cot(3,3,y=>13*(0.82+0.28*Math.sin((y-3)/14*Math.PI)),y=>13*(0.82+0.28*Math.sin((y-3)/14*Math.PI)),(i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#2e7f86'),3,-14,-4);
  am2.cot(18,21,7.15,7.15,'#f2c67a',3,-14,-4);
  am2.cot(22,25,2.4,2.4,'#8e2434',2.8,-14,-4);
  for(let i=0;i<9;i++){const yy=9+i;am2.cot(yy,yy+1,(4.4-i*.24),(4.4-i*.24),'#2e7f86',2.8,-3+i,-4);}
  for(let i=0;i<11;i++){const a=i/10*Math.PI;am2.set(-28-Math.round(Math.sin(a)*7),6+Math.round(i*1.05),-4,'#f2c67a');am2.set(-29-Math.round(Math.sin(a)*7),6+Math.round(i*1.05),-4,'#2e7f86');}
  G.add(am2.ra());
  const chen3=new K();
  chen3.cot(0,1,8.4,8.4,'#e8dcc4',3,16,-12);
  chen3.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#f4ead2',3,16,-12);
  chen3.cot(8,8,5.699999999999999,5.699999999999999,'#c98a3a',2.8,16,-12);
  G.add(chen3.ra());
  const chen4=new K();
  chen4.cot(0,1,8.4,8.4,'#e8dcc4',3,24,4);
  chen4.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#ffe2b0',3,24,4);
  chen4.cot(8,8,5.699999999999999,5.699999999999999,'#c98a3a',2.8,24,4);
  G.add(chen4.ra());
  const chen5=new K();
  chen5.cot(0,1,8.4,8.4,'#e8dcc4',3,8,14);
  chen5.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#d8f0e8',3,8,14);
  chen5.cot(8,8,5.699999999999999,5.699999999999999,'#c98a3a',2.8,8,14);
  G.add(chen5.ra());
  const chen6=new K();
  chen6.cot(0,1,8.4,8.4,'#e8dcc4',3,-26,14);
  chen6.cot(1,8,y=>4.32+(y-1)*.34,y=>4.32+(y-1)*.34,'#f7d8e0',3,-26,14);
  chen6.cot(8,8,5.699999999999999,5.699999999999999,'#c98a3a',2.8,-26,14);
  G.add(chen6.ra());
  return G;}};
