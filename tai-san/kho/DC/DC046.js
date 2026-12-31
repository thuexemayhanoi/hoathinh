// bí kíp: bi kip bia xanh than, huy hieu vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC046',ten:'bí kíp',cam:[-18,24,0],
 dung(){const G=nh(null);
  const sach1=new K();
  sach1.hop(-17,17,0,44,5,5,(i,j)=>j>38?'#c9a24a':(Math.abs(i)<9&&j>16&&j<32)?'#8e2434':'#2c4a6e');
  sach1.hop(-17,17,0,44,-5,-5,(i,j)=>j>38?'#c9a24a':(Math.abs(i)<9&&j>16&&j<32)?'#8e2434':'#2c4a6e');
  sach1.hop(-17,-17,0,44,-4,4,(i,j)=>j>38?'#c9a24a':(Math.abs(i)<9&&j>16&&j<32)?'#8e2434':'#2c4a6e');
  sach1.hop(17,17,0,44,-4,4,(i,j)=>j>38?'#c9a24a':(Math.abs(i)<9&&j>16&&j<32)?'#8e2434':'#2c4a6e');
  sach1.hop(-16,16,44,44,-4,4,(i,j)=>j>38?'#c9a24a':(Math.abs(i)<9&&j>16&&j<32)?'#8e2434':'#2c4a6e');
  sach1.hop(-19,-16,0,46,6,6,'#1e344e');
  sach1.hop(-19,-16,0,46,-6,-6,'#1e344e');
  sach1.hop(-19,-19,0,46,-5,5,'#1e344e');
  sach1.hop(-16,-16,0,46,-5,5,'#1e344e');
  sach1.hop(-18,-17,46,46,-5,5,'#1e344e');
  sach1.hop(-17,17,45,47,5,5,'#f4ead2');
  sach1.hop(-17,17,45,47,-5,-5,'#f4ead2');
  sach1.hop(-17,-17,45,47,-4,4,'#f4ead2');
  sach1.hop(17,17,45,47,-4,4,'#f4ead2');
  sach1.hop(-16,16,47,47,-4,4,'#f4ead2');
  sach1.cot(20,30,6.4,1.4,'#f2c67a',2.8,0,6);
  sach1.hop(-2,2,22,28,7,7,'#8e2434');
  sach1.hop(10,13,0,34,6,7,'#c93a2a');
  G.add(sach1.ra());
  return G;}};
