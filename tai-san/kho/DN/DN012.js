// xe bán rong: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN012',ten:'xe bán rong',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#e4572e', '#b23c1e', '#8a5a34', '#bfe3f2', '#ffd166', '#2e7d46'], ['#159a97', '#0f6f6c', '#7a4a26', '#d6f0fa', '#ff8fab', '#f2c14e'], ['#f2c14e', '#c9972e', '#6b4a2f', '#cdeac0', '#e4572e', '#3a6ea5']][v];const r=n=>{const s=Math.sin(n*53.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};
H(-26,26,18,24,-12,12,(x,y,z)=>y===24||Math.abs(z)===14||Math.abs(x)===30?c3:undefined);H(-26,26,24,54,-12,-12,(x,y)=>(x+90)%10===0||y%12===0?c3:undefined);H(-26,26,52,54,-12,12,(x,y,z)=>y===54||Math.abs(z)===12?c3:undefined);
for(const x of[-26,-9,9,26])H(x,x,24,54,11,11,c3);
H(-25,25,26,51,10,10,(x,y)=>(x+90)%10===0||y%15===0?c3:c4);
for(const y of[32,42]){H(-24,24,y,y,-6,6,c5);
 for(let i=0;i<6;i++){const x=-20+i*8;k.cot(y+1,y+7,2.4,2.4,[c1,c5,c6,c4][(i+y)%4],2.6,x,0);H(x-2,x+2,y+8,y+8,-2,2,c3);}}
W(-18,10,10,-13);W(18,10,10,-13);W(-18,10,10,13);W(18,10,10,13);
L(-26,20,-40,12,0,c3,3);L(26,20,40,12,0,c3,3);H(-46,-42,10,13,-3,3,c3);H(42,46,10,13,-3,3,c3);
k.cot(54,80,1.6,1.6,c3,3,0,0);
for(let y=80;y<92;y+=4){const rr=38-(y-80)*3.2;k.cot(y,y+1,rr,rr*.62,(x,yy,z)=>(x/rr)**2+(z/(rr*.62))**2<.8?undefined:(Math.floor(Math.atan2(z,x)*4+90)%2?c1:c5),2.2);}
S(0,93,0,c2);H(-22,22,56,63,12,12,c5);for(let i=0;i<6;i++)H(-18+i*7,-14+i*7,58,61,13,13,c1);
for(const x of[-38,38]){H(x-7,x+7,14,15,-6,6,c6);for(const s of[-1,1])H(x+s*5,x+s*5,0,13,-4,4,c6);}
  return nh(null,k.ra());}};
