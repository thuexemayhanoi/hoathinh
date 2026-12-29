// Phụ kiện găng đen, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK035',ten:'găng đen',gan:'tayP',
 dung(){const k=new K();k.cot(-6,2,3.4,3,(x,y)=>(x+y)%4===0?'#333a45':'#1c1f26',2.8);for(const dx of[-3,-1,1,3])k.cot(2,8-Math.abs(dx),1.1,1.1,'#1c1f26',3,dx,0);k.cot(0,5,1.2,1.2,'#1c1f26',3,5,1);k.hop(-4,4,-7,-6,-3,3,'#b3202a');return nh(null,k.ra());}};
