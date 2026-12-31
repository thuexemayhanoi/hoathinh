// Phép đường chổi thành chưởng: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH011',ten:'đường chổi thành chưởng',dai:1.6,
 dung(t){const k=new K();
  const sweep=t*5.2;
  for(let i=0;i<130;i++){const a=sweep-i*.028,rad=8+i*.34;
   k.set(Math.cos(a)*rad,6+Math.sin(i*.22)*3+i*.12,Math.sin(a)*rad,i%5?'#a6efe4':'#159a97');}
  const bx=Math.cos(sweep)*44,bz=Math.sin(sweep)*44;
  for(let i=0;i<9;i++)k.set(bx+(i-4)*1.4,3+Math.abs(i-4)*.8,bz,'#d8b877');
  k.hop(Math.round(bx)-1,Math.round(bx)+1,8,30,Math.round(bz),Math.round(bz)+1,'#8a5a34');
  return nh(null,k.ra({phat:1,rung:0}));}};
