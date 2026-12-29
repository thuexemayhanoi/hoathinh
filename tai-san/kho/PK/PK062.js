// Phụ kiện túi vải, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK062',ten:'túi vải',gan:'than',
 dung(){const k=new K();k.hop(-9,9,12,30,3,7,(x,y)=>(x+y)%7===0?'#d8c9a8':'#efe6d2');k.hop(-9,9,27,30,7,7,'#159a97');for(const s of[-1,1]){k.hop(s*6,s*6,30,44,5,5,'#c9b48a');}k.hop(-4,4,17,24,7,7,'#f2621b');k.hop(-2,2,19,22,7,8,'#ffa02c');return nh(null,k.ra());}};
