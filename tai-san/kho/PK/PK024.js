// còi — phụ kiện Thu Hà 24 tuổi. còi vàng có miệng thổi, lỗ hơi trên thân, dây đeo đỏ vòng lên.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK024',ten:'còi',gan:'tayP',
 dung(){const k=new K();k.hop(-2,3,0,3,-2,2,'#e8b13a');k.hop(3,7,1,2,-1,1,'#c9972f');k.cot(3,4,1.2,1.2,'#5a4632',3,0,0);for(let i=0;i<=8;i++)k.set(Math.round(Math.sin(i/8*3.14)*4),4+i,0,'#c93a2a');return nh(null,k.ra());}};
