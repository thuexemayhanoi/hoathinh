// Phụ kiện găng vải, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK092',ten:'găng vải',gan:'tayP',
 dung(){const k=new K();k.cot(-6,2,3.6,3.2,(x,y)=>(x+y)%3===0?'#d8c9a8':'#efe6d2',2.8);for(const dx of[-3,-1,1,3])k.cot(2,7-Math.abs(dx),1.2,1.2,'#efe6d2',3,dx,0);k.cot(0,4,1.3,1.3,'#e8dcc4',3,5,1);k.hop(-4,4,-8,-6,-3,3,'#159a97');return nh(null,k.ra());}};
