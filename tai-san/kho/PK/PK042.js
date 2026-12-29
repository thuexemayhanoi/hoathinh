// quạt giấy — phụ kiện Thu Hà 24 tuổi. quạt giấy xòe hình bán nguyệt nan vàng, giấy hồng phấn vẽ hoa, chốt quạt ở tay.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK042',ten:'quạt giấy',gan:'tayP',
 dung(){const k=new K();for(let a=0;a<=12;a++){const t=Math.PI*(.08+a*.07);for(let r=3;r<=15;r++)k.set(Math.round(Math.cos(t)*r),Math.round(Math.sin(t)*r),0,a%3===0?'#c9972f':r>12?'#f2a9c0':'#f7e3ea');}k.cot(-1,1,1.6,1.6,'#8a5a2a',3);k.set(0,10,1,'#c93a2a');k.set(-5,8,1,'#e87a9a');k.set(5,8,1,'#e87a9a');return nh(null,k.ra());}};
