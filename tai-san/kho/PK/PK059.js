// nút bịt tai — phụ kiện Thu Hà 24 tuổi. đôi nút bịt tai cam hình nón ở hai tai, dây nối vòng dưới cằm.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK059',ten:'nút bịt tai',gan:'dau',
 dung(){const k=new K();for(const s of[-7,7]){k.cot(7,10,1.5,1.5,'#f2621b',3,s,0);k.cot(10,11,1,1,'#ffa02c',3,s,0);}for(let i=0;i<=14;i++)k.set(-7+i,Math.round(6-Math.sin(i/14*3.14)*4),3,'#33415e');return nh(null,k.ra());}};
