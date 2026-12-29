// ô tô con: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN011',ten:'ô tô con',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#d94f30', '#a83a22', '#22303c', '#bfe3f2', '#2b2f36', '#ffd166'], ['#2a7fbf', '#1d5c8a', '#1c2733', '#d6f0fa', '#23262f', '#fff3d6'], ['#e8e2d4', '#b8ad96', '#2a3542', '#a8d8ea', '#2f3338', '#e4572e']][v];const r=n=>{const s=Math.sin(n*52.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const A=(cx,cy,rr,z,a0,a1,c,th=1)=>{for(let a=a0;a<=a1;a+=.8/Math.max(rr,1))for(let o=0;o<th;o++)S(cx+Math.cos(a)*(rr+o),cy+Math.sin(a)*(rr+o),z,c);};const W=(cx,cy,rr,z)=>{R(cx,cy,rr,z,'#23262f',2);R(cx,cy,rr-2.4,z,'#454b52',1);for(let i=0;i<8;i++){const a=i/8*6.283;L(cx,cy,cx+Math.cos(a)*(rr-2),cy+Math.sin(a)*(rr-2),z+1,'#c8ccd2',1);}D(cx,cy,2.6,z,'#6e787e',3);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
for(const s of[-1,1]){H(-44,44,12,28,s*15,s*15,(x,y)=>y===30?c2:(x+90)%17===0?c2:c1);
 H(-25,21,28,45,s*13,s*13,(x,y)=>(y>44||x<-24||x>20||(x>-4&&x<2))?c1:c4);}
H(-44,44,27,28,-15,15,(x,y,z)=>Math.abs(z)>14||Math.abs(x)>49?c2:undefined);H(-27,23,44,45,-13,13,(x,y,z)=>Math.abs(z)>12||(x+90)%12===0?c1:undefined);H(-44,-42,12,28,-15,15,c2);H(42,44,12,28,-15,15,c2);
H(-44,44,10,11,-14,14,(x,y,z)=>Math.abs(z)>13?c5:undefined);
W(-31,12,12,-15);W(-31,12,12,15);W(31,12,12,-15);W(31,12,12,15);
A(-31,12,15,16,.1,3,c5,2);A(31,12,15,16,.1,3,c5,2);A(-31,12,15,-16,.1,3,c5,2);A(31,12,15,-16,.1,3,c5,2);
H(44,46,19,25,-12,-5,c6);H(44,46,19,25,5,12,c6);H(44,46,13,19,-7,7,c5);
H(-46,-44,19,24,-12,-6,c3);H(-46,-44,19,24,6,12,c3);
for(const s of[-1,1]){H(21,27,37,41,s*16,s*18,c5);H(-16,-10,25,26,s*16,s*16,c5);H(5,11,25,26,s*16,s*16,c5);}
H(-14,8,47,49,-10,10,(x,y,z)=>y===49?c6:undefined);
  return nh(null,k.ra());}};
