// cà vạt lụa — phụ kiện Thu Hà 24 tuổi. cà vạt lụa đỏ mận sọc chéo kim tuyến, nút thắt cổ, đầu cà vạt nhọn giữa ngực.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK073',ten:'cà vạt lụa',gan:'than',
 dung(){const k=new K();k.hop(-2,2,41,44,6,6,'#7a1f3a');for(let y=28;y<=40;y++){const w=y<31?Math.max(0,y-27):3;for(let x=-w;x<=w;x++)k.set(x,y,6,(x+y)%5===0?'#e8b13a':'#9a2a4a');}return nh(null,k.ra());}};
