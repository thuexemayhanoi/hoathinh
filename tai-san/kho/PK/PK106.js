// giỏ tre — phụ kiện Thu Hà 24 tuổi. giỏ tre đan ô xách dưới tay, vành giỏ dày, quai vòng, rau củ thò miệng giỏ.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK106',ten:'giỏ tre',gan:'tayP',
 dung(){const k=new K();k.cot(-14,-5,y=>6.4+(y+14)*.28,y=>6.4+(y+14)*.28,(x,y)=>(x+y+90)%3===0?'#a67c3a':'#c9a55e',3);k.cot(-5,-4,9.2,9.2,'#8a6540',3);for(let i=0;i<=12;i++)k.set(Math.round(-8+i*1.33),Math.round(-4+Math.sin(i/12*3.14)*7),0,'#8a6540');k.cot(-5,0,2.2,2.2,'#37915c',3,-4,0);k.cot(-5,-1,2.6,2.6,'#f2621b',3,3,1);k.cot(-5,1,1.8,1.8,'#7d9664',3,0,-3);return nh(null,k.ra());}};
