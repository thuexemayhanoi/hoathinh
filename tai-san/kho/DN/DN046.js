// rèm: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN046',ten:'rèm',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#e8b4b8', '#c98a94', '#fdf3e0', '#8a6420', '#bfe3f2', '#a83232'], ['#a8c8b8', '#7fa392', '#f7fbf0', '#7c5a1e', '#d6f0fa', '#2e7d5b'], ['#f2d492', '#d9b96a', '#fdf8e8', '#8a6420', '#cdeac0', '#c96f4a']][v];const r=n=>{const s=Math.sin(n*98.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-40,40,8,66,-5,-5,(x,y)=>(x+90)%10===0?'#8a5a34':c5);
L(-48,70,48,70,0,c4,2);B(-50,70,0,3.6,3.6,3.6,c4);B(50,70,0,3.6,3.6,3.6,c4);
for(const s of[-1,1]){for(let x=0;x<26;x++){const xx=s*(16+x),z=Math.round(Math.sin(x*1.15)*3);
  H(xx,xx,4,68,z,z,(xxx,y)=>(x%4<2?c1:c2));}
 H(s*16,s*42,66,69,3,3,c2);B(s*30,30,5,5,3,2.4,c6);L(s*30,30,s*44,38,2,c6,1);}
H(-16,16,10,66,-2,-2,(x,y)=>(x+90)%4===0?c3:'#eef6fa');
  return nh(null,k.ra());}};
