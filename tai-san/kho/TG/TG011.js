// trời giông: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG011',ten:'trời giông',nen:['#2e3444', '#565f73'],nang:{mau:'#93a5c2',manh:0.5,huong:[-2,4.4,2.6]},moi:{tren:'#454e63',duoi:'#232936',manh:0.5},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*52.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<9;i++){const p=(r(i)+t*.22)%1;B(-88+p*176,70+((i*9)%14),-44+((i*31)%88),20,6.4,11,(x,y)=>y>76?'#454e63':'#2e3444');}
for(let i=0;i<80;i++){const p=(r(i+20)+t*1.9)%1,x=-86+((i*37)%173)+p*18,y=76-p*76,z=-46+((i*23)%92);
 for(let d=0;d<4;d++)S(x-d,y+d*1.9,z,'#a8c4dd');}
const ph=(t*2)%1;if(ph<.14){let x=34,y=74;for(let i=0;i<13;i++){for(let d=0;d<5;d++)S(x+d*.7,y-d*1.8,-38,'#fff6c9');
 x+=(i%2?5:-3);y-=9;}B(34,72,-38,9,5,3,'#fffbe8');}
  return nh(null,k.ra({phat:1,rung:0}));}};
