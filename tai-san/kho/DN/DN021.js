// cửa gỗ: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN021',ten:'cửa gỗ',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#7a4a26', '#5d3820', '#a4633a', '#c9972e', '#2e8b6e', '#f2d492'], ['#6b3f22', '#4e2d18', '#8a5430', '#e0aa3e', '#1d7874', '#f7e3b0'], ['#86603a', '#63462a', '#b07a4a', '#b8862e', '#3a6ea5', '#eecfa0']][v];const r=n=>{const s=Math.sin(n*65.2)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);
H(-34,34,0,74,-13,-13,(x,y)=>(Math.abs(x)<25&&y<77)?undefined:((x+y)%12===0?c6:'#e8cf9e'));
H(-24,24,0,76,-11,-11,(x,y)=>Math.abs(x)===24||y===76?c2:undefined);
for(const s of[-1,1]){H(s<0?-22:1,s<0?-1:22,2,74,-8,-8,(x,y)=>(x+90)%5===0?c3:c1);
 for(const yy of[12,34,56])H(s<0?-19:4,s<0?-4:19,yy,yy+16,-7,-7,(x,y)=>x===(s<0?-19:4)||x===(s<0?-4:19)||y===yy||y===yy+16?c3:undefined);
 R(s*5,40,3.4,-6,c4,1);S(s*5,44,-6,c4);}
H(-26,26,76,79,-11,-8,(x,y,z)=>z===-8||y===79?c2:undefined);for(const s of[-1,1])H(s*25-1,s*25+1,0,79,-10,-8,c2);
H(-28,28,0,2,-12,10,(x,y,z)=>y===2?((Math.floor((x+90)/6)+Math.floor((z+90)/6))%2?c3:c6):(z===10?c3:undefined));
H(30,38,58,68,-11,-11,c5);S(34,63,-10,c4);
L(-34,66,-34,58,-8,c2,1);k.cot(50,58,4.5,4.5,c4,2.6,-34,-8);B(-34,52,-8,3,3,3,'#fff3c4');
  return nh(null,k.ra());}};
