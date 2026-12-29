// Phụ kiện túi đeo chéo, gắn ở 'than'.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK018',ten:'túi đeo chéo',gan:'than',
 dung(){const k=new K();for(let i=0;i<10;i++)k.hop(-7+i,-6+i,42-i*2,44-i*2,5,6,'#5d4630');k.hop(2,13,14,26,3,7,(x,y)=>(x+y)%6===0?'#8a6a42':'#a8834f');k.hop(2,13,23,26,7,7,'#7a5c36');k.hop(6,9,19,22,7,8,'#ffd23e');return nh(null,k.ra());}};
