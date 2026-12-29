// Phụ kiện thẻ thực tập, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK021',ten:'thẻ thực tập',gan:'than',
 dung(){const k=new K();k.hop(-2,2,40,44,5,5,'#33506e');k.hop(-4,4,29,40,5,6,'#f6f1e3');k.hop(-4,4,36,40,6,6,'#3fa8d8');k.hop(-3,-1,31,35,6,6,'#f2c9a0');for(let i=0;i<3;i++)k.hop(0,3,34-i*2,34-i*2,6,6,'#9aa7b1');return nh(null,k.ra());}};
