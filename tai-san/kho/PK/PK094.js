// Phụ kiện sổ hẹn, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK094',ten:'sổ hẹn',gan:'tayP',
 dung(){const k=new K();k.hop(-7,7,-9,5,-2,1,'#7a1f2b');k.hop(-6,6,-8,4,1,2,'#f6f1e3');for(let i=0;i<4;i++)k.hop(-5,5,2-i*3,2-i*3,2,2,'#9aa7b1');k.hop(-7,7,3,5,2,2,'#c9962e');k.hop(5,7,-9,5,2,2,'#e8452c');return nh(null,k.ra());}};
