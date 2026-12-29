// găng da — phụ kiện Thu Hà 24 tuổi. găng da nâu một chiếc, ngón tách rõ, đường chỉ kem ngang mu bàn tay, cổ găng đậm.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK077',ten:'găng da',gan:'tayP',
 dung(){const k=new K();k.cot(-4,5,3.5,2.3,(x,y)=>(x+90)%4===0?'#6e4a2a':'#7d5636',4);k.cot(-5,-4,3.8,2.6,'#5d3f24',4);for(let f=0;f<4;f++)k.cot(5,9-(f===0||f===3?1:0),.9,.9,'#7d5636',3,-2.4+f*1.6,0);k.cot(1,5,.95,.95,'#6e4a2a',3,4,1);k.hop(-3,3,0,0,3,3,'#e8dcc0');for(let i=0;i<4;i++)k.set(-2+i*1.4,2,3,'#e8dcc0');k.cot(-6,-5,3.2,2.2,'#4a3220',4);k.set(0,-5,3,'#e8b13a');return nh(null,k.ra());}};
