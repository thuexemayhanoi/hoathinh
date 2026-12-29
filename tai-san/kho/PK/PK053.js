import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'PK053',ten:'giày trắng phát sáng',gan:'than',
 dung(){const k=new K();for(const s of[-1,1]){const x=s*5;
  k.hop(x-3,x+3,0,2,-4,8,(a,b,c)=>b===0?'#a6efe4':c===8?'#159a97':'#fbfcfc');
  k.hop(x-3,x+3,3,6,-4,2,(a,b)=>b===6?'#e8ecec':'#ffffff');
  k.hop(x-2,x+2,3,4,3,7,'#f4f7f7');
  for(let i=0;i<3;i++)k.hop(x-2,x+2,7,7,-2+i*2,-2+i*2,'#159a97');
  k.hop(x-3,x+3,7,9,-5,-4,'#e8ecec');
  for(const dz of[-3,0,3,6])k.set(x-4,1,dz,'#ffe97a');}return nh(null,k.ra());}};
