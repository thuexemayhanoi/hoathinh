// túi siêu thị — phụ kiện Thu Hà 24 tuổi. túi siêu thị giấy kem in lá xanh, quai xách vòng lên tay, bánh mì và chai nước thò miệng túi.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK097',ten:'túi siêu thị',gan:'tayP',
 dung(){const k=new K();k.hop(-8,8,-16,-4,-4,4,(x,y,z)=>z===4&&Math.abs(x)<3&&y>-12&&y<-7?'#37915c':'#f2ead8');for(const s of[-5,5])for(let i=0;i<=6;i++)k.set(s,-4+i,Math.round(Math.sin(i/6*3.14)*3-1),'#d8cfc0');k.hop(-5,5,2,3,-1,1,'#d8cfc0');k.cot(-4,3,1.6,1.6,'#e3b98c',3,-4,0);k.cot(-4,1,1.8,1.8,'#5a8ac9',3,4,0);return nh(null,k.ra());}};
