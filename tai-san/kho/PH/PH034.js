// Phép phép lỗi qua điện thoại: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH034',ten:'phép lỗi qua điện thoại',dai:1.8,
 dung(t){const k=new K();
  const gl=Math.round(Math.sin(t*22)*4*(t<.85?1:0));
  k.hop(-9,9,14,50,10,11,'#22262e');
  k.hop(-7+gl,7+gl,20,44,11,11,(x,y)=>y>38?'#e8452c':(y%7<2)?'#9a4fd0':'#3fa8d8');
  k.hop(-7-gl,7-gl,26,29,12,12,'#ffd23e');
  for(let i=0;i<26;i++){const a=r(i)*6.283,d=13+t*20*r(i+70);
   k.set(Math.cos(a)*d,32+Math.sin(a)*d*.8,12,i%2?'#9a4fd0':'#a6efe4');}
  k.cot(46,50,2,2,'#e8452c',3,0,12);
  return nh(null,k.ra({phat:1,rung:0}));}};
