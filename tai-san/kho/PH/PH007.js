// Phép sức mạnh rò rỉ: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH007',ten:'sức mạnh rò rỉ',dai:2.4,
 dung(t){const k=new K();
  for(let i=0;i<240;i++){const a=r(i)*6.283,hgt=r(i+300)*46;
   const rad=9+t*(10+r(i+600)*22)*(0.4+hgt/46);
   if(r(i+900)<t*.35)continue;
   k.set(Math.cos(a)*rad,hgt+4+t*14*r(i+120),Math.sin(a)*rad,['#159a97','#a6efe4','#ffd23e','#f2621b'][i%4]);}
  const c=new K();c.cot(24,44,7-t*2.5,5-t*1.6,'#a6efe4',3.4);
  return nh(null,k.ra({phat:1,rung:0}),c.ra({rung:0}));}};
