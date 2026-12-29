// mặt trời: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN031',ten:'mặt trời',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#ffd166', '#ffa02c', '#f2621b', '#fff3c4', '#ffe3a3', '#e4572e'], ['#ffe08a', '#ffb347', '#f07b1d', '#fff8dd', '#ffecb8', '#d94f30'], ['#ffcf5c', '#ff9e2c', '#e85d1a', '#fff0b8', '#ffd98a', '#c93a2a']][v];const r=n=>{const s=Math.sin(n*78.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<12;i++){const a=i/12*6.283,len=i%2?40:50;
 for(let d=24;d<len;d++){const w=Math.max(1,Math.round((len-d)*.16));
  for(let o=-w;o<=w;o++)S(Math.round(Math.cos(a)*d-Math.sin(a)*o),34+Math.round(Math.sin(a)*d+Math.cos(a)*o),0,i%2?c2:c3);}}
D(0,34,23,0,c1,3);D(0,34,18,2,c5,1);D(0,34,12,3,c4,1);
for(let i=0;i<24;i++){const a=r(i)*6.283,d=8+r(i+4)*13;S(Math.round(Math.cos(a)*d),34+Math.round(Math.sin(a)*d),4,c2);}
for(const p of[[-52,62],[54,58],[-58,8],[58,12]])S(p[0],p[1],0,c6),S(p[0]-3,p[1],0,c6),S(p[0]+3,p[1],0,c6),S(p[0],p[1]-3,0,c6),S(p[0],p[1]+3,0,c6);
  return nh(null,k.ra());}};
