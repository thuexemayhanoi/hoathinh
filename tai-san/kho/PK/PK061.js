// Phụ kiện khăn len xám, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK061',ten:'khăn len xám',gan:'than',
 dung(){const k=new K();k.cot(41,46,6.8,5.4,(x,y)=>(y%2===0)?'#8d99a5':'#a8b4be',3.4);k.hop(2,7,24,42,4,6,(x,y)=>(y%3===0)?'#767f89':'#9aa7b1');for(const dx of[2,4,6])k.hop(dx,dx,20,24,5,5,'#8d99a5');return nh(null,k.ra());}};
