// vòng tay bệnh viện — phụ kiện Thu Hà 24 tuổi. vòng tay bệnh viện trắng sọc xanh, thẻ nhỏ dấu thập đỏ mặt trước.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK039',ten:'vòng tay bệnh viện',gan:'tayP',
 dung(){const k=new K();k.cot(-2,0,3.3,3.3,(x,y)=>y===-1?'#5a8ac9':'#f4f7fa',4);k.hop(-2,2,-4,-1,3,3,'#f4f7fa');k.set(0,-2,4,'#c93a2a');k.set(0,-3,4,'#c93a2a');k.set(-1,-2,4,'#c93a2a');k.set(1,-2,4,'#c93a2a');return nh(null,k.ra());}};
