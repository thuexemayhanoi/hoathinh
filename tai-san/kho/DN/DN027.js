// mặt đường: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN027',ten:'mặt đường',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#3a3f44', '#2b2f36', '#f2ead8', '#ffd166', '#6e787e', '#e4572e'], ['#454b52', '#32373d', '#fdf6e0', '#ffe3a3', '#7c868d', '#f2c14e'], ['#33383e', '#262a2f', '#e8e2d4', '#ffcf87', '#626c73', '#159a97']][v];const r=n=>{const s=Math.sin(n*73.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
H(-58,58,0,2,-28,28,(x,y,z)=>y===2?((x*3+z*7+90)%13===0?c5:c1):(Math.abs(z)===28?c2:undefined));
for(let x=-60;x<=60;x+=18)H(x,x+10,3,3,-2,2,c4);
for(const s of[-1,1])H(-64,64,3,3,s*28,s*29,c3);
for(let i=0;i<9;i++){const x=-58+i*13;L(x,3,x+7,3,14+((i*7)%10),c2,1);L(x+7,3,x+11,3,20+((i*5)%8),c2,1);}
for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++)if(x*x+z*z<=81)S(-38+x,3,-18+z,x*x+z*z>58?c2:c5);
H(24,52,3,3,10,26,(x,y,z)=>(x+z)%6===0?c2:c5);
B(8,3,-20,10,1,7,c2);for(let i=0;i<18;i++)S(-64+((i*37)%128),3,-30+((i*23)%60),c5);
  return nh(null,k.ra());}};
