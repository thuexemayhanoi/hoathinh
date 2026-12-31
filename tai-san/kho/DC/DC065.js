import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC065',ten:'hai đôi đũa',cam:[0,4,6],
 dung(){const k=new K();k.hop(-9,9,0,2,-1,1,'#7a9a8a');k.cot(2,3,2,2,'#c93a2a',3,0,0);
 for(const[dx,c]of[[-5,'#8a5a34'],[-3,'#a56b3e'],[3,'#6b4a2f'],[5,'#96683e']])
  for(let i=0;i<20;i++)k.set(dx,3+Math.round(i/9),-11+i,c);
 for(const dx of[-5,-3,3,5])k.set(dx,5,10,'#f3b83a');return nh(null,k.ra());}};
