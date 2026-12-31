// Phụ kiện ví tiền xu, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK012',ten:'ví tiền xu',gan:'tayP',
 dung(){const k=new K();k.cot(-3,4,4.6,3.6,(x,y)=>y>2?'#c9962e':(x+y)%3===0?'#8a5a7d':'#a86a9e',2.8);k.hop(-2,2,4,6,-1,1,'#ffd23e');for(const dx of[-3,0,3])k.cot(5,7,1.4,.6,'#ffd23e',2.8,dx,2);k.hop(-1,1,0,1,4,4,'#ffd23e');return nh(null,k.ra());}};
