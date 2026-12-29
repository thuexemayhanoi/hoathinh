// khăn choàng vai — phụ kiện Thu Hà 24 tuổi. khăn choàng vai hồng mận phủ vai và ngực, viền đậm, tua rua quanh gấu khăn.
// gan:'than' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK104',ten:'khăn choàng vai',gan:'than',
 dung(){const k=new K();for(let y=33;y<=44;y++){const w=6+(44-y)*.55;k.hop(-Math.round(w),Math.round(w),y,y,-5,5,(x,yy,z)=>Math.abs(x)>w-2||yy<35?'#8a4a6e':(x+yy+90)%7===0?'#c98aa8':'#b4658a');}for(let x=-11;x<=11;x+=2){k.set(x,32,5,'#8a4a6e');k.set(x,31,5,'#c98aa8');}return nh(null,k.ra());}};
