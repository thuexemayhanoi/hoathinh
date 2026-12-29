// kẹp tài liệu — phụ kiện Thu Hà 24 tuổi. kẹp tài liệu đen kẹp xấp giấy kẻ dòng, hai quai thép vòng lên trên.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK074',ten:'kẹp tài liệu',gan:'tayP',
 dung(){const k=new K();k.hop(-6,6,-8,0,-1,1,'#f7f3e8');for(let y=-6;y<0;y+=2)k.hop(-5,4,y,y,2,2,'#9ab3c8');k.hop(-5,5,0,4,-2,2,(x,y,z)=>y===4?'#4a4f57':'#2e3138');for(let i=0;i<=8;i++){k.set(-4+Math.round(Math.sin(i/8*3.14)*1),4+i,1,'#b9c2c8');k.set(4-Math.round(Math.sin(i/8*3.14)*1),4+i,1,'#b9c2c8');}k.hop(-4,4,12,12,1,1,'#b9c2c8');return nh(null,k.ra());}};
