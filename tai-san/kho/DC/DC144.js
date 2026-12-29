// tờ quảng cáo: to quang cao cam ngoi sao vang
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC144',ten:'tờ quảng cáo',cam:[0,22,4],
 dung(){const G=nh(null);
  const giay1=new K();
  giay1.hop(-16,16,0,44,1,1,(i,j)=>j>38?'#f2621b'.trim():(j%5===0&&i>-12&&i<10&&((i*3+j+90)%13<9))?'#8e2434'.trim():'#f7f3e8'.trim());
  giay1.hop(-16,16,0,44,-1,-1,(i,j)=>j>38?'#f2621b'.trim():(j%5===0&&i>-12&&i<10&&((i*3+j+90)%13<9))?'#8e2434'.trim():'#f7f3e8'.trim());
  giay1.hop(-16,-16,0,44,0,0,(i,j)=>j>38?'#f2621b'.trim():(j%5===0&&i>-12&&i<10&&((i*3+j+90)%13<9))?'#8e2434'.trim():'#f7f3e8'.trim());
  giay1.hop(16,16,0,44,0,0,(i,j)=>j>38?'#f2621b'.trim():(j%5===0&&i>-12&&i<10&&((i*3+j+90)%13<9))?'#8e2434'.trim():'#f7f3e8'.trim());
  giay1.hop(-15,15,44,44,0,0,(i,j)=>j>38?'#f2621b'.trim():(j%5===0&&i>-12&&i<10&&((i*3+j+90)%13<9))?'#8e2434'.trim():'#f7f3e8'.trim());
  giay1.hop(-18,18,0,3,8,8,'#8a5a34');
  giay1.hop(-18,18,0,3,-8,-8,'#8a5a34');
  giay1.hop(-18,-18,0,3,-7,7,'#8a5a34');
  giay1.hop(18,18,0,3,-7,7,'#8a5a34');
  giay1.hop(-17,17,3,3,-7,7,'#8a5a34');
  giay1.cot(5,11,4.4,1.2,'#f2621b',2.8,9,2);
  G.add(giay1.ra());
  const sao2=new K();
  sao2.cot(26,36,7,1.4,'#ffd23a',2.8,0,3);
  G.add(sao2.ra());
  return G;}};
