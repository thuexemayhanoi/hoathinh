// ấm trà biến hình: am tra bien hinh co mat, chan va tay giơ
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC129',ten:'ấm trà biến hình',
 dung(){const G=nh(null);
  const am1=new K();
  am1.cot(0,3,10.08,10.08,'#5a4632',3.4,0,0);
  {const rxF=y=>14*(0.82+0.28*Math.sin((y-3)/16*Math.PI)),rzF=y=>14*(0.82+0.28*Math.sin((y-3)/16*Math.PI));for(let y=3;y<=19;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#7a4fa3'))(x,y,z);if(c2!==undefined&&c2!==null)am1.set(x,y,z,c2);}}}
  am1.cot(3,3,y=>14*(0.82+0.28*Math.sin((y-3)/16*Math.PI)),y=>14*(0.82+0.28*Math.sin((y-3)/16*Math.PI)),(i,j,k)=>(j%7===0)?'#f2c67a':((i+j+k+90)%13===0?'#ffffff':'#7a4fa3'),3,0,0);
  am1.cot(20,23,7.700000000000001,7.700000000000001,'#f2c67a',3,0,0);
  am1.cot(24,27,2.4,2.4,'#8e2434',2.8,0,0);
  for(let i=0;i<9;i++){const yy=10+i;am1.cot(yy,yy+1,(4.4-i*.24),(4.4-i*.24),'#7a4fa3',2.8,12+i,0);}
  for(let i=0;i<11;i++){const a=i/10*Math.PI;am1.set(-15-Math.round(Math.sin(a)*7),6+Math.round(i*1.05),0,'#f2c67a');am1.set(-16-Math.round(Math.sin(a)*7),6+Math.round(i*1.05),0,'#7a4fa3');}
  am1.hop(-6,-3,12,16,13,14,'#26303c');
  am1.hop(3,6,12,16,13,14,'#26303c');
  am1.hop(-3,3,6,8,13,14,'#8e2434');
  am1.hop(-10,-6,0,6,6,9,'#33404f');
  am1.hop(-11,-5,0,2,8,14,'#26303c');
  am1.hop(6,10,0,6,6,9,'#33404f');
  am1.hop(5,11,0,2,8,14,'#26303c');
  am1.hop(-23,-19,16,20,-2,2,'#f2c67a');
  am1.hop(21,25,16,20,-2,2,'#f2c67a');
  G.add(am1.ra());
  const sao2=new K();
  for(let j=0;j<5;j++)for(let k=-2;k<=2;k++)if(Math.abs(k)<=2-Math.abs(j-2))sao2.set(-24+k,34+j,0,'#ffd23a');
  for(let j=0;j<5;j++)for(let k=-2;k<=2;k++)if(Math.abs(k)<=2-Math.abs(j-2))sao2.set(24+k,38+j,0,'#ffd23a');
  for(let j=0;j<5;j++)for(let k=-2;k<=2;k++)if(Math.abs(k)<=2-Math.abs(j-2))sao2.set(0+k,48+j,0,'#ffd23a');
  G.add(sao2.ra());
  return G;}};
