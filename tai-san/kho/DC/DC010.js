// Goi ke co xanh lom giua, hai u ben: dao cu dung tren mat dat, day o y=0.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC010',ten:'gối kê cổ',cam:[0, 8, 0],
 dung(){const k=new K();k.cot(0,9,15,11,(x,y,z)=>(y<=1||y>=8||(x/15)**2+(z/11)**2>.62)?'#7ab8d8':undefined,2.4,0,0);k.cot(9,14,13,9,(x,y,z)=>(y<=10||y>=13||(x/13)**2+(z/9)**2>.62)?'#a6d4f0':undefined,2.4,0,0);k.cot(12,15,8,6,'#eef6fb',2.4,0,1);k.cot(4,10,4,6,'#5a9cc9',2.6,-11,4);k.cot(4,10,4,6,'#5a9cc9',2.6,11,4);k.hop(-15,15,0,2,10,11,'#2f5d8a');k.set(-12,7,12,'#ffffff');k.set(-6,7,12,'#ffffff');k.set(0,7,12,'#ffffff');k.set(6,7,12,'#ffffff');k.set(12,7,12,'#ffffff');return nh(null,k.ra());}};
