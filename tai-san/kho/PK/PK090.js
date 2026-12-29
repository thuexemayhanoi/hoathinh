// Phụ kiện kính hàn, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK090',ten:'kính hàn',gan:'dau',
 dung(){const k=new K();k.hop(-8,8,4,15,7,8,'#3d434c');k.hop(-6,6,8,12,8,8,'#1c2a33');k.hop(-8,8,14,16,5,8,'#2b2f36');for(const s of[-1,1])k.hop(s*7,s*8,10,12,-3,7,'#22262e');k.set(0,10,9,'#7fd4e8');return nh(null,k.ra());}};
