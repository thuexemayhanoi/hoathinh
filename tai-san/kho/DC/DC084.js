// chim bồ câu: chim bo cau xam mo cam, duoi xoe
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC084',ten:'chim bồ câu',
 dung(){const G=nh(null);
  const chim1=new K();
  {const rxF=11,rzF=15;for(let y=8;y<=22;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2=((i,j,k)=>(j%6===0)?'#c8d0d4':'#9fb2c0')(x,y,z);if(c2!==undefined&&c2!==null)chim1.set(x,y,z,c2);}}}
  chim1.cot(22,22,11,15,(i,j,k)=>(j%6===0)?'#c8d0d4':'#9fb2c0',2.8,0,0);
  {const rxF=8,rzF=11;for(let y=10;y<=20;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=5+Math.round(Math.sin(a)*Rz);const c2='#e8ecee';if(c2!==undefined&&c2!==null)chim1.set(x,y,z,c2);}}}
  chim1.cot(20,20,8,11,'#e8ecee',2.8,0,5);
  {const rxF=6.4,rzF=6.4;for(let y=23;y<=33;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=10+Math.round(Math.sin(a)*Rz);const c2='#7e8fa0';if(c2!==undefined&&c2!==null)chim1.set(x,y,z,c2);}}}
  chim1.cot(33,33,6.4,6.4,'#7e8fa0',2.8,0,10);
  chim1.cot(27,30,2,4.4,'#f2621b',2.6,0,17);
  chim1.hop(-5,-3,28,30,15,16,'#26303c');
  chim1.hop(3,5,28,30,15,16,'#26303c');
  for(let i=0;i<12;i++){const yy=20-i;chim1.hop(-1*10,-1*13,yy,yy+3,8-i,10-i,'#8d99a5');}
  chim1.hop(-4,-2,0,7,4,6,'#e84a6e');
  chim1.hop(-6,0,0,1,4,10,'#d94f7a');
  for(let i=0;i<12;i++){const yy=20-i;chim1.hop(1*10,1*13,yy,yy+3,8-i,10-i,'#8d99a5');}
  chim1.hop(2,4,0,7,4,6,'#e84a6e');
  chim1.hop(0,6,0,1,4,10,'#d94f7a');
  for(let i=0;i<9;i++)chim1.hop(-8+i*2,-7+i*2,12+Math.round(i*.7),15+Math.round(i*.7),-24,-14,i%2?'#6e7a86':'#8d99a5');
  G.add(chim1.ra());
  return G;}};
