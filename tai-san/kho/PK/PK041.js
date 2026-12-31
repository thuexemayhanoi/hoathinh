// đai trắng — phụ kiện Thu Hà 24 tuổi. đai trắng võ thuật quấn eo, nút thắt vuông trước bụng, hai đầu đai rủ xuống đùi.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK041',ten:'đai trắng',gan:'than',
 dung(){const k=new K();k.cot(25,28,7.2,4.8,(x,y)=>y===26?'#e8e0d4':'#f7f3e8',4);k.hop(-2,2,25,28,5,6,'#e8e0d4');for(const s of[-2,2])k.hop(s-1,s+1,16,24,5,5,'#f7f3e8');return nh(null,k.ra());}};
