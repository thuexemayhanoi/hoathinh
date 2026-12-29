// Phụ kiện khăn thấm mồ hôi, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK089',ten:'khăn thấm mồ hôi',gan:'dau',
 dung(){const k=new K();k.cot(11,15,7.3,6.9,(x,y,z)=>z>3?'#f2621b':(x+y)%3===0?'#159a97':'#f6f1e3',3.6);k.hop(6,8,4,12,-3,-2,'#f6f1e3');return nh(null,k.ra());}};
