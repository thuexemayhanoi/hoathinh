// khăn rằn — phụ kiện Thu Hà 24 tuổi. khăn rằn kẻ ô đen trắng quấn cổ, vạt trước rủ giữa ngực, tua rua gấu.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK105',ten:'khăn rằn',gan:'than',
 dung(){const k=new K();k.cot(42,46,5.4,4.6,(x,y)=>(x+y)%2===0?'#2e2a26':'#f2ead8',4);k.hop(-3,3,28,42,5,5,(x,y)=>((x+90)%3===0||y%3===0)?'#2e2a26':'#f2ead8');for(let x=-3;x<=3;x++)k.set(x,27,5,'#2e2a26');return nh(null,k.ra());}};
