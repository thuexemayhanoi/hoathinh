// Nut ket thuc do hinh dien thoai trang: dao cu dung tren mat dat, day o y=0.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC186',ten:'nút kết thúc',cam:[0, 21, 6],
 dung(){const k=new K();k.hop(-24,24,8,34,-5,-5,'#22262e');k.hop(-24,24,8,34,5,5,'#22262e');k.hop(-24,-24,8,34,-5,5,'#22262e');k.hop(24,24,8,34,-5,5,'#22262e');k.hop(-24,24,8,8,-5,5,'#22262e');k.hop(-24,24,34,34,-5,5,'#22262e');k.hop(-20,20,12,30,5,6,'#333a44');k.cot(14,28,11,3,'#c93a2a',2.6,0,7);k.hop(-8,8,19,23,11,12,'#ffffff');k.hop(-10,10,0,8,-8,-8,'#5a6470');k.hop(-10,10,0,8,8,8,'#5a6470');k.hop(-10,-10,0,8,-8,8,'#5a6470');k.hop(10,10,0,8,-8,8,'#5a6470');k.hop(-10,10,0,0,-8,8,'#5a6470');k.hop(-10,10,8,8,-8,8,'#5a6470');k.hop(-14,14,30,31,6,6,'#ffffff');return nh(null,k.ra());}};
