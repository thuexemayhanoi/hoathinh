// Phép dời con sông: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH038',ten:'dời con sông',dai:2.8,
 dung(t){const k=new K();
  const shift=Math.round((t-.5)*44);
  for(let x=-58;x<=58;x+=2){const zz=Math.round(Math.sin((x+shift)*.09)*9);
   for(let w=-7;w<=7;w+=2)
    k.set(x,2+((x+w)%6===0?1:0),zz+w,(x+w)%8<2?'#bfeef8':'#3fa8d8');}
  for(let i=0;i<8;i++){const fx=-44+i*13+shift*.6;
   k.set(fx,5,Math.sin((fx+shift)*.09)*9,'#ffb02c');
   k.set(fx-2,5,Math.sin((fx+shift)*.09)*9,'#f2621b');}
  for(const s of[-1,1])for(let i=0;i<12;i++)
   k.set(-56+i*10,3,s*17+Math.round(Math.sin(i*1.3)*2),'#7fc8a9');
  return nh(null,k.ra({phat:1,rung:0}));}};
