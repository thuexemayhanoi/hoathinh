// khăn trùm — phụ kiện Thu Hà 24 tuổi. khăn trùm hồng chấm bi phủ tóc và hai bên má hở mặt, nút thắt dưới cằm đuôi khăn rủ.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK037',ten:'khăn trùm',gan:'dau',
 dung(){const k=new K();k.cot(5,16,y=>y<9?7.6:7.6-(y-9)*.45,y=>y<9?7.2:7.2-(y-9)*.45,(x,y,z)=>z>3&&y<13&&Math.abs(x)<6?undefined:(x+y+90)%6===0?'#f2d8de':'#c95a7a',5);k.cot(3,5,2,2,'#a84a68',3,0,5);for(let i=0;i<5;i++)k.set(2,2-i,5,'#c95a7a');return nh(null,k.ra());}};
