// bảng kẹp giấy — phụ kiện Thu Hà 24 tuổi. bảng kẹp giấy gỗ kẹp tờ giấy trắng kẻ dòng, kẹp kim loại trên đầu bảng.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK025',ten:'bảng kẹp giấy',gan:'tayP',
 dung(){const k=new K();k.hop(-7,7,0,18,-1,0,'#8a6540');k.hop(-6,6,1,16,1,1,'#f7f3e8');for(let y=4;y<15;y+=2)k.hop(-5,4,y,y,2,2,'#9ab3c8');k.hop(-3,3,16,18,1,2,'#b9c2c8');k.cot(17,18,1,1,'#6d7a84',3,0,2);return nh(null,k.ra());}};
