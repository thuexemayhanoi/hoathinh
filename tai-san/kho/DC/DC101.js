import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC101',ten:'hợp đồng',cam:[2,9,0],
 dung(){const k=new K();for(let i=0;i<5;i++)k.hop(-8+i,8+i,i,15+i,-i,-i,i===4?'#fbf8f0':'#e2ddd2');
 k.hop(-4,12,19,19,0,0,(x,y)=>x===-4||x===12?'#6b1f2a':'#f6e8c6');
 for(let r=0;r<4;r++)k.hop(-2,9,7+r*3,7+r*3,1,1,'#9aa8b4');
 k.cot(1,5,2.8,1,'#b3202a',3,8,1);k.set(8,3,2,'#f3b83a');
 k.hop(-4,-3,0,19,1,1,'#6b1f2a');return nh(null,k.ra());}};
