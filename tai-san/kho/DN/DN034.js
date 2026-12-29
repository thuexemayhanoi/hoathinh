// núi xa: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN034',ten:'núi xa',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#5a7fa8', '#3e5f82', '#2e7d5b', '#e8f2f8', '#8fb8d8', '#1f5c44'], ['#6b8fb5', '#4a6f96', '#35855a', '#fdf6e0', '#a8c8e0', '#276749'], ['#4a6f96', '#334f6e', '#2f8f6e', '#e3eef8', '#7fa8c9', '#1d5c3a']][v];const r=n=>{const s=Math.sin(n*82.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const h1=x=>34+Math.round(30*Math.exp(-(((x+38)/22)**2))+38*Math.exp(-(((x-18)/26)**2))+16*Math.exp(-(((x-62)/16)**2)));
const h2=x=>16+Math.round(20*Math.exp(-(((x+14)/30)**2))+24*Math.exp(-(((x-44)/24)**2)));
for(let x=-84;x<=84;x++)for(let y=0;y<h1(x);y++)if(r(x*131+y*17)<.5)S(x,y,-14,y>h1(x)-7?c4:(x+y)%8===0?c2:c1);
for(let x=-84;x<=84;x++)for(let y=0;y<h2(x);y++)if(r(x*57+y*23+9)<.55)S(x,y,2,y>h2(x)-4?c3:(x+y)%7===0?c6:c3);
for(let i=0;i<44;i++){const x=-80+((i*37)%161),y=h2(x)-3-((i*11)%9);S(x,y,4,c6);S(x,y+2,4,c6);S(x-1,y+1,4,c6);S(x+1,y+1,4,c6);}
for(let i=0;i<12;i++)S(-8+i*2,2+Math.round(Math.sin(i*.7)*2),8,c5);
  return nh(null,k.ra());}};
