// ba lô vải — phụ kiện Thu Hà 24 tuổi. ba lô vải cam đeo sau lưng, nắp gập, túi trước khóa vàng, quai vai trước ngực, bình nước bên hông.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK030',ten:'ba lô vải',gan:'than',
 dung(){const k=new K();k.hop(-8,8,24,42,-11,-6,(x,y)=>y>38?'#c95a4a':'#e07856');k.hop(-5,5,27,34,-13,-12,'#c95a4a');k.hop(-5,5,33,34,-14,-14,'#e8b13a');for(const s of[-5,5])k.hop(s-1,s+1,30,43,4,5,'#a84a3a');k.cot(26,33,2,2,'#5a8ac9',3,10,-8);return nh(null,k.ra());}};
