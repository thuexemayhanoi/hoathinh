// bịt mắt ngủ — phụ kiện Thu Hà 24 tuổi. bịt mắt ngủ navy che kín mắt, thêu sao vàng và trăng khuyết mặt trước, dây vòng sau đầu.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK008',ten:'bịt mắt ngủ',gan:'dau',
 dung(){const k=new K();k.cot(8,12,6.9,6.5,(x,y,z)=>z>3?'#33415e':'#26304a',5);k.hop(-5,5,8,12,5,6,'#3d4d6e');for(const[x,y]of[[-3,10],[-2,11],[-2,9],[2,10],[3,11]])k.set(x,y,7,'#ffe98a');k.set(0,10,7,'#f2e6b8');k.set(1,10,7,'#3d4d6e');return nh(null,k.ra());}};
