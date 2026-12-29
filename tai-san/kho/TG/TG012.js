// nắng sau mưa: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG012',ten:'nắng sau mưa',nen:['#7ec8ee', '#e8f7e0'],nang:{mau:'#fff2cc',manh:2.3,huong:[-3.6,4.2,4]},moi:{tren:'#ffffff',duoi:'#cdeac0',manh:1.05},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*53.4)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const cols=['#e4572e','#ffa02c','#ffd166','#57c785','#3a9bc9','#7b5ea7'];
for(let b=0;b<6;b++){const rr=58-b*3.4;for(let i=0;i<=44;i++){const a=i/44*3.1416;
 S(Math.cos(a)*rr,Math.sin(a)*rr*.82,-48,cols[b]);S(Math.cos(a)*rr,Math.sin(a)*rr*.82+1,-48,cols[b]);}}
for(let i=0;i<36;i++){const p=(r(i)+t*.8)%1;S(-82+p*164,6+r(i+4)*40,-42+((i*19)%84),i%3?'#ffffff':'#ffe9a8');}
for(let i=0;i<10;i++){const x=-72+((i*37)%145),z=-36+((i*23)%72);
 for(let dx=-6;dx<=6;dx++)for(let dz=-3;dz<=3;dz++)if((dx/6)**2+(dz/3)**2<=1)S(x+dx,1,z+dz,(dx+dz)%4===0?'#ffffff':'#8fd0e8');}
  return nh(null,k.ra({phat:1,rung:0}));}};
