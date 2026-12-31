// bút cài tóc — phụ kiện Thu Hà 24 tuổi. bút cài tóc xanh sông cắm xiên qua búi, nắp vàng, ngòi bút và kẹp cài bạc.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK058',ten:'bút cài tóc',gan:'dau',
 dung(){const k=new K();for(let i=-8;i<=9;i++){k.set(i,15+Math.round(i*.45),1,i>6?'#e8b13a':'#159a97');k.set(i,16+Math.round(i*.45),1,i>6?'#c9972f':'#0f7a76');}k.set(10,20,1,'#33415e');k.hop(4,7,18,18,2,2,'#b9c2c8');return nh(null,k.ra());}};
