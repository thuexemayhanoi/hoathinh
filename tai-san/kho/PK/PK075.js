// mũ dán giấy trượt — phụ kiện Thu Hà 24 tuổi. mũ lưỡi trai navy dán tờ giấy trượt mặt trước, dấu X đỏ lớn, băng dính trên mép giấy.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK075',ten:'mũ dán giấy trượt',gan:'dau',
 dung(){const k=new K();k.cot(12,16,y=>7-(y-12)*.55,y=>6.6-(y-12)*.55,'#33415e',5);k.hop(-7,7,12,12,3,8,'#26304a');k.hop(-3,3,13,19,7,7,'#f7f3e8');k.hop(-3,3,19,19,8,8,'#e8dcc0');for(const[x,y]of[[-2,17],[-1,16],[0,15],[1,16],[2,17],[-2,15],[2,15]])k.set(x,y,8,'#c93a2a');return nh(null,k.ra());}};
