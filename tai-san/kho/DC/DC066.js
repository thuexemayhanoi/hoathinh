import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC066',ten:'điện thoại gọi video',cam:[0,10,0],
 dung(){const k=new K();k.hop(-6,6,0,22,-1,1,(x,y,z)=>z===1&&x>-5&&x<5&&y>2&&y<20?'#20303c':'#2b2f36');
 k.hop(-4,4,4,18,2,2,(x,y)=>y>13?'#7fcbe8':y>8?'#f2c6a0':'#3590bc');
 k.cot(11,15,2.6,1,'#eec39c',3,0,2);k.hop(-3,3,6,9,2,2,'#159a97');k.set(0,19,2,'#a8e0f0');
 k.cot(3,5,1.6,1,'#2ecc71',3,-3,2);k.cot(3,5,1.6,1,'#ff3b30',3,3,2);
 k.hop(7,7,8,13,0,0,'#454e56');return nh(null,k.ra());}};
