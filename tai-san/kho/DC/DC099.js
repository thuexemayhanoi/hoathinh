import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC099',ten:'vũng nước',
 dung(){const k=new K();k.cot(0,0,17,11,(x,y,z)=>{const r=Math.hypot(x/17,z/11);return r>.92?'#a8e0f0':Math.round(r*7)%2?'#63bcd8':'#4fa8c9';},2.2);
 k.hop(-12,-4,1,1,-3,-2,'#d8f2fa');k.hop(2,10,1,1,3,4,'#d8f2fa');
 k.set(13,1,5,'#f2621b');k.set(14,1,4,'#ffa02c');k.set(-14,1,-6,'#4f9a5a');return nh(null,k.ra());}};
