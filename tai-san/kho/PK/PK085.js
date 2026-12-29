// cốc cà phê mang đi — phụ kiện Thu Hà 24 tuổi. cốc cà phê mang đi trắng đai giấy nâu chống nóng, nắp uống trực tiếp.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK085',ten:'cốc cà phê mang đi',gan:'tayP',
 dung(){const k=new K();k.cot(0,12,y=>2.9+y*.09,y=>2.9+y*.09,(x,y)=>y>4&&y<9?'#a67c52':'#f7f3e8',4);k.cot(13,14,4.1,4.1,'#e8e0d4',4);k.hop(-1,2,15,15,-1,1,'#d8cfc0');k.set(0,6,4,'#5d3f24');k.set(0,7,4,'#5d3f24');return nh(null,k.ra());}};
