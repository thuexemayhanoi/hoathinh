// nước bắn: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU013',ten:'nước bắn',dai:1.0,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*54.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<70;i++){const a=r(i)*6.283,sp=6+r(i+5)*26,up=30+r(i+11)*34;
 const x=Math.cos(a)*sp*t,z=Math.sin(a)*sp*t*.75,y=4+up*t-52*t*t;
 if(y<1)continue;S(x,y,z,['#dff4fb','#8fd0e8','#3a9bc9','#ffffff'][i%4]);
 if(i%3===0)S(x,y-1.6,z,'#5cb8dd');}
R(0,3,6+t*20,0,'#8fd0e8',1);
for(let i=0;i<26;i++){const a=i/26*6.283,d=5+t*22;S(Math.cos(a)*d,3+Math.sin(i*3+t*9)*1.2,Math.sin(a)*d*.75,'#dff4fb');}
  return nh(null,k.ra({phat:1,rung:0}));}};
