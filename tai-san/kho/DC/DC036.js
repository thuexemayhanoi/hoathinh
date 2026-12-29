// chiếc dép: chiec dep xanh ngoc hoa cam
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC036',ten:'chiếc dép',cam:[0,14,0],
 dung(){const G=nh(null);
  const dep1=new K();
  for(let i=-18;i<=18;i++){const w=i<-12?6:(i>13?5:8);dep1.hop(i,i,0,3,-w,w,i%7===0?'#2e7f86':'#3aa8b0');}
  dep1.hop(-16,16,4,5,-6,6,'#a6efe4');
  dep1.hop(2,5,6,12,-7,-5,'#159a97');
  dep1.hop(2,5,6,12,5,7,'#159a97');
  dep1.hop(2,5,13,15,-7,7,'#2e7f86');
  dep1.hop(12,15,6,10,-2,2,'#159a97');
  dep1.cot(16,19,3,3,'#f2621b',2.8,3,0);
  G.add(dep1.ra());
  return G;}};
