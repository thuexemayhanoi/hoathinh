// băng ngón tay — phụ kiện Thu Hà 24 tuổi. băng ngón tay quấn một ngón màu da, gạc giữa dấu thập đỏ, đầu ngón thò lên.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK099',ten:'băng ngón tay',gan:'tayP',
 dung(){const k=new K();k.cot(3,7,1.7,1.7,(x,y)=>y===5?'#f7ead2':'#e8c9a0',3,1,0);k.cot(7,10,1.4,1.4,'#f2c9a0',3,1,0);k.set(1,5,2,'#c93a2a');k.set(1,6,2,'#c93a2a');k.set(0,5,2,'#c93a2a');k.set(2,5,2,'#c93a2a');return nh(null,k.ra());}};
