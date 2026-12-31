// ghép lại từ khối: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU006',ten:'ghép lại từ khối',dai:1.3,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*45.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};
const cols=['#159a97','#ffa02c','#e8e2d4','#2a6fbf','#8fd07a','#ff8fab'];
for(let i=0;i<72;i++){const gx=(i%4-1.5)*5,gy=22+(Math.floor(i/4)%4)*5.4,gz=(Math.floor(i/16)-1.5)*5;
 const a=r(i+3)*6.283,d=(1-t)*(26+r(i)*26);
 const x=gx+Math.cos(a)*d,y=gy+Math.sin(a*2)*d*.5+(1-t)*10,z=gz+Math.sin(a)*d*.7,c=cols[i%6];
 H(x,x+2,y,y+2,z,z+2,(xx,yy)=>yy===y+2?'#ffffff':c);}
if(t>.72){const p=(t-.72)/.28;R(0,30,16+p*8,-10,'#a6efe4',1);R(0,30,16+p*8,10,'#159a97',1);}
  return nh(null,k.ra({phat:1,rung:0}));}};
