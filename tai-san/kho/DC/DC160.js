// ngọn lửa lớn: ngon lua lon cam vang tren dong cui
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC160',ten:'ngọn lửa lớn',
 dung(){const G=nh(null);
  const lua1=new K();
  {const rxF=20,rzF=16;for(let y=0;y<=6;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#4a3226';if(c2!==undefined&&c2!==null)lua1.set(x,y,z,c2);}}}
  lua1.hop(-21,-3,5,8,-3,3,'#5a3a26');
  lua1.hop(-9,9,5,8,1,7,'#6e4525');
  lua1.hop(3,21,5,8,-5,1,'#5a3a26');
  lua1.hop(-15,3,5,8,-9,-3,'#6e4525');
  lua1.hop(-2,16,5,8,4,10,'#5a3a26');
  {const rxF=y=>17*(1-(y-9)/34)+Math.sin(y*.9)*1.6,rzF=y=>13.94*(1-(y-9)/34);for(let y=9;y<=24;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#e84a1b';if(c2!==undefined&&c2!==null)lua1.set(x,y,z,c2);}}}
  lua1.cot(24,24,y=>17*(1-(y-9)/34)+Math.sin(y*.9)*1.6,y=>13.94*(1-(y-9)/34),'#e84a1b',2.6,0,0);
  {const rxF=y=>13*(1-(y-24)/34)+Math.sin(y*.9)*1.6,rzF=y=>10.66*(1-(y-24)/34);for(let y=24;y<=39;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#f2621b';if(c2!==undefined&&c2!==null)lua1.set(x,y,z,c2);}}}
  lua1.cot(39,39,y=>13*(1-(y-24)/34)+Math.sin(y*.9)*1.6,y=>10.66*(1-(y-24)/34),'#f2621b',2.6,0,0);
  {const rxF=y=>9.5*(1-(y-38)/34)+Math.sin(y*.9)*1.6,rzF=y=>7.789999999999999*(1-(y-38)/34);for(let y=38;y<=53;y++){const Rx=typeof rxF==='function'?rxF(y):rxF,Rz=typeof rzF==='function'?rzF(y):rzF;const st=Math.max(16,Math.round(8.8*Math.max(Rx,Rz)));for(let i=0;i<st;i++){const a=i/st*6.2832,x=0+Math.round(Math.cos(a)*Rx),z=0+Math.round(Math.sin(a)*Rz);const c2='#ffa02c';if(c2!==undefined&&c2!==null)lua1.set(x,y,z,c2);}}}
  lua1.cot(53,53,y=>9.5*(1-(y-38)/34)+Math.sin(y*.9)*1.6,y=>7.789999999999999*(1-(y-38)/34),'#ffa02c',2.6,0,0);
  lua1.cot(50,65,y=>6*(1-(y-50)/34)+Math.sin(y*.9)*1.6,y=>4.92*(1-(y-50)/34),'#ffd23a',2.6,0,0);
  lua1.cot(60,75,y=>3.4*(1-(y-60)/34)+Math.sin(y*.9)*1.6,y=>2.788*(1-(y-60)/34),'#fff0b8',2.6,0,0);
  lua1.cot(66,68,2.0,2.0,'#ffb03a',2.6,-10,-5);
  lua1.cot(69,71,1.8599999999999999,1.8599999999999999,'#ffb03a',2.6,-7,0);
  lua1.cot(72,74,1.72,1.72,'#ffb03a',2.6,-4,5);
  lua1.cot(75,77,1.58,1.58,'#ffb03a',2.6,-1,-5);
  lua1.cot(78,80,1.44,1.44,'#ffb03a',2.6,2,0);
  lua1.cot(81,83,1.2999999999999998,1.2999999999999998,'#ffb03a',2.6,5,5);
  lua1.cot(84,86,1.16,1.16,'#ffb03a',2.6,8,-5);
  lua1.cot(87,89,1.02,1.02,'#ffb03a',2.6,11,0);
  G.add(lua1.ra());
  return G;}};
