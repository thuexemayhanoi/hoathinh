// gió lá bay: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG009',ten:'gió lá bay',nen:['#9fd4ec', '#ffe8c0'],nang:{mau:'#ffe6bd',manh:1.9,huong:[-3.4,3.6,4.6]},moi:{tren:'#ffffff',duoi:'#ffd9a8',manh:1.0},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*49.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#f2621b','#ffa02c','#e4572e','#ffd166'];
for(let i=0;i<34;i++){const p=(r(i)+t*.85)%1,a=p*11+i*1.7;
 const x=-88+p*176,y=12+((i*19)%52)+Math.sin(a)*6,z=-46+((i*23)%92);
 const c=cols[i%4];S(x,y,z,c);S(x+1,y,z,c);S(x-1,y,z,c);S(x,y+1,z,'#ffd166');S(x,y-1,z,c);}
for(let s=0;s<4;s++)for(let i=0;i<30;i++){const p=i/30;if(r(i+s*40)<p*.6)continue;
 S(-80+p*160+Math.sin(t*6.28+s)*6,20+s*13+Math.sin(p*8+s-t*10)*3,-30+s*18,'#ffffff');}
  return nh(null,k.ra({phat:1,rung:0}));}};
