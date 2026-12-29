// ruy băng danh dự — phụ kiện Thu Hà 24 tuổi. ruy băng danh dự hoa thị đỏ nhụy vàng cài ngực trái, hai đuôi ruy băng chữ V.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK103',ten:'ruy băng danh dự',gan:'than',
 dung(){const k=new K();for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(x*x+y*y<=10)k.set(x-4,39+y,6,x*x+y*y>6?'#c93a2a':'#e8b13a');k.set(-4,39,7,'#f7f3e8');for(const s of[-1,1])for(let i=0;i<8;i++)k.set(-4+s+Math.round(s*i*.35),35-i,6,i%2?'#a82a20':'#c93a2a');return nh(null,k.ra());}};
