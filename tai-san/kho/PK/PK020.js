// khẩu trang vải — phụ kiện Thu Hà 24 tuổi. khẩu trang vải xanh nhạt ba nếp gấp ngang, viền trên ôm mũi, quai tai trắng hai bên.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK020',ten:'khẩu trang vải',gan:'dau',
 dung(){const k=new K();k.hop(-5,5,2,7,5,6,(x,y)=>y%2===0?'#a8cbe8':'#c3d9ee');k.hop(-5,5,7,7,5,6,'#7fb3d9');for(const s of[-1,1])for(let i=0;i<=6;i++)k.set(s*6,2+i,Math.round(4-Math.abs(i-3)*1.2),'#f4f1ea');return nh(null,k.ra());}};
