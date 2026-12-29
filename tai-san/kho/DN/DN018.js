// mái hiên: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN018',ten:'mái hiên',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#f2d492', '#d9b96a', '#2e8b6e', '#e4572e', '#fff3d6', '#6b4a2f'], ['#f7e3b0', '#e0c078', '#1d7874', '#f2c14e', '#fdf6e0', '#7a4a26'], ['#eecfa0', '#cfa856', '#3a6ea5', '#d92b2b', '#f7ecd2', '#5d4028']][v];const r=n=>{const s=Math.sin(n*61.3)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-40,40,0,64,-15,-15,(x,y)=>(x>-40&&x<40&&y>6&&y<54&&(x<-10||x>6))?undefined:((x+y)%11===0?c2:c1));
H(-38,-12,8,52,-13,-13,(x,y)=>(x+90)%6===0||y%13===0?c6:c3);
H(8,36,14,48,-13,-13,(x,y)=>y>38?c5:(x+90)%7===0?c6:'#bfe3f2');
H(-40,40,56,64,-13,-13,c4);for(let i=0;i<6;i++)H(-34+i*13,-27+i*13,59,61,-12,-12,c5);
for(let i=0;i<=12;i++){const y=54-Math.round(i*.85),z=-12+i*2;H(-40,40,y,y,z,z+1,(x)=>(Math.floor((x+44)/8)%2)?c4:c5);}
for(let x=-40;x<=40;x+=8)B(x+4,42,13,4,3,1.6,(x+90)%16<8?c4:c5);
for(const s of[-1,1])L(s*42,44,s*42,52,-10,c6,2);
H(-40,40,0,2,-14,10,(x,y,z)=>y===2?((Math.floor((x+90)/6)+Math.floor((z+90)/6))%2?c2:c1):(Math.abs(x)===40||z===10?c2:undefined));
for(const x of[-30,26]){k.cot(3,10,4.5,4.5,c4,2.6,x,8);B(x,16,8,6,6,6,(xx,yy)=>yy>18?c3:c3);}
  return nh(null,k.ra());}};
