// cặp tài liệu — phụ kiện Thu Hà 24 tuổi. cặp tài liệu da nâu xách dưới tay, quai xách, hai khóa vàng, đường may dọc thân cặp.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK015',ten:'cặp tài liệu',gan:'tayP',
 dung(){const k=new K();k.hop(-9,9,-16,-3,-3,3,(x,y,z)=>y===-3?'#6e4a2a':(x+90)%6===0?'#7d5636':'#8a6540');k.hop(-9,9,-7,-6,3,3,'#5d3f24');for(const s of[-5,5]){k.hop(s-1,s+1,-5,-4,3,4,'#e8b13a');k.hop(s,s,-3,0,0,0,'#4a3220');}k.hop(-5,5,0,1,-1,1,'#4a3220');return nh(null,k.ra());}};
