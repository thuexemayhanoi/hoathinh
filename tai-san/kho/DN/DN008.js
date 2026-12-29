// xe máy số: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN008',ten:'xe máy số',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#c93a2a', '#8a1f24', '#2b2f36', '#c8ccd2', '#5a3a26', '#f2ead8'], ['#1d6f8e', '#144e66', '#23262f', '#d5d9de', '#3f2f26', '#fff3d6'], ['#2e7d46', '#1f5c33', '#2f3338', '#bfc6cc', '#6b4a2f', '#f7e8c6']][v];const r=n=>{const s=Math.sin(n*48.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const A=(cx,cy,rr,z,a0,a1,c,th=1)=>{for(let a=a0;a<=a1;a+=.8/Math.max(rr,1))for(let o=0;o<th;o++)S(cx+Math.cos(a)*(rr+o),cy+Math.sin(a)*(rr+o),z,c);};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};const H=(...a)=>k.hop(...a);
W(-27,13,13,-4);W(-27,13,13,4);W(27,13,13,-4);W(27,13,13,4);
L(-27,13,-6,30,0,c3,3);L(-6,30,16,34,0,c1,4);L(16,34,27,13,0,c3,3);L(-27,13,-14,24,0,c3,2);
H(-20,2,36,40,-6,6,c5);H(-22,-18,33,36,-5,5,c5);
H(8,20,28,38,-7,7,(x,y,z)=>Math.abs(z)===7?(y>33?c6:c1):(y===38?c1:undefined));
H(-10,8,14,26,-7,7,(x,y,z)=>Math.abs(z)===7?((x+y)%4===0?c4:c3):(y===26?c3:undefined));
H(-26,-8,20,24,7,8,c4);L(-24,18,2,10,8,c4,3);H(0,8,8,12,7,9,c4);
A(-27,13,16,5,.3,2.6,c1,2);A(27,13,16,5,.5,2.8,c1,2);
L(20,38,26,48,0,c3,3);H(18,30,46,50,-3,3,c3);D(28,42,4,6,c6,2);R(28,42,5,6,c4,2);
L(24,48,20,56,6,c3,1);H(16,23,55,59,6,7,c3);H(-34,-28,28,34,-4,4,c6);S(-31,31,5,c1);
H(-4,6,27,29,-8,8,c3);
  return nh(null,k.ra());}};
