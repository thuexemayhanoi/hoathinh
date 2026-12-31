// ban công sắt: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN019',ten:'ban công sắt',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#f2d492', '#d9b96a', '#2f4a4a', '#e4572e', '#3e9e5f', '#bfe3f2'], ['#f7e3b0', '#e0c078', '#37506b', '#f2c14e', '#2f8f6e', '#d6f0fa'], ['#eecfa0', '#cfa856', '#4a3a4a', '#ff8fab', '#57c785', '#cdeac0']][v];const r=n=>{const s=Math.sin(n*62.6)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
H(-42,42,0,76,-17,-17,(x,y)=>(Math.abs(x)<42&&y>28&&y<76&&(Math.abs(x)>16))?undefined:((x+y)%13===0?c2:c1));
H(-14,14,32,74,-15,-15,(x,y)=>(x+90)%8===0||y%16===0?c3:c6);
H(-40,-24,44,68,-15,-15,(x,y)=>(x+90)%6===0?c3:c6);H(24,40,44,68,-15,-15,(x,y)=>(x+90)%6===0?c3:c6);
H(-36,36,28,29,-16,10,(x,y,z)=>y===29?((x+z+90)%6===0?c2:c1):(z===10||Math.abs(x)===36?c2:undefined));
for(let x=-36;x<=36;x+=5)H(x,x,31,52,9,9,c3);
H(-37,37,52,54,8,10,c3);H(-37,37,40,41,9,9,c3);
for(const s of[-1,1]){for(let z=-14;z<=9;z+=5)H(s*36,s*36,31,52,z,z,c3);H(s*36,s*36,52,54,-14,10,c3);
 L(s*34,28,s*18,8,-14,c3,3);}
for(const x of[-24,0,24]){H(x-8,x+8,44,48,11,14,(xx,yy,zz)=>yy===48||zz===14?c4:undefined);for(let i=0;i<6;i++)B(x-6+i*2.4,52,12,2.4,2.6,2.4,i%2?c5:c4);}
H(30,42,8,20,-14,-6,(x,y,z)=>z===-6||x===42?c3:undefined);D(37,14,4,-5,c6,1);
L(-30,54,-30,66,13,c3,1);H(-36,-24,54,66,13,13,(x,y)=>(x+90)%3===0?c4:c6);
  return nh(null,k.ra());}};
