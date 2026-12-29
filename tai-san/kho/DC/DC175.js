// tờ thể dục: to the duc hinh nguoi dang tay
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC175',ten:'tờ thể dục',cam:[0,22,4],
 dung(){const G=nh(null);
  const giay1=new K();
  giay1.hop(-17,17,0,46,1,1,(i,j)=>j>40?'#159a97'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#2e7f5a'.trim():'#f7f3e8'.trim());
  giay1.hop(-17,17,0,46,-1,-1,(i,j)=>j>40?'#159a97'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#2e7f5a'.trim():'#f7f3e8'.trim());
  giay1.hop(-17,-17,0,46,0,0,(i,j)=>j>40?'#159a97'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#2e7f5a'.trim():'#f7f3e8'.trim());
  giay1.hop(17,17,0,46,0,0,(i,j)=>j>40?'#159a97'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#2e7f5a'.trim():'#f7f3e8'.trim());
  giay1.hop(-16,16,46,46,0,0,(i,j)=>j>40?'#159a97'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#2e7f5a'.trim():'#f7f3e8'.trim());
  giay1.hop(-19,19,0,3,8,8,'#8a5a34');
  giay1.hop(-19,19,0,3,-8,-8,'#8a5a34');
  giay1.hop(-19,-19,0,3,-7,7,'#8a5a34');
  giay1.hop(19,19,0,3,-7,7,'#8a5a34');
  giay1.hop(-18,18,3,3,-7,7,'#8a5a34');
  giay1.cot(5,11,4.4,1.2,'#159a97',2.8,10,2);
  G.add(giay1.ra());
  const hinh2=new K();
  hinh2.cot(30,36,3.6,1.4,'#f2b83a',2.8,0,3);
  hinh2.hop(-2,2,18,29,3,3,'#159a97');
  hinh2.hop(-13,-3,26,29,3,3,'#159a97');
  hinh2.hop(3,13,26,29,3,3,'#159a97');
  hinh2.hop(-9,-3,6,17,3,3,'#33404f');
  hinh2.hop(3,9,6,17,3,3,'#33404f');
  G.add(hinh2.ra());
  return G;}};
