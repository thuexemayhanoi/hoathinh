// mũ nồi nâu — phụ kiện Thu Hà 24 tuổi. mũ nồi nâu lệch một bên, vành mềm xòe, núm nhỏ trên đỉnh.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK038',ten:'mũ nồi nâu',gan:'dau',
 dung(){const k=new K();k.cot(13,14,7,6.6,'#6e4a2a',3,1,0);k.cot(15,16,y=>8.6-(y-15)*1.6,y=>8.2-(y-15)*1.6,(x,y)=>(x+90)%5===0?'#7d5636':'#8a6540',3,2,0);k.cot(17,18,.8,.8,'#5d3f24',3,2,0);return nh(null,k.ra());}};
