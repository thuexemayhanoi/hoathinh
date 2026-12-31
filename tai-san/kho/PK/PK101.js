// Phụ kiện băng cổ tay thể thao, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK101',ten:'băng cổ tay thể thao',gan:'tayP',
 dung(){const k=new K();k.cot(-4,2,4.2,4.2,(x,y)=>(y%2===0)?'#e8452c':'#f6f1e3',3);k.hop(-2,2,-2,0,4,4,'#ffd23e');return nh(null,k.ra());}};
