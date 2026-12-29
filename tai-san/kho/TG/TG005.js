// đêm đèn phố: nền trời, nắng, môi trường và lớp rơi riêng.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'TG005',ten:'đêm đèn phố',nen:['#141c33', '#2e3a5c'],nang:{mau:'#8fa8d8',manh:0.35,huong:[2,4,3]},moi:{tren:'#3a4a75',duoi:'#232c47',manh:0.5},
 roi(t){t=((t%1)+1)%1;const r=n=>{const s=Math.sin(n*44.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<16;i++){const x=-78+((i*37)%157),y=14+((i*23)%40),z=-42+((i*19)%84);
 B(x,y,z,3.4,3.4,3.4,i%3?'#ffd98a':'#ffb37a');S(x,y+5,z,'#fff3c4');}
for(let i=0;i<26;i++){const p=(r(i)+t*.6)%1;S(-80+p*160,8+r(i+2)*36,-44+((i*27)%88),'#ffe9b8');}
for(let i=0;i<22;i++)S(-82+((i*39)%165),62+((i*13)%22),-50,'#cdd9f2');
  return nh(null,k.ra({phat:1,rung:0}));}};
