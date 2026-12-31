// vali nhỏ — phụ kiện Thu Hà 24 tuổi. vali nhỏ xanh lá kéo tay cầm ống lồng, bánh xe dưới đáy, sọc vàng và thẻ hành lý cam.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK046',ten:'vali nhỏ',gan:'tayP',
 dung(){const k=new K();k.hop(-8,8,-18,-5,-4,4,(x,y)=>y===-5?'#2f7a8a':(x+90)%6===0?'#37915c':'#3fae6e');k.hop(-8,8,-12,-11,4,4,'#e8b13a');for(const s of[-5,5]){k.hop(s,s,-5,0,0,0,'#b9c2c8');k.cot(-20,-19,1.8,1.8,'#2e2a26',3,s,0);}k.hop(-5,5,0,1,-1,1,'#2e2a26');k.hop(8,10,-9,-6,2,2,'#f2621b');return nh(null,k.ra());}};
