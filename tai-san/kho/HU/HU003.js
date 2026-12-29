// vệt gió: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU003',ten:'vệt gió',dai:0.9,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*41.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let s=0;s<7;s++){const y0=16+s*5.5,z0=-14+s*4.5,ph=s*1.3;
 for(let i=0;i<44;i++){const p=i/44,x=-52+p*104+Math.sin(t*6.28+ph)*7,y=y0+Math.sin(p*9+ph-t*12)*3.4;
  if(r(i*7+s*31)<p*.55)continue;S(x,y,z0+Math.cos(p*7+ph)*2.4,s%2?'#dff4fb':'#ffffff');
  if(i%4===0)S(x,y-1.4,z0,'#a8d8ea');}}
for(let i=0;i<26;i++){const a=r(i)*6.283,d=8+r(i+5)*30;S(Math.cos(a)*d+t*22-11,30+Math.sin(a)*13,Math.sin(a)*9,'#cdeef7');}
  return nh(null,k.ra({phat:1,rung:0}));}};
