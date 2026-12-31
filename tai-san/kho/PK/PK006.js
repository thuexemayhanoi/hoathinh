// băng cổ tay — phụ kiện Thu Hà 24 tuổi. băng cổ tay đỏ sọc trắng giữa, nút thắt nhỏ bên hông.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK006',ten:'băng cổ tay',gan:'tayP',
 dung(){const k=new K();k.cot(-2,2,3.3,3.3,(x,y)=>y===0?'#f4f1ea':'#c93a2a',4);k.cot(3,4,1.4,1.4,'#8a1f28',3,3,0);return nh(null,k.ra());}};
