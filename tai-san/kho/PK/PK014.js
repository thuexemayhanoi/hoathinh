// Phụ kiện ví cầm tay, gắn ở 'tayP'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK014',ten:'ví cầm tay',gan:'tayP',
 dung(){const k=new K();k.hop(-8,8,-5,3,-2,2,(x,y)=>(x+y)%5===0?'#8a3a5e':'#c94f7c');k.hop(-8,8,3,5,-2,2,'#a83d68');k.hop(-2,2,4,6,2,3,'#ffd23e');k.hop(-8,-7,-5,3,2,2,'#ffd23e');return nh(null,k.ra());}};
