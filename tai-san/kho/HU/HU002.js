// vòng xung kích: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU002',ten:'vòng xung kích',dai:1.1,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*40.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const R0=5+t*40;
for(let i=0;i<180;i++){const a=i/180*6.283,w=1.6+Math.sin(i*2.7)*.7;
 for(let d=-2;d<=2;d++)S(Math.cos(a)*(R0+d),2+Math.round(Math.abs(d)*-0.4+Math.sin(a*6+t*9)*.8),Math.sin(a)*(R0+d),Math.abs(d)===2?'#a6efe4':d===0?'#ffffff':'#159a97');}
const R1=Math.max(3,R0-13);for(let i=0;i<120;i++){const a=i/120*6.283;S(Math.cos(a)*R1,1.5,Math.sin(a)*R1,i%3?'#7fd8cf':'#e8fbf6');}
for(let i=0;i<36;i++){const a=r(i)*6.283,d=R0*(0.7+r(i+8)*0.55);S(Math.cos(a)*d,3+r(i+3)*7*t,Math.sin(a)*d,'#ffa02c');}
  return nh(null,k.ra({phat:1,rung:0}));}};
