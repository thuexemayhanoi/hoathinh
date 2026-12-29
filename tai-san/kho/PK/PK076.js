// kính gió — phụ kiện Thu Hà 24 tuổi. kính gió tròng hổ phách một mảnh ôm mắt, khung đen, dây đeo vòng sau đầu.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK076',ten:'kính gió',gan:'dau',
 dung(){const k=new K();k.hop(-6,6,8,12,6,6,(x,y)=>y===12||y===8?'#2e3138':'#f2a03d');k.hop(-4,-2,10,11,7,7,'#ffe0a8');k.cot(9,11,7,6.6,(x,y,z)=>z>4?undefined:'#2e3138',5);return nh(null,k.ra());}};
