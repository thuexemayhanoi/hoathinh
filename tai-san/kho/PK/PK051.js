// mũ đầu bếp — phụ kiện Thu Hà 24 tuổi. mũ đầu bếp trắng cao phồng xếp ly dọc, đai mũ ôm trán.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK051',ten:'mũ đầu bếp',gan:'dau',
 dung(){const k=new K();k.cot(12,15,6.9,6.5,'#e8e0d4',5);k.cot(15,24,y=>7.6-Math.max(0,y-21)*.9,y=>7.2-Math.max(0,y-21)*.9,(x,y)=>(x+90)%4===0?'#e8e0d4':'#fdfaf6',4);return nh(null,k.ra());}};
