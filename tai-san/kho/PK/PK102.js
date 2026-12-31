// Phụ kiện bình nước, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK102',ten:'bình nước',gan:'tayP',
 dung(){const k=new K();k.cot(-8,6,4.4,4.4,(x,y)=>y<-4?'#2e7fa8':(x+y)%6===0?'#7fd4e8':'#3fa8d8',2.8);k.cot(6,9,2.2,2.2,'#2e7fa8',3);k.cot(9,11,1.4,1.4,'#e8452c',3);k.hop(-4,4,-2,2,4,4,'#f6f1e3');k.hop(4,7,2,8,0,1,'#333a45');return nh(null,k.ra());}};
