// ô gấp — phụ kiện Thu Hà 24 tuổi. ô gấp navy đã xếp gọn thon dần lên chóp kim loại, đai vàng giữ nếp, tay cầm cong móc.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK031',ten:'ô gấp',gan:'tayP',
 dung(){const k=new K();k.cot(2,20,y=>3.4-(y-2)*.13,y=>3.4-(y-2)*.13,(x,y)=>y>10&&y<12?'#e8b13a':'#33415e',4);k.cot(21,24,.7,.7,'#b9c2c8',3);k.hop(-1,1,-4,2,-1,1,'#5a4632');for(let i=0;i<=4;i++)k.set(-1-Math.round(Math.sin(i/4*3.14)*2),-4-Math.round(i*.4),0,'#5a4632');return nh(null,k.ra());}};
