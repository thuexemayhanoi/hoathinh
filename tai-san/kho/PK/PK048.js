// tai nghe chụp — phụ kiện Thu Hà 24 tuổi. tai nghe chụp tai đen đệm cam, gọng vòng qua đỉnh đầu.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK048',ten:'tai nghe chụp',gan:'dau',
 dung(){const k=new K();for(let i=0;i<=16;i++){const t=Math.PI*i/16;k.set(Math.round(Math.cos(t)*7.5),Math.round(9+Math.sin(t)*8.5),0,'#2e3138');k.set(Math.round(Math.cos(t)*7.5),Math.round(10+Math.sin(t)*8.5),0,'#3d4450');}for(const s of[-8,8]){k.cot(5,12,2.2,3.8,'#2e3138',3,s,0);k.cot(6,11,1.2,3,'#f2621b',3,s-Math.sign(s),0);} return nh(null,k.ra());}};
