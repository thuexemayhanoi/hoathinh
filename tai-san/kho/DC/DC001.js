import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC001',ten:'tờ đơn',cam:[0,8,0],
 dung(){const k=new K();k.hop(-6,6,0,17,0,0,(x,y)=>x===-6||x===6||y===17?'#d8cfc0':y>13?'#f6e8c6':y%3===0&&x>-5&&x<4?'#9aa8b4':'#fbf8f0');
 k.hop(-4,4,15,16,1,1,'#c93a2a');k.cot(2,6,2.4,1,'#b3202a',3,3,1);k.set(3,4,2,'#f6f1e2');
 k.hop(5,6,0,2,1,1,'#e2ddd2');k.hop(-6,-5,0,17,-1,-1,'#e8e2d2');return nh(null,k.ra());}};
