// Phụ kiện mặt nạ nửa mặt, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK052',ten:'mặt nạ nửa mặt',gan:'dau',
 dung(){const k=new K();k.cot(6,15,7.2,6.8,(x,y,z)=>z>1?(x<0?'#f6f1e3':'#b3202a'):undefined,3.4);k.set(-3,10,7,'#22262e');k.set(3,10,7,'#ffd23e');k.hop(-7,7,14,15,4,6,'#c9962e');return nh(null,k.ra());}};
