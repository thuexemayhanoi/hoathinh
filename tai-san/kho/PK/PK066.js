// nơ cổ — phụ kiện Thu Hà 24 tuổi. nơ cổ đỏ rượu hai cánh tam giác xòe ngang, nút giữa đậm màu.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK066',ten:'nơ cổ',gan:'than',
 dung(){const k=new K();for(const s of[-1,1])for(let i=0;i<=5;i++)for(let j=-Math.round(i*.55);j<=Math.round(i*.55);j++)k.set(s*(1+i),42+j,6,i%2?'#8a1f3a':'#a82a48');k.hop(-1,1,41,43,6,7,'#6e1830');return nh(null,k.ra());}};
