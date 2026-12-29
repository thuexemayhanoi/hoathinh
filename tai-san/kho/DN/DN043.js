// tranh treo tường: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN043',ten:'tranh treo tường',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#c9972e', '#8a6420', '#a8d8ea', '#2e7d5b', '#ffd166', '#3a7ca5'], ['#e0aa3e', '#9c7428', '#bfe3f2', '#35855a', '#ffe08a', '#2a9d8f'], ['#b8862e', '#7c5a1e', '#cdeac0', '#2f8f6e', '#ffcf5c', '#4a90b8']][v];const r=n=>{const s=Math.sin(n*94.0)*43758.5;return s-Math.floor(s);};
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
H(-36,36,0,50,-1,0,(x,y,z)=>x===-36||x===36||y===0||y===50||Math.abs(x)>31||y<5||y>45?(z===0?c1:c2):undefined);
H(-31,31,5,45,1,1,'#f7ecd2');
H(-27,27,9,41,2,2,(x,y)=>y>32?c3:y>24?(x<-8?c4:x>14?c4:c3):y>15?(Math.abs(x-y+18)<5?c6:c4):(Math.abs(x+4)<6?c6:c4));
D(16,35,5,3,c5,1);B(-18,20,3,6,7,1.4,c4);H(-19,-17,10,16,3,3,'#6b4426');
for(const p of[[-22,38],[-12,40],[4,38]])S(p[0],p[1],3,c2),S(p[0]-2,p[1]+1,3,c2),S(p[0]+2,p[1]+1,3,c2);
  return nh(null,k.ra());}};
