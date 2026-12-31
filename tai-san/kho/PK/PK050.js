// mũ phi công — phụ kiện Thu Hà 24 tuổi. mũ phi công da nâu che tai hai bên, kính bay gác trên trán dây da.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK050',ten:'mũ phi công',gan:'dau',
 dung(){const k=new K();k.cot(12,17,y=>7-(y-12)*.55,y=>6.6-(y-12)*.55,(x,y)=>(x+90)%6===0?'#6e4a2a':'#7d5636',5);for(const s of[-7,7])k.hop(s-1,s+1,6,13,-3,3,'#6e4a2a');k.cot(14,15,7.1,6.7,'#4a3220',5);for(const s of[-3,3])k.hop(s-2,s+2,14,16,6,6,'#5a8ac9');k.hop(-1,1,15,15,6,6,'#4a3220');return nh(null,k.ra());}};
