// cửa cuốn: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN020',ten:'cửa cuốn',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#8fb8c9', '#6b96a8', '#4a5a63', '#e4572e', '#f2ead8', '#ffd166'], ['#a8c8b8', '#7fa392', '#3f5049', '#f2c14e', '#fdf6e0', '#ff8fab'], ['#c9b8a8', '#a3927f', '#5a4a3f', '#159a97', '#f7ecd2', '#ffd166']][v];const r=n=>{const s=Math.sin(n*63.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};
H(-38,38,0,68,-13,-13,(x,y)=>(Math.abs(x)<32&&y<58)?undefined:((x+y)%12===0?'#d9b96a':'#f2d492'));
H(-30,30,6,56,-10,-10,(x,y)=>y%5<2?c2:c1);
H(-32,32,56,66,-12,-6,(x,y,z)=>z===-6||z===-12||y===66?c3:undefined);
for(const s of[-1,1])H(s*32-1,s*32+1,0,62,-11,-8,c3);
H(-32,32,4,6,-11,-8,c3);H(-4,4,10,14,-7,-7,c3);D(0,12,2,-6,c6,1);
H(-28,-14,22,36,-9,-9,c5);for(let i=0;i<4;i++)H(-26,-16,25+i*3,25+i*3,-8,-8,c4);
B(20,30,-8,7,9,1.4,c4);B(20,30,-7,4,5,1,c6);
H(-36,36,0,2,-12,10,(x,y,z)=>y===2?((Math.floor((x+90)/7)+Math.floor((z+90)/7))%2?'#c9a86a':'#e3c98f'):(z===12?c2:undefined));
k.cot(3,9,4,4,c4,2.6,38,8);B(38,15,8,5.5,6,5.5,c4);
  return nh(null,k.ra());}};
