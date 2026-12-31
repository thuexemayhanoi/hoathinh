// cửa sổ chớp: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN022',ten:'cửa sổ chớp',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#f2d492', '#d9b96a', '#2e8b6e', '#1f6b54', '#e4572e', '#bfe3f2'], ['#f7e3b0', '#e0c078', '#1d7874', '#14554f', '#f2c14e', '#d6f0fa'], ['#eecfa0', '#cfa856', '#3a6ea5', '#2a5078', '#ff8fab', '#cdeac0']][v];const r=n=>{const s=Math.sin(n*66.5)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);
H(-36,36,0,70,-13,-13,(x,y)=>(Math.abs(x)<25&&y>32&&y<76)?undefined:((x+y)%12===0?c2:c1));
H(-24,24,34,74,-11,-11,(x,y)=>y>64?c6:(x+90)%8===0?'#8a5a34':'#a8d8ea');
H(-27,27,74,77,-12,-9,'#8a5a34');H(-27,27,31,34,-12,-8,'#8a5a34');
for(const s of[-1,1]){const x0=s<0?-46:26;
 for(let y=36;y<74;y+=3)H(x0,x0+19,y,y+1,-8+((y/3)%2),-8+((y/3)%2),(x,yy)=>(x+90)%6===0?c4:c3);
 H(x0,x0+19,34,36,-9,-7,c4);H(x0,x0+19,72,74,-9,-7,c4);H(x0+(s<0?0:18),x0+(s<0?1:19),34,74,-9,-7,c4);}
H(-20,20,24,30,-8,2,(x,y,z)=>y===30||z===2?c5:undefined);
for(let i=0;i<8;i++){const x=-17+i*5;B(x,34,-2,3,3.4,3,i%2?c5:'#3e9e5f');S(x,37,1,'#ffd166');}
H(-38,38,0,2,-12,6,(x,y,z)=>y===2?((Math.floor((x+90)/7)+Math.floor((z+90)/7))%2?c2:c1):(z===6?c2:undefined));
  return nh(null,k.ra());}};
