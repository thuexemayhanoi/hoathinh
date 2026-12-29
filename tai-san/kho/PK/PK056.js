// gậy chỉ đường — phụ kiện Thu Hà 24 tuổi. gậy chỉ đường gỗ dài nghiêng lên, tay nắm nâu, đầu gậy sơn đỏ có cục tròn.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK056',ten:'gậy chỉ đường',gan:'tayP',
 dung(){const k=new K();for(let i=0;i<=26;i++){k.set(Math.round(i*.55),i,0,i<5?'#5a4632':i>23?'#c93a2a':'#d9c7a6');k.set(Math.round(i*.55)+1,i,0,i<5?'#4a3826':'#c9b48e');}k.cot(26,28,1.7,1.7,'#c93a2a',3,15,0);return nh(null,k.ra());}};
