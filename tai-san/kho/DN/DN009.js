// xe máy ga: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN009',ten:'xe máy ga',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#159a97', '#0f6f6c', '#2b2f36', '#e8f4f2', '#5a3a26', '#ffd166'], ['#e4572e', '#b23c1e', '#23262f', '#fff1e0', '#3f2f26', '#8fd0c5'], ['#7b5ea7', '#5a4380', '#2f3338', '#f0eaf8', '#6b4a2f', '#ffd9a0']][v];const r=n=>{const s=Math.sin(n*49.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const A=(cx,cy,rr,z,a0,a1,c,th=1)=>{for(let a=a0;a<=a1;a+=.8/Math.max(rr,1))for(let o=0;o<th;o++)S(cx+Math.cos(a)*(rr+o),cy+Math.sin(a)*(rr+o),z,c);};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
W(-26,11,11,-4);W(-26,11,11,4);W(26,11,11,-4);W(26,11,11,4);
for(let y=12;y<40;y++){const x=18+Math.round((y-12)*.28);H(x,x+3,y,y,-8,8,(xx,yy,z)=>Math.abs(z)===8?(yy%7===0?c2:c1):(xx===x+3?c1:undefined));}
H(-2,20,12,15,-8,8,c3);H(-4,18,15,16,-7,7,c2);
for(let y=16;y<36;y++){const w=8-Math.floor(Math.abs(y-26)*.18);H(-30,-6,y,y,-w,w,(x,yy,z)=>Math.abs(z)===w?(x+yy)%6===0?c2:c1:(yy===35||x===-30?c1:undefined));}
H(-28,4,36,41,-7,7,(x,y,z)=>y>=39||Math.abs(z)===7?c5:undefined);H(-30,-24,33,36,-6,6,c5);
H(-38,-24,42,54,-8,8,(x,y,z)=>y===54?c6:Math.abs(z)===8||x===-38?c2:undefined);H(-36,-26,46,50,9,9,c4);
L(24,40,28,50,0,c3,3);H(20,32,48,52,-4,4,c3);H(28,34,42,47,-6,6,c6);D(31,45,3,7,c4,1);
H(24,27,52,66,-7,7,(x,y,z)=>Math.abs(z)===7?c4:c6);
L(26,52,21,59,8,c3,1);H(17,24,58,62,8,9,c3);A(-26,11,14,5,.4,2.7,c2,2);A(26,11,14,5,.5,2.8,c2,2);
H(-40,-34,26,32,-4,4,c4);S(-37,29,5,c1);
  return nh(null,k.ra());}};
