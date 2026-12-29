import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC002',ten:'con dấu',cam:[0,9,0],
 dung(){const k=new K();k.cot(0,1,3.4,3.4,'#b3202a',4).cot(2,2,2.7,2.7,'#8a1820',4).cot(3,8,1.4,1.4,(x,y)=>y%3===0?'#8f5430':'#7a4424',3).cot(9,11,2.2,2.2,'#a4633a',2.6);return nh(null,k.ra());}};
