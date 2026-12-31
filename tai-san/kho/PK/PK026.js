// dây đeo thẻ — phụ kiện Thu Hà 24 tuổi. dây đeo thẻ xanh sông chữ V trước ngực, thẻ trắng ảnh chân dung và dòng tên.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK026',ten:'dây đeo thẻ',gan:'than',
 dung(){const k=new K();for(let i=0;i<=12;i++){k.set(Math.round(-4+i/3),44-i,5,'#159a97');k.set(Math.round(4-i/3),44-i,5,'#159a97');}k.hop(-4,4,24,32,5,5,'#f4f1ea');k.hop(-4,4,30,32,6,6,'#159a97');k.hop(-3,-1,26,29,6,6,'#f2c9a0');k.hop(0,3,27,27,6,6,'#33415e');k.hop(0,3,25,25,6,6,'#9ab3c8');return nh(null,k.ra());}};
