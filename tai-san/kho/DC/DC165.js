import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC165',ten:'ghế gãy',
 dung(){const k=new K();k.hop(-6,6,9,10,-5,5,(x,y,z)=>(x+z+90)%4===0?'#8a5a34':'#a56b3e');
 k.hop(-6,6,10,19,5,5,(x,y)=>y===14&&x>0?undefined:y%3===0?'#8a5a34':'#b57a48');
 k.hop(-6,-6,0,9,-5,-5,'#6b4a2f');k.hop(6,6,0,9,-5,-5,'#6b4a2f');k.hop(-6,-6,0,9,5,5,'#6b4a2f');
 for(let i=0;i<6;i++)k.set(7+i,5-i,5,'#8a5a34');
 k.hop(11,13,0,1,3,6,'#6b4a2f');k.set(3,20,5,'#d8b98a');k.set(-2,11,0,'#5d3d24');return nh(null,k.ra());}};
