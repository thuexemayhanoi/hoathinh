// vòi nước rỉ: voi nuoc ri giot xanh, tay van do
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC142',ten:'vòi nước rỉ',
 dung(){const G=nh(null);
  const voi1=new K();
  voi1.hop(-16,16,0,6,14,14,'#c8d0d4');
  voi1.hop(-16,16,0,6,-14,-14,'#c8d0d4');
  voi1.hop(-16,-16,0,6,-13,13,'#c8d0d4');
  voi1.hop(16,16,0,6,-13,13,'#c8d0d4');
  voi1.hop(-15,15,6,6,-13,13,'#c8d0d4');
  {const rxF=11,rzF=11;for(let y=6;y<=10;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#9fb2c0';if(c2!==undefined&&c2!==null)voi1.set(x,y,z,c2);}}}
  voi1.cot(10,10,11,11,'#9fb2c0',3,0,0);
  voi1.cot(10,38,4.4,4.4,'#b9c2c8',3,-8,0);
  for(let i=0;i<12;i++){const a=i/11*Math.PI/2;voi1.cot(38+Math.round(Math.sin(a)*10),40+Math.round(Math.sin(a)*10),4,4,'#c8d0d4',3,-8+Math.round((1-Math.cos(a))*20),0);}
  voi1.cot(34,44,4.6,4.6,'#9fb2c0',3,12,0);
  voi1.hop(-16,0,42,45,-3,3,'#c93a2a');
  voi1.hop(-11,-5,46,49,-3,3,'#a83226');
  voi1.cot(30,34,2.6,2.6,'#7fd4f2',2.6,12,0);
  voi1.cot(22,26,2.3000000000000003,2.3000000000000003,'#7fd4f2',2.6,12,0);
  voi1.cot(14,18,2.0,2.0,'#7fd4f2',2.6,12,0);
  voi1.cot(7,9,8,8,'#3ab0e0',2.8,12,0);
  G.add(voi1.ra());
  return G;}};
