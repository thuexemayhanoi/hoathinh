// hoàng hôn: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG004',ten:'hoàng hôn',nen:['#5a4a8e', '#f28c5c'],nang:{mau:'#ff9e66',manh:1.7,huong:[-5,.9,2.6]},moi:{tren:'#c98ab0',duoi:'#ff9e7a',manh:0.7},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*42.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
B(-58,16,-46,15,15,3,'#ffb37a');B(-58,16,-44,11,11,2,'#ffd0a0');
for(let i=0;i<9;i++){const p=(r(i)+t*.3)%1,x=-85+p*170,y=44+((i*13)%26)+Math.sin(p*20+i)*2;
 S(x,y,-34,'#2e2440');S(x-3,y+2,-34,'#2e2440');S(x+3,y+2,-34,'#2e2440');}
for(let i=0;i<18;i++)S(-80+((i*43)%161),58+((i*17)%24),-48,i%2?'#e8dcff':'#ffffff');
  return nh(null,k.ra({phat:1,rung:0}));}};
