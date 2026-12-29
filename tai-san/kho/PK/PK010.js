// Phụ kiện bút cài áo, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK010',ten:'bút cài áo',gan:'than',
 dung(){const k=new K();k.cot(34,42,1.1,1.1,'#b3202a',3,4,5);k.cot(42,44,1.3,1.3,'#ffd23e',3,4,5);k.hop(5,6,36,42,5,5,'#ffd23e');k.cot(32,34,.7,.7,'#333a45',3,4,5);return nh(null,k.ra());}};
