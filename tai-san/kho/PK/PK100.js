// găng lò nướng — phụ kiện Thu Hà 24 tuổi. găng lò nướng một chiếc chần bông ô vuông cam đỏ, ngón cái tách bên, vòng treo dưới cổ găng.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK100',ten:'găng lò nướng',gan:'tayP',
 dung(){const k=new K();k.cot(-3,9,y=>4.6-Math.max(0,y-6)*.5,3,(x,y)=>(x+y+90)%4===0?'#c93a2a':'#e07856',3);k.cot(0,5,1.8,1.6,'#d96a4a',3,5,1);k.cot(-5,-4,4.8,3.2,'#a82a20',3);for(let i=0;i<=5;i++)k.set(Math.round(Math.sin(i/5*3.14)*2),-5-i,0,'#a82a20');return nh(null,k.ra());}};
