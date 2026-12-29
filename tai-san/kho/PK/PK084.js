// huy hiệu thứ Hai — phụ kiện Thu Hà 24 tuổi. huy hiệu thứ Hai tròn viền vàng cài ngực trái, ô lịch đỏ và số 2 navy.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK084',ten:'huy hiệu thứ Hai',gan:'than',
 dung(){const k=new K();for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(x*x+y*y<=10)k.set(x-4,38+y,6,x*x+y*y>7?'#e8b13a':'#f7f3e8');k.hop(-6,-2,40,40,7,7,'#c93a2a');for(const[x,y]of[[-5,38],[-4,38],[-3,38],[-3,37],[-3,36],[-4,35],[-5,34],[-4,34],[-3,34]])k.set(x,y,7,'#33415e');return nh(null,k.ra());}};
