// dải lụa vai — phụ kiện Thu Hà 24 tuổi. dải lụa vai chéo từ vai trái xuống hông phải, nơ vàng ở hông, hai đuôi lụa rủ.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK003',ten:'dải lụa vai',gan:'than',
 dung(){const k=new K();for(let i=0;i<=16;i++){const x=-6+i*.75,y=42-i;for(let j=-2;j<=2;j++)k.set(Math.round(x+j*.45),Math.round(y+j*.9),5,j===0?'#f2c94c':'#e87a9a');}k.cot(23,27,2.6,2.2,'#f2c94c',3,7,5);for(let i=0;i<6;i++){k.set(6,22-i,5,'#e87a9a');k.set(8,22-i,5,'#f2a9c0');}return nh(null,k.ra());}};
