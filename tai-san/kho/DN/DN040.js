// kệ sách: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN040',ten:'kệ sách',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#8a5a34', '#6b4426', '#d92b2b', '#2a6fbf', '#f2c14e', '#2e9e5f'], ['#7a4a26', '#5d3820', '#e4572e', '#159a97', '#ffd166', '#3a6ea5'], ['#96683e', '#75502e', '#c93a5c', '#2f8f6e', '#ffa02c', '#7b5ea7']][v];const r=n=>{const s=Math.sin(n*90.1)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
for(const s of[-1,1])H(s*29-1,s*29+1,0,78,-8,8,(x,y,z)=>Math.abs(z)===8||y%13===0?c2:undefined);
H(-31,31,76,78,-9,9,(x,y,z)=>y===78||Math.abs(z)===9?c1:undefined);H(-31,31,0,3,-9,9,(x,y,z)=>z===9?c2:undefined);
const cols=[c3,c4,c5,c6,'#e8e2d4','#ff8fab'];
for(const y of[4,24,44,64]){H(-29,29,y,y+1,-6,6,(x,yy,z)=>yy===y+1?c1:undefined);
 let x=-27;let i=y;while(x<24){const w=3+((i*7)%4),h=11+((i*11)%5);
  if(i%9===4){for(let d=0;d<h;d++)H(x+d*.5,x+d*.5+3,y+2+d,y+2+d,2,5,cols[i%6]);x+=9;}
  else{H(x,x+w,y+2,y+1+h,4,5,(xx,yy,z)=>z===5?(yy>y+h-2?'#f7ecd2':cols[i%6]):(yy===y+1+h?cols[i%6]:undefined));x+=w+1;}i++;}}
k.cot(79,84,4.5,4.5,c3,2.6,-20,0);B(-20,90,0,6,6,6,c6);
H(8,24,79,88,-6,6,(x,y,z)=>y===88||Math.abs(z)===6||x===8||x===24?c5:undefined);H(10,22,82,85,7,7,c4);D(20,52,4,10,c5,1);
  return nh(null,k.ra());}};
