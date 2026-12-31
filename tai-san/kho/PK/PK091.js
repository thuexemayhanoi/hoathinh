// Phụ kiện tua vít cài tóc, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK091',ten:'tua vít cài tóc',gan:'dau',
 dung(){const k=new K();k.hop(4,9,14,15,-2,-1,'#cfd8dc');k.hop(9,14,14,16,-2,-1,'#e86a1e');k.hop(14,16,14,15,-2,-1,'#333a45');k.cot(12,15,3,3,'#3a2c22',2.8,2,-3);return nh(null,k.ra());}};
