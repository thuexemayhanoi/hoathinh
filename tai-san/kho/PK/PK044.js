// Phụ kiện kính mát, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK044',ten:'kính mát',gan:'dau',
 dung(){const k=new K();for(const s of[-1,1]){k.hop(s<0?-8:1,s<0?-1:8,7,12,7,7,'#14161f');k.hop(s<0?-7:2,s<0?-3:6,10,11,7,8,'#3d4a5e');k.hop(s*7,s*8,10,11,-1,7,'#22262e');}k.hop(-1,1,11,12,7,7,'#22262e');return nh(null,k.ra());}};
