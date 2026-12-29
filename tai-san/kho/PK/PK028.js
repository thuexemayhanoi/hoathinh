// băng đô thể thao — phụ kiện Thu Hà 24 tuổi. băng đô thể thao cam vòng trán, vệt trắng giữa trán, đuôi thắt sau gáy.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK028',ten:'băng đô thể thao',gan:'dau',
 dung(){const k=new K();k.cot(11,14,6.9,6.5,(x,y,z)=>z>4&&Math.abs(x)<2?'#f4f1ea':'#f2621b',5);for(let i=0;i<5;i++){k.set(-6,11-i,-3,'#d94f14');k.set(-5,11-i,-4,'#f2621b');}return nh(null,k.ra());}};
