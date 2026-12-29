// Phụ kiện đai lọ thuốc, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK080',ten:'đai lọ thuốc',gan:'than',
 dung(){const k=new K();k.cot(24,28,7,5.2,'#5d4630',3.6);k.cot(24,31,1.7,1.7,'#e8452c',2.8,-6,3);k.cot(31,33,1,1,'#8a5a34',3,-6,3);k.cot(24,31,1.7,1.7,'#3fa8d8',2.8,-3,5);k.cot(31,33,1,1,'#8a5a34',3,-3,5);k.cot(24,31,1.7,1.7,'#4caf7d',2.8,0,5);k.cot(31,33,1,1,'#8a5a34',3,0,5);k.cot(24,31,1.7,1.7,'#ffb02c',2.8,3,5);k.cot(31,33,1,1,'#8a5a34',3,3,5);k.cot(24,31,1.7,1.7,'#9a4fd0',2.8,6,3);k.cot(31,33,1,1,'#8a5a34',3,6,3);k.hop(-3,3,25,27,6,6,'#ffd23e');return nh(null,k.ra());}};
