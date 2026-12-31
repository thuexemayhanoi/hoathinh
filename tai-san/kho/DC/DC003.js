import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DC003',ten:'dãy ghế chờ',
 dung(){const k=new K();k.hop(-22,22,6,7,-1,1,'#5a646c');
 for(let i=0;i<4;i++){const x=-18+i*12;k.hop(x-5,x+5,8,9,-4,4,i%2?'#2f7fa8':'#c93a2a');
  k.hop(x-5,x+5,9,17,4,4,(a,b)=>b%3===0?(i%2?'#256a8c':'#a82f24'):(i%2?'#3590bc':'#d94f42'));
  k.hop(x-4,x-4,0,7,0,0,'#5a646c');k.hop(x+4,x+4,0,7,0,0,'#5a646c');}
 k.hop(-23,-23,0,7,0,0,'#454e56');k.hop(23,23,0,7,0,0,'#454e56');return nh(null,k.ra());}};
