// Phụ kiện kẹp mũi, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK079',ten:'kẹp mũi',gan:'dau',
 dung(){const k=new K();k.hop(-2,2,5,8,7,8,'#3fa8d8');k.hop(-2,-1,5,8,8,9,'#2e7fa8');k.hop(1,2,5,8,8,9,'#2e7fa8');k.hop(-1,1,8,9,7,8,'#ffd23e');return nh(null,k.ra());}};
