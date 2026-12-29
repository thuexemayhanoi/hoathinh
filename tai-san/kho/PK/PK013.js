// Phụ kiện khuyên ngọc trai, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK013',ten:'khuyên ngọc trai',gan:'dau',
 dung(){const k=new K();for(const s of[-1,1]){k.cot(6,7,1,1,'#ffd23e',3,s*7,0);k.cot(1,5,1.7,1.7,'#f6f1e8',2.8,s*7,0);k.set(s*7,0,0,'#e8dcc8');}return nh(null,k.ra());}};
