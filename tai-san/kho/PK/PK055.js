// bộ đàm — phụ kiện Thu Hà 24 tuổi. bộ đàm đen màn hình xanh ngọc, lưới loa chấm, núm vàng và ăng-ten dài đầu đỏ.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK055',ten:'bộ đàm',gan:'tayP',
 dung(){const k=new K();k.hop(-3,3,0,11,-2,2,'#2e3138');k.hop(-2,2,8,10,2,2,'#7fd8c9');for(let y=2;y<7;y++)for(let x=-2;x<=2;x+=2)k.set(x,y,3,'#171a1f');k.cot(11,13,1.4,1.4,'#e8b13a',3,-2,0);k.hop(2,3,11,21,-1,0,'#171a1f');k.cot(21,22,1,1,'#c93a2a',3,2,0);return nh(null,k.ra());}};
