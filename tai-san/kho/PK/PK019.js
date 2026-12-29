// nón lá — phụ kiện Thu Hà 24 tuổi. nón lá chóp nhọn vành rộng đan vòng tre, dây quai đỏ hai bên má.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK019',ten:'nón lá',gan:'dau',
 dung(){const k=new K();for(let y=13;y<=20;y++){const r=15-(y-13)*1.9;k.cot(y,y,r,r*.92,(x,yy,z)=>Math.round(Math.hypot(x,z))%3===0?'#c9a55e':'#e3c98a',2.4);}k.cot(20,21,1.2,1.2,'#a67c3a',3);for(const s of[-1,1])for(let i=0;i<7;i++)k.set(s*(6-Math.round(i*.5)),12-i,3,'#c93a2a');return nh(null,k.ra());}};
