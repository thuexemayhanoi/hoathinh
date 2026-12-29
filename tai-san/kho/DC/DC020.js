// giấy đăng ký kẻ thù: don dang ky dong dau do
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC020',ten:'giấy đăng ký kẻ thù',cam:[0,20,4],
 dung(){const G=nh(null);
  const giay1=new K();
  giay1.hop(-17,17,0,46,1,1,(i,j)=>j>40?'#8e2434'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#26303c'.trim():'#f7f3e8'.trim());
  giay1.hop(-17,17,0,46,-1,-1,(i,j)=>j>40?'#8e2434'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#26303c'.trim():'#f7f3e8'.trim());
  giay1.hop(-17,-17,0,46,0,0,(i,j)=>j>40?'#8e2434'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#26303c'.trim():'#f7f3e8'.trim());
  giay1.hop(17,17,0,46,0,0,(i,j)=>j>40?'#8e2434'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#26303c'.trim():'#f7f3e8'.trim());
  giay1.hop(-16,16,46,46,0,0,(i,j)=>j>40?'#8e2434'.trim():(j%5===0&&i>-13&&i<11&&((i*3+j+90)%13<9))?'#26303c'.trim():'#f7f3e8'.trim());
  giay1.hop(-19,19,0,3,8,8,'#8a5a34');
  giay1.hop(-19,19,0,3,-8,-8,'#8a5a34');
  giay1.hop(-19,-19,0,3,-7,7,'#8a5a34');
  giay1.hop(19,19,0,3,-7,7,'#8a5a34');
  giay1.hop(-18,18,3,3,-7,7,'#8a5a34');
  giay1.cot(5,11,4.4,1.2,'#8e2434',2.8,10,2);
  G.add(giay1.ra());
  const dau2=new K();
  dau2.cot(0,2,6,6,'#b3202a',3,24,10);
  dau2.cot(3,10,2.4,2.4,'#7a4424',3,24,10);
  dau2.cot(11,14,3.8,3.8,'#a4633a',3,24,10);
  G.add(dau2.ra());
  return G;}};
