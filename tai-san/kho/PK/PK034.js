// áo choàng cổ cao — phụ kiện Thu Hà 24 tuổi. áo choàng cổ cao tím sẫm phủ sau lưng xòe dần xuống gấu, cổ dựng hở mặt trước, khóa vàng ngực.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK034',ten:'áo choàng cổ cao',gan:'than',
 dung(){const k=new K();for(let y=8;y<=43;y++){const w=6+(43-y)*.17;k.hop(-Math.round(w),Math.round(w),y,y,-6,-5,(x,yy)=>yy<12?'#4a2a6e':(x+90)%7===0?'#3d2458':'#33204a');}k.cot(43,49,5.2,4.6,(x,y,z)=>z>2&&Math.abs(x)<3?undefined:'#4a2a6e',5);k.cot(41,43,1.6,1.6,'#e8b13a',3,0,5);return nh(null,k.ra());}};
