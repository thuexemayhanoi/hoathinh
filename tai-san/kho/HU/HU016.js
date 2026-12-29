// khối rơi lả tả: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU016',ten:'khối rơi lả tả',dai:1.6,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*58.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#8a93a0','#c9b8a0','#159a97','#e4572e','#e8e2d4','#2a6fbf'];
for(let i=0;i<58;i++){const p=(r(i)+t)%1,x=-46+((i*31)%93),z=-24+((i*17)%49);
 const y=64-p*p*60,sz=i%6===0?3:2,c=cols[i%6];
 H(x,x+sz-1,Math.max(0,y),Math.max(0,y)+sz-1,z,z+sz-1,(xx,yy)=>yy===Math.max(0,y)+sz-1?'#ffffff':c);
 if(p>.93)S(x,1,z,'#d8c3a5');}
  return nh(null,k.ra({phat:1,rung:0}));}};
