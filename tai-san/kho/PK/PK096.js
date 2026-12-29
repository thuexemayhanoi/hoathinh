import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK096',ten:'băng tay vải',gan:'tayP',
 dung(){const k=new K();k.cot(-2,7,3.9,3.9,(x,y,z)=>y%3===0?'#c93a2a':(x+z+90)%4===0?'#e8dcc8':'#f6f1e2',3);
 k.hop(3,6,5,8,0,1,'#c93a2a');k.set(6,9,0,'#a82f24');
 k.cot(-4,-3,3.4,3.4,'#e8dcc8',3);return nh(null,k.ra());}};
