// đồng hồ bấm giờ đeo cổ — phụ kiện Thu Hà 24 tuổi. đồng hồ bấm giờ đeo cổ dây navy, mặt tròn kim đỏ, nút bấm vàng trên đỉnh.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK049',ten:'đồng hồ bấm giờ đeo cổ',gan:'than',
 dung(){const k=new K();for(let i=0;i<=12;i++){k.set(Math.round(-4+i/3),44-i,5,'#33415e');k.set(Math.round(4-i/3),44-i,5,'#33415e');}k.cot(27,34,3.8,1.6,'#b9c2c8',3,0,5);k.cot(28,33,3,1,'#f7f3e8',3,0,6);k.set(0,30,7,'#c93a2a');k.set(1,32,7,'#33415e');k.set(2,33,7,'#33415e');k.hop(-1,1,35,36,5,5,'#e8b13a');return nh(null,k.ra());}};
