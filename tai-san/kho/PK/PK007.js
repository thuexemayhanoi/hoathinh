// tất len bà đan — phụ kiện Thu Hà 24 tuổi. đôi tất len bà đan hồng nhạt sọc ngang, cổ tất cao, gót và mũi đậm màu.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK007',ten:'tất len bà đan',gan:'than',
 dung(){const k=new K();for(const s of[-4,4]){k.cot(3,11,2.7,2.7,(x,y)=>y%3===0?'#e87a9a':y>9?'#c95a7a':'#f2d8de',4,s,0);k.hop(s-2,s+2,0,2,-2,7,(x,y,z)=>z>5?'#c95a7a':'#f2d8de');k.hop(s-2,s+2,3,5,-3,-2,'#e8b9c4');}return nh(null,k.ra());}};
