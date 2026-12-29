// Phụ kiện khăn lau vai, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK022',ten:'khăn lau vai',gan:'than',
 dung(){const k=new K();k.hop(-9,-3,36,45,2,6,(x,y)=>(x+y)%4<2?'#e8f4f8':'#bfe0ea');k.hop(-9,-3,30,36,5,6,(x,y)=>(y%3===0)?'#3fa8d8':'#e8f4f8');k.hop(-9,-3,44,46,-4,2,'#bfe0ea');return nh(null,k.ra());}};
