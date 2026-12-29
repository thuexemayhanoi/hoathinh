// Phép sao đánh giá bay: hình biến đổi theo t từ 0 đến 1.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*83.7+35)*43758.5;return s-Math.floor(s);};
export default {ma:'PH009',ten:'sao đánh giá bay',dai:1.8,
 dung(t){const k=new K();
  const n=1+Math.floor(t*4.99);
  for(let s=0;s<n;s++){const cx=-32+s*16,cy=34+Math.sin(t*6.28+s)*6+t*16,cz=14+s*3;
   for(const[dx,dy]of[[0,5],[0,3],[-4,2],[-2,2],[0,2],[2,2],[4,2],[-3,0],[-1,0],[1,0],[3,0],[-2,-3],[0,-2],[2,-3],[-3,-5],[3,-5]])
    k.set(cx+dx,cy+dy,cz,s<4?'#ffd23e':'#ffb02c');}
  for(let i=0;i<40;i++)k.set(-36+r(i)*72,26+r(i+50)*30,10+r(i+90)*8,'#ffe9a8');
  return nh(null,k.ra({phat:1,rung:0}));}};
