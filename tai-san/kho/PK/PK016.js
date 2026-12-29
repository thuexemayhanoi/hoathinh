// băng cá nhân — phụ kiện Thu Hà 24 tuổi. băng cá nhân dán chéo chữ X màu da, gạc trắng giữa có dấu thập đỏ nhỏ.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK016',ten:'băng cá nhân',gan:'tayP',
 dung(){const k=new K();for(let i=-5;i<=5;i++){k.set(i,Math.round(i*.7),2,'#e8c9a0');k.set(i,Math.round(-i*.7),2,'#dcb98c');k.set(i,Math.round(i*.7)+1,2,'#e8c9a0');k.set(i,Math.round(-i*.7)+1,2,'#dcb98c');}k.hop(-2,2,-2,2,2,3,'#f7ead2');k.set(0,0,4,'#c93a2a');k.set(0,1,4,'#c93a2a');k.set(-1,0,4,'#c93a2a');k.set(1,0,4,'#c93a2a');return nh(null,k.ra());}};
