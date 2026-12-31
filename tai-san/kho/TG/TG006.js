// đêm trăng: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG006',ten:'đêm trăng',nen:['#10182e', '#27335a'],nang:{mau:'#cdd9f2',manh:0.8,huong:[3,4.4,2.6]},moi:{tren:'#42507c',duoi:'#1c2747',manh:0.55},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*45.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let x=-16;x<=16;x++)for(let y=-16;y<=16;y++){const d=x*x+y*y,d2=(x-8)*(x-8)+(y-3)*(y-3);
 if(d<=256&&d2>169)S(56+x,62+y,-48,(x+y)%7===0?'#e3d3ae':'#f7ecd2');}
for(let i=0;i<46;i++){const x=-84+((i*37)%169),y=44+((i*23)%42);
 if((i+Math.floor(t*4))%5)S(x,y,-50,i%4?'#ffffff':'#ffd98a');}
for(let i=0;i<16;i++){const p=(r(i)+t*.35)%1;S(-80+p*160,4+r(i+5)*13,-40+((i*29)%80),'#c8f2a8');}
  return nh(null,k.ra({phat:1,rung:0}));}};
