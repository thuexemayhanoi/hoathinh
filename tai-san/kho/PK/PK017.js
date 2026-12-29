// Phụ kiện mũ lưỡi trai, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK017',ten:'mũ lưỡi trai',gan:'dau',
 dung(){const k=new K();k.cot(12,16,y=>7.4-(y-12)*.55,y=>7-(y-12)*.55,(x,y,z)=>z>3?'#f2621b':'#e8452c',2.6);k.hop(-6,6,11,12,5,14,'#c93a2a');k.cot(16,17,1.6,1.6,'#ffd23e',3);return nh(null,k.ra());}};
