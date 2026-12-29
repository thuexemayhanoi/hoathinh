import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC006',ten:'ngô nướng',cam:[0,4,0],
 dung(){const k=new K();k.hop(0,0,0,7,0,0,'#c9a877');
 k.cot(7,24,y=>3.6-Math.abs(y-16)*.16,y=>3.6-Math.abs(y-16)*.16,(x,y,z)=>(x+y+z+90)%2?'#f3c93c':'#e8a81c',3);
 for(let i=0;i<10;i++)k.set(((i*5)%5)-2,9+i*2,3,'#6b4a2f');
 for(const s of[-1,1])for(let i=0;i<8;i++)k.set(s*(3+Math.round(i*.7)),7+i,1,'#4f9a5a');
 k.cot(24,27,1.4,1.4,'#f6e3a8',3);return nh(null,k.ra());}};
