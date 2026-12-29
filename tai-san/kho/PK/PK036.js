// kính râm — phụ kiện Thu Hà 24 tuổi. kính râm đen hai tròng lớn vệt sáng chéo, cầu kính và càng kính ôm tai.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK036',ten:'kính râm',gan:'dau',
 dung(){const k=new K();for(const s of[-4,4]){k.hop(s-3,s+3,8,11,6,6,'#1d2129');k.hop(s-2,s-1,10,10,7,7,'#5a7a9a');k.hop(s+Math.sign(s)*3,s+Math.sign(s)*3,10,10,0,6,'#1d2129');}k.hop(-1,1,10,10,6,6,'#1d2129');return nh(null,k.ra());}};
