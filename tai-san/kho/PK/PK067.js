// găng trắng — phụ kiện Thu Hà 24 tuổi. găng trắng một chiếc ôm bàn tay, bốn ngón tách rõ, ngón cái bên hông, cổ găng viền kem.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK067',ten:'găng trắng',gan:'tayP',
 dung(){const k=new K();k.cot(-3,5,3.4,2.2,'#fdfaf6',4);k.cot(-4,-3,3.7,2.5,'#e8e0d4',4);for(let f=0;f<4;f++)k.cot(5,9-(f===0||f===3?1:0),.85,.85,'#fdfaf6',3,-2.4+f*1.6,0);k.cot(1,5,.9,.9,'#f4efe4',3,4,1);return nh(null,k.ra());}};
