// cốc giữ nhiệt — phụ kiện Thu Hà 24 tuổi. cốc giữ nhiệt xanh sông đai đậm giữa thân, nắp kín, ống hút cam nghiêng.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK027',ten:'cốc giữ nhiệt',gan:'tayP',
 dung(){const k=new K();k.cot(0,12,y=>3.6-y*.04,y=>3.6-y*.04,(x,y)=>y>5&&y<9?'#159a97':'#a6efe4',4);k.cot(13,14,3.2,3.2,'#0f7a76',4);for(let i=0;i<6;i++)k.set(1+Math.round(i*.6),14+i,0,'#f2621b');k.set(0,7,4,'#ffffff');k.set(0,6,4,'#ffffff');return nh(null,k.ra());}};
