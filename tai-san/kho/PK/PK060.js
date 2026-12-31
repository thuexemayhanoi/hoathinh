// vòng hoa sinh nhật — phụ kiện Thu Hà 24 tuổi. vòng hoa sinh nhật đội đầu mười hai bông nhiều màu xen lá xanh.
// gan:'dau' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK060',ten:'vòng hoa sinh nhật',gan:'dau',
 dung(){const k=new K();const mau=['#e87a9a','#f2b13a','#c95a7a','#f7e3ea','#9b59d0'];for(let i=0;i<12;i++){const t=i/12*6.283,x=Math.round(Math.cos(t)*7),z=Math.round(Math.sin(t)*6.4);k.cot(13,14,1.8,1.8,mau[i%5],3,x,z);k.set(x,15,z,'#ffe98a');k.set(Math.round(Math.cos(t+.26)*7),12,Math.round(Math.sin(t+.26)*6.4),'#37915c');}return nh(null,k.ra());}};
