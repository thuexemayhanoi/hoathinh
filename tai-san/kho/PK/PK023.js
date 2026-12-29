// băng đỏ giám sát — phụ kiện Thu Hà 24 tuổi. băng đỏ giám sát đeo bắp tay phải, sọc trắng và mắt thêu mặt trước.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK023',ten:'băng đỏ giám sát',gan:'than',
 dung(){const k=new K();k.cot(34,38,3.1,3.1,(x,y)=>y===36?'#f4f1ea':'#c93a2a',4,10,0);k.set(10,36,3,'#c93a2a');k.set(9,36,3,'#33415e');k.set(11,36,3,'#33415e');return nh(null,k.ra());}};
