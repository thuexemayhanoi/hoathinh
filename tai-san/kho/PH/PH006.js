// Phép chưởng chèn quảng cáo: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH006',ten:'chưởng chèn quảng cáo',dai:2.0,
 dung(t){const k=new K();
  const w=Math.round(8+t*34),hh=Math.round(6+t*20);
  k.hop(-w,w,34,34+hh,18,18,(x,y)=>y>34+hh-5?'#e8452c':(y%6<2&&(x+90)%8<5)?'#f6f1e3':'#ffb02c');
  k.hop(-w,w,34+hh,35+hh,18,19,'#b3202a');
  for(const s of[-1,1])k.cot(40,48,3+t*3,3+t*3,s<0?'#3fa8d8':'#e86aa8',2.8,s*(w+6),18);
  if(t>.4)k.hop(-14,14,24,30,18,18,(x,y)=>(x+90)%6<3?'#159a97':'#f6f1e3');
  return nh(null,k.ra({phat:1,rung:0}));}};
