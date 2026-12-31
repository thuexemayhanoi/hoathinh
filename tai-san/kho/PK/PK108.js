// tai nghe có mic — phụ kiện Thu Hà 24 tuổi. tai nghe có mic navy đệm xanh sông, cần mic vòng từ tai phải tới trước miệng.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK108',ten:'tai nghe có mic',gan:'dau',
 dung(){const k=new K();for(let i=0;i<=16;i++){const t=Math.PI*i/16;k.set(Math.round(Math.cos(t)*7.5),Math.round(9+Math.sin(t)*8.5),0,'#33415e');}for(const s of[-8,8]){k.cot(5,12,2.2,3.8,'#33415e',3,s,0);k.cot(6,11,1.2,3,'#159a97',3,s-Math.sign(s),0);}for(let i=0;i<=8;i++)k.set(8-Math.round(i*.8),6-Math.round(Math.sin(i/8*1.4)*2),Math.round(i*.7),'#26304a');k.cot(3,5,1.3,1.3,'#171a1f',3,1,6);return nh(null,k.ra());}};
