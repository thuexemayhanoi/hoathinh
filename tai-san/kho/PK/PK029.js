// khăn tập — phụ kiện Thu Hà 24 tuổi. khăn tập trắng vắt quanh cổ hai vạt trước ngực, sọc xanh và tua rua gấu khăn.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK029',ten:'khăn tập',gan:'than',
 dung(){const k=new K();for(const s of[-4,4]){k.hop(s-3,s+3,28,42,4,5,(x,y)=>y<31?'#5a8ac9':y%5===0?'#dcebf7':'#f4f7fa');for(let x=s-3;x<=s+3;x++)k.set(x,27,5,'#5a8ac9');}k.hop(-6,6,42,45,3,5,'#dcebf7');return nh(null,k.ra());}};
