// tạp dề phép — phụ kiện Thu Hà 24 tuổi. tạp dề phép tím sao vàng, yếm ngực, túi thêu trăng khuyết, dây eo và cổ kim tuyến.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK063',ten:'tạp dề phép',gan:'than',
 dung(){const k=new K();k.hop(-6,6,18,36,5,5,(x,y)=>((x+90)%8===3&&y%8===3)?'#ffe98a':'#4a3a7a');k.hop(-4,4,36,41,5,5,'#55458a');k.hop(-3,3,22,27,6,6,'#3d2f66');k.set(0,25,7,'#f2e6b8');k.set(1,25,7,'#3d2f66');for(const s of[-6,6])k.hop(s,s,28,30,0,5,'#e8b13a');k.hop(-1,1,41,44,4,4,'#e8b13a');return nh(null,k.ra());}};
