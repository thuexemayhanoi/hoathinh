// Phụ kiện mũ rộng vành, gắn ở 'dau'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK043',ten:'mũ rộng vành',gan:'dau',
 dung(){const k=new K();k.cot(14,14,12.5,12,(x,y,z)=>(Math.round(Math.hypot(x,z))%3===0)?'#d8b877':'#e8cd92',2.2).cot(15,19,y=>7.2-(y-15)*.35,y=>6.9-(y-15)*.35,(x,y)=>y===15?'#159a97':(x+y+90)%4===0?'#d8b877':'#e8cd92',2.6);return nh(null,k.ra());}};
