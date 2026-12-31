// cặp táp: cap tap da nau khoa vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC097',ten:'cặp táp',cam:[0,44,0],
 dung(){const G=nh(null);
  const cap1=new K();
  cap1.hop(-24,24,0,30,8,8,(i,j,k)=>(j%9===0)?'#5a3a26':'#7a4a26');
  cap1.hop(-24,24,0,30,-8,-8,(i,j,k)=>(j%9===0)?'#5a3a26':'#7a4a26');
  cap1.hop(-24,-24,0,30,-7,7,(i,j,k)=>(j%9===0)?'#5a3a26':'#7a4a26');
  cap1.hop(24,24,0,30,-7,7,(i,j,k)=>(j%9===0)?'#5a3a26':'#7a4a26');
  cap1.hop(-23,23,30,30,-7,7,(i,j,k)=>(j%9===0)?'#5a3a26':'#7a4a26');
  cap1.hop(-24,24,31,34,8,8,'#5a3a26');
  cap1.hop(-24,24,31,34,-8,-8,'#5a3a26');
  cap1.hop(-24,-24,31,34,-7,7,'#5a3a26');
  cap1.hop(24,24,31,34,-7,7,'#5a3a26');
  cap1.hop(-23,23,34,34,-7,7,'#5a3a26');
  cap1.hop(-24,24,20,22,9,9,'#c9a24a');
  cap1.hop(-5,5,17,25,10,11,'#f2c67a');
  cap1.hop(-2,2,19,23,12,12,'#8e2434');
  for(let i=0;i<13;i++){const a=i/12*Math.PI;cap1.set(-11+Math.round(i*1.85),35+Math.round(Math.sin(a)*9),0,'#4a3226');cap1.set(-11+Math.round(i*1.85),35+Math.round(Math.sin(a)*9),1,'#5a3a26');}
  cap1.hop(-14,-10,32,36,-2,2,'#c9a24a');
  cap1.hop(10,14,32,36,-2,2,'#c9a24a');
  G.add(cap1.ra());
  return G;}};
