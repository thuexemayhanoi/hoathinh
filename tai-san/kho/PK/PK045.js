// mũ tai thỏ — phụ kiện Thu Hà 24 tuổi. mũ tai thỏ hồng mũ ôm đầu và hai tai dài dựng đứng lót hồng đậm mặt trong.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK045',ten:'mũ tai thỏ',gan:'dau',
 dung(){const k=new K();k.cot(12,16,y=>7-(y-12)*.5,y=>6.6-(y-12)*.5,'#f2d8de',5);k.cot(12,13,7.1,6.7,'#e87a9a',5);for(const s of[-4,4]){k.cot(16,29,2.1,1.4,(x,y,z)=>z>0?'#f7b9cb':'#f2d8de',3,s,0);k.cot(29,30,1.5,1,'#f2d8de',3,s,0);}return nh(null,k.ra());}};
