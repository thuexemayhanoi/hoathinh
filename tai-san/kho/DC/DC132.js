// Mau banh mi nho ruot trang lo ra: dao cu dung tren mat dat, day o y=0.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC132',ten:'mẩu bánh mì',cam:[0, 5, 0],
 dung(){const k=new K();k.cot(0,6,11,6,'#e0aa6a',2.4,0,0);k.cot(6,9,8,5,'#f0bc7e',2.4,-2,0);k.hop(6,11,3,8,-3,4,'#f7e8cc');k.cot(0,2,2.6,2,'#c98f63',2.6,-14,7);k.cot(0,2,2.6,2,'#c98f63',2.6,13,-6);k.cot(0,2,2.6,2,'#c98f63',2.6,10,9);return nh(null,k.ra());}};
