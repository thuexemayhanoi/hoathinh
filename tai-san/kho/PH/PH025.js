// Phép biến thân trong bếp: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH025',ten:'biến thân trong bếp',dai:2.0,
 dung(t){const k=new K();
  const sc=.55+t*.75;
  for(let i=0;i<160;i++){const a=r(i)*6.283+t*9,hgt=4+r(i+200)*52;
   const rad=(10+Math.sin(hgt*.24+t*6)*5)*sc;
   k.set(Math.cos(a)*rad,hgt,Math.sin(a)*rad,['#ffb02c','#f2621b','#a6efe4','#f6f1e3'][i%4]);}
  k.cot(2,12,11*sc,9*sc,'#333a45',2.6,0,0);
  k.cot(12,14,9*sc,7.5*sc,'#e86a1e',2.6,0,0);
  if(t>.45){k.hop(-8,8,26,44,7,8,(x,y)=>(x+y)%6===0?'#e86aa8':'#f6f1e3');
   k.cot(52,58,7,6,'#f6f1e3',2.8,0,0);}
  return nh(null,k.ra({phat:1,rung:0}));}};
