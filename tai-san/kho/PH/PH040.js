// gỡ lời nguyền — phép riêng, t chạy 0 đến 1 hình đổi theo t. gỡ lời nguyền: sợi dây nguyền tím căng ngang rồi đứt rủ xuống, hạt sáng vàng xanh tung ra.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';const r=n=>{const s=Math.sin(n*91.7+7)*43758.5;return s-Math.floor(s);};
export default {ma:'PH040',ten:'gỡ lời nguyền',dai:2.6,
 dung(t){const k=new K();for(let i=0;i<=20;i++){const x=-24+i*2.4,y=36+Math.sin(i*.7)*(1-t)*4-(i>10?(i-10)*t*1.7:0);k.cot(Math.round(y)-1,Math.round(y)+1,1.7,1.7,i%4?'#4a3a6e':'#6e589a',3,Math.round(x),0);}for(let i=0;i<18;i++){const p=Math.max(0,t-.45)*1.8;k.set(Math.round((r(i)-.5)*36*p),Math.round(38+(r(i+6)-.5)*24*p),4,i%3?'#ffe98a':'#a6efe4');}k.cot(20,36,5,3.6,'#e8e0d4',4,0,0);k.cot(37,43,3.6,3.6,'#f2c9a0',3,0,0);return nh(null,k.ra({phat:1,rung:0}));}};
