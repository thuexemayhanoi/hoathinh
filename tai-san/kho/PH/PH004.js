// chưởng bọc chăn — phép riêng, t chạy 0 đến 1 hình đổi theo t. chưởng bọc chăn: khối chăn kẻ sọc xanh cuộn tròn bay ngang kéo vệt bông trắng, đầu chưởng hồng mềm.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7+7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH004',ten:'chưởng bọc chăn',dai:1.6,
 dung(t){const k=new K(),x=-26+t*52;for(let i=0;i<7;i++)k.cot(24,40,7-i*.55,6-i*.5,(xx,y)=>(y+i)%4<2?'#a8cbe8':'#dcebf7',3,Math.round(x-i*3.2),0);for(let i=0;i<12;i++)k.set(Math.round(x-24-r(i)*8),Math.round(26+r(i+9)*16),Math.round((r(i+3)-.5)*10),'#ffffff');k.cot(30,34,2.4,2.4,'#f2a9c0',3,Math.round(x+7),0);return nh(null,k.ra({phat:1,rung:0}));}};
