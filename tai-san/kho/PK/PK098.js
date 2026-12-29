// thẻ thành viên — phụ kiện Thu Hà 24 tuổi. thẻ thành viên navy dải xanh sông, chip vàng, dòng tên và sao vàng góc thẻ.
// gan:'tayP' — hệ tọa độ khớp như MAU.md (dau: gốc cằm đỉnh y16; than: gốc sàn; tayP: gốc lòng bàn tay).
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK098',ten:'thẻ thành viên',gan:'tayP',
 dung(){const k=new K();k.hop(-6,6,0,8,0,0,'#33415e');k.hop(-6,6,6,8,1,1,'#159a97');k.hop(-5,-3,3,5,1,1,'#e8b13a');k.hop(0,5,4,4,1,1,'#f4f1ea');k.hop(0,4,2,2,1,1,'#9ab3c8');k.set(5,7,2,'#ffe98a');return nh(null,k.ra());}};
