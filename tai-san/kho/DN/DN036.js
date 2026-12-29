// mái ngói: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN036',ten:'mái ngói',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#b5563c', '#8a3b28', '#d97b5c', '#f2d492', '#6b4426', '#3e9e5f'], ['#c96f4a', '#9c4a2f', '#e89a78', '#f7e3b0', '#7a4a26', '#2f8f6e'], ['#a34a3a', '#7c3428', '#c96a52', '#eecfa0', '#5d3820', '#57c785']][v];const r=n=>{const s=Math.sin(n*84.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
H(-46,46,0,30,-19,-19,(x,y)=>(Math.abs(x)<44&&y>2)?undefined:((x+y)%12===0?'#d9b96a':c4));
for(let i=0;i<=16;i++){const y=30+i*2,z=24-i*2.6;H(-48,48,y,y,Math.round(z),Math.round(z),(x,yy)=>(Math.floor((x+90)/6)+i)%2?c2:c1);}
for(let i=0;i<=16;i++){const y=30+i*2,z=-24+i*1.1;H(-48,48,y,y,Math.round(z),Math.round(z),(x,yy)=>(Math.floor((x+90)/6)+i)%2?c3:c1);}
H(-54,54,63,65,-8,-4,(x,y,z)=>y===65||Math.abs(z+6)===2?c2:undefined);for(let x=-54;x<=54;x+=9)B(x,68,-6,4,3,3,c3);
for(let x=-52;x<=52;x++){const h=30+Math.round((1-Math.abs(x)/52)*32);if(x%2===0)H(x,x,30,h,-19,-19,(xx,y)=>(xx+y)%10===0?'#d9b96a':c4);}
H(28,40,38,56,-16,8,(x,y,z)=>z===8||x===28||x===40||y===56?c5:undefined);H(30,38,56,60,-14,6,c2);H(32,36,44,52,9,9,'#bfe3f2');
H(-42,-34,52,72,-12,-4,(x,y,z)=>Math.abs(z+8)===4||x===-42||x===-34?'#9aa3a8':undefined);H(-44,-32,72,74,-14,-2,'#6e787e');
H(-56,56,28,29,25,27,c5);L(52,29,52,2,26,c5,2);
for(let i=0;i<18;i++)S(-50+((i*37)%101),34+((i*13)%22),22-Math.round(((i*13)%22)*1.2),c6);
  return nh(null,k.ra());}};
