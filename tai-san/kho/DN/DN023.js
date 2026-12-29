// lan can: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN023',ten:'lan can',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#8a5a34', '#6b4426', '#2f4a4a', '#c9cfd4', '#e4572e', '#f2d492'], ['#7a4a26', '#5d3820', '#37506b', '#d8dee2', '#f2c14e', '#f7e3b0'], ['#96683e', '#75502e', '#4a3a4a', '#bcc4ca', '#159a97', '#eecfa0']][v];const r=n=>{const s=Math.sin(n*67.8)*43758.5;return s-Math.floor(s);};
  const k=new K();const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
H(-52,52,0,3,-7,7,(x,y,z)=>y===3?((x+z+90)%8===0?c2:c6):(Math.abs(z)===7?c2:undefined));
for(const x of[-50,-25,0,25,50]){H(x-1,x+1,4,34,-1,1,c3);B(x,37,0,3.6,3.6,3.6,c1);}
H(-52,52,33,36,-3,3,(x,y,z)=>(x+90)%6===0?c2:c1);H(-52,52,18,19,-1,1,c3);
for(let x=-48;x<=48;x+=4)if(x%25!==0)H(x,x,5,32,0,0,c3);
for(let i=0;i<10;i++){const x=-45+i*10;R(x,25,3.4,1,c4,1);}
L(25,6,50,30,3,c5,2);S(38,20,4,c5);
for(let i=0;i<12;i++)B(-48+i*8.6,7,7,3,2.6,2.6,i%2?c5:'#3e9e5f');
  return nh(null,k.ra());}};
