// Phụ kiện kính bảo hộ, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK078',ten:'kính bảo hộ',gan:'dau',
 dung(){const k=new K();k.hop(-8,8,7,13,6,7,'#bfe8f2');k.hop(-8,8,12,14,5,7,'#e86a1e');k.hop(-8,8,6,7,5,7,'#e86a1e');for(const s of[-1,1])k.hop(s*7,s*8,9,11,-4,6,'#333a45');k.hop(-1,1,6,8,7,8,'#e86a1e');return nh(null,k.ra());}};
