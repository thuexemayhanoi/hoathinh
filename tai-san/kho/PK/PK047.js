// băng số thứ tự — phụ kiện Thu Hà 24 tuổi. băng số thứ tự đeo ngực nền trắng viền đỏ, số 5 lớn xanh navy, dây quàng cổ.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK047',ten:'băng số thứ tự',gan:'than',
 dung(){const k=new K();k.hop(-6,6,29,40,5,5,'#f7f3e8');k.hop(-6,6,38,40,6,6,'#c93a2a');for(const[x,y]of[[-2,36],[-1,36],[0,36],[1,36],[2,36],[-2,35],[-2,34],[-1,33],[0,33],[1,33],[2,33],[2,32],[2,31],[-2,30],[-1,30],[0,30],[1,30],[2,30]])k.set(x,y,6,'#33415e');for(const s of[-5,5])k.hop(s,s,40,44,4,4,'#c93a2a');return nh(null,k.ra());}};
