// hào quang: hình đổi theo t (0 đến 1), hạt giống cố định.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'HU009',ten:'hào quang',dai:1.6,
 dung(t){t=Math.min(1,Math.max(0,t));const r=n=>{const s=Math.sin(n*49.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const rr=16.5+t*6+Math.sin(t*6.283)*1.6;
for(let i=0;i<16;i++){const a=i/16*6.283,len=i%2?9:15;
 for(let d=0;d<len;d++){const w=Math.max(0,2-Math.floor(d*.22));
  for(let o=-w;o<=w;o++)S(Math.cos(a)*(rr+3+d)-Math.sin(a)*o,36+Math.sin(a)*(rr+3+d)+Math.cos(a)*o,-8,i%2?'#ffa02c':'#ffd166');}}
R(0,36,rr,-8,'#fff3c4',2);R(0,36,rr-3.4,-7,'#ffd166',1);
for(let i=0;i<36;i++){const a=r(i)*6.283,d=rr+6+r(i+5)*16;S(Math.cos(a)*d,36+Math.sin(a)*d,-6,i%3?'#ffe9a8':'#ffffff');}
  return nh(null,k.ra({phat:1,rung:0}));}};
