// Phụ kiện đai đen, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK088',ten:'đai đen',gan:'than',
 dung(){const k=new K();k.cot(24,28,7,5.2,'#14161f',3.6);k.hop(-2,2,23,29,5,6,'#22262e');k.hop(-1,0,16,23,5,6,'#14161f');k.hop(1,2,18,23,5,6,'#22262e');for(const dx of[-1,1])k.hop(dx,dx,15,16,5,6,'#ffd23e');return nh(null,k.ra());}};
