// dép bông — phụ kiện Thu Hà 24 tuổi. đôi dép bông hồng đế dày, quai bông xù và cục bông trắng trên mũi dép.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK040',ten:'dép bông',gan:'than',
 dung(){const k=new K();for(const s of[-4,4]){k.hop(s-3,s+3,0,1,-3,8,'#e8b9c4');k.cot(2,5,3.2,4.4,'#f2d8de',3,s,4);k.cot(5,7,1.7,1.7,'#ffffff',3,s,7);} return nh(null,k.ra());}};
