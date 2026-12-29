// sổ da — phụ kiện Thu Hà 24 tuổi. sổ da nâu bìa cứng, dây chun đen giữ sổ, nhãn giấy kem, mép giấy trắng bên hông.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK057',ten:'sổ da',gan:'tayP',
 dung(){const k=new K();k.hop(-6,6,0,15,-2,1,(x,y,z)=>z===1?'#7d4a2a':x===6?'#f2ead8':'#6e4024');k.hop(4,4,0,15,2,2,'#2e2a26');k.hop(-4,1,10,13,2,2,'#e8dcc0');k.hop(-3,0,11,11,3,3,'#8a6540');return nh(null,k.ra());}};
