// cơ bắp phồng xẹp — phép riêng, t chạy 0 đến 1 hình đổi theo t. cơ bắp phồng xẹp: hai bắp tay gồng phồng to rồi xẹp theo nhịp, gân nổi mặt trước.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7+7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH014',ten:'cơ bắp phồng xẹp',dai:2.2,
 dung(t){const k=new K(),ph=1+Math.sin(t*6.283)*.85;for(const s of[-1,1]){k.cot(26,40,3.2*ph,3*ph,(x,y)=>y>36?'#e8a888':'#c95a4a',4,s*11,0);k.cot(40,45,2.4,2.4,'#f2c9a0',3,s*11,0);for(let i=0;i<5;i++)k.set(s*Math.round(11+4*ph),30+i*2,3,'#8a3a2e');}k.cot(24,42,6,4,'#33415e',4,0,0);k.cot(43,49,3.6,3.6,'#f2c9a0',3,0,0);return nh(null,k.ra({phat:1,rung:0}));}};
