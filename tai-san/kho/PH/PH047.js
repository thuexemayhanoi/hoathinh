// Phép chưởng hợp kích 300 cụ: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH047',ten:'chưởng hợp kích 300 cụ',dai:2.6,
 dung(t){const k=new K();
  const conv=t*t;
  for(let i=0;i<300;i++){const a=r(i)*6.283,rr=52*(1-conv*.86)*(0.55+r(i+600)*.6);
   const yy=8+r(i+300)*40*(1-conv*.5)+conv*16;
   k.set(Math.cos(a)*rr,yy,Math.sin(a)*rr*.62,
     ['#ffd23e','#f2621b','#a6efe4','#f6f1e3'][i%4]);}
  const R=3+conv*15;
  for(let i=0;i<44;i++){const a=i/44*6.283;
   k.set(Math.cos(a)*R,30+Math.sin(a)*R,14,'#ffe9a8');}
  if(t>.8)for(let i=0;i<16;i++){const a=i/16*6.283;
   for(let d=6;d<34;d+=4)k.set(Math.cos(a)*d,30+Math.sin(a)*d,14,'#ffb02c');}
  return nh(null,k.ra({phat:1,rung:0}));}};
