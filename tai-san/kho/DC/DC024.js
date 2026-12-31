// màn hình quảng cáo: man hinh quang cao sang, chai mi vang o giua
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC024',ten:'màn hình quảng cáo',
 dung(){const G=nh(null);
  const mh1=new K();
  mh1.hop(-6,6,0,18,5,5,'#33404f');
  mh1.hop(-6,6,0,18,-5,-5,'#33404f');
  mh1.hop(-6,-6,0,18,-4,4,'#33404f');
  mh1.hop(6,6,0,18,-4,4,'#33404f');
  mh1.hop(-5,5,18,18,-4,4,'#33404f');
  mh1.hop(-18,18,0,3,10,10,'#26303c');
  mh1.hop(-18,18,0,3,-10,-10,'#26303c');
  mh1.hop(-18,-18,0,3,-9,9,'#26303c');
  mh1.hop(18,18,0,3,-9,9,'#26303c');
  mh1.hop(-17,17,3,3,-9,9,'#26303c');
  mh1.hop(-34,34,19,62,2,2,'#151c24');
  mh1.hop(-34,34,19,62,-4,-4,'#151c24');
  mh1.hop(-34,-34,19,62,-3,1,'#151c24');
  mh1.hop(34,34,19,62,-3,1,'#151c24');
  mh1.hop(-33,33,62,62,-3,1,'#151c24');
  mh1.hop(-31,31,22,59,3,3,(i,j)=>j>48?'#f2621b':(Math.abs(i)<12&&j>30&&j<46)?'#ffd23a':(j%9===0&&i>-24&&i<24)?'#ffffff':'#2e9fd8');
  mh1.cot(34,44,6,1.4,'#c93a2a',2.8,0,4);
  G.add(mh1.ra());
  return G;}};
