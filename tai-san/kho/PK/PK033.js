import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK033',ten:'găng tay cam',gan:'tayP',
 dung(){const k=new K();k.hop(-3,3,-4,4,-2,2,(x,y,z)=>y===4?'#f2621b':(x+y+90)%4===0?'#e85a1e':'#ff7a2e');
 for(const dx of[-3,-1,1,3])k.hop(dx,dx,-9-(dx===1?1:0),-5,-1,1,'#ff7a2e');
 k.hop(4,6,-3,-1,0,1,'#f2621b');k.hop(-4,4,5,8,-3,3,(x,y)=>y===8?'#159a97':'#e85a1e');
 k.hop(-3,3,1,2,3,3,'#f6f1e2');return nh(null,k.ra());}};
