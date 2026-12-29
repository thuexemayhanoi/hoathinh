// đai dụng cụ — phụ kiện Thu Hà 24 tuổi. đai dụng cụ da nâu khóa bạc, ba túi đựng đồ, búa và tua vít đỏ thò lên hai bên.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK087',ten:'đai dụng cụ',gan:'than',
 dung(){const k=new K();k.cot(24,27,7.3,5,'#6e4a2a',4);k.hop(-3,3,25,26,5,6,'#b9c2c8');for(const s of[-6,6])k.hop(s-2,s+2,17,24,3,5,'#8a6540');k.hop(-2,2,16,23,5,6,'#7d5636');k.hop(-7,-6,24,30,4,4,'#b9c2c8');k.hop(-8,-5,30,32,4,4,'#8d99a5');k.hop(6,7,24,29,4,4,'#c93a2a');return nh(null,k.ra());}};
