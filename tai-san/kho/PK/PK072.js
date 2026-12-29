// Phụ kiện bảng tên, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK072',ten:'bảng tên',gan:'than',
 dung(){const k=new K();k.hop(-7,-1,36,41,5,6,'#f6f1e3');k.hop(-7,-1,39,41,6,6,'#159a97');for(let i=0;i<2;i++)k.hop(-6,-2,37+i*1,37+i*1,6,6,'#4a5560');k.cot(41,42,1.2,.8,'#ffd23e',3,-4,5);return nh(null,k.ra());}};
