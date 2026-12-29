// Phép tia lườm: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH005',ten:'tia lườm',dai:1.2,
 dung(t){const k=new K();
  for(const s of[-1,1]){const len=6+t*46;
   for(let i=0;i<len;i++){const w=i<6?0:(i%7===0?1:0);
    k.set(s*4,52+Math.round(Math.sin(i*.35)*1.5),8+i,'#e8452c');
    if(w)k.set(s*4+1,52,8+i,'#ffb02c');}}
  if(t>.55){const R=3+(t-.55)*22;for(let i=0;i<14;i++){const a=i/14*6.283;
   k.set(Math.round(Math.cos(a)*R),52+Math.round(Math.sin(a)*R),56,'#ffd23e');}}
  k.set(-4,52,6,'#7a1f2b');k.set(4,52,6,'#7a1f2b');
  return nh(null,k.ra({phat:1,rung:0}));}};
