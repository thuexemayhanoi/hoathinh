// Phụ kiện tai nghe tổng đài, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK071',ten:'tai nghe tổng đài',gan:'dau',
 dung(){const k=new K();for(let i=0;i<13;i++){const a=Math.PI*i/12;k.set(Math.round(8*Math.cos(a)),Math.round(9+8*Math.sin(a)),0,'#333a45');k.set(Math.round(8*Math.cos(a)),Math.round(10+8*Math.sin(a)),0,'#4a5560');}for(const s of[-1,1])k.cot(5,11,2.2,3.4,'#22262e',2.8,s*8,0);k.hop(8,8,2,6,2,3,'#333a45');k.hop(4,8,2,3,4,5,'#333a45');k.cot(1,4,1.6,1.6,'#e8452c',3,3,5);return nh(null,k.ra());}};
