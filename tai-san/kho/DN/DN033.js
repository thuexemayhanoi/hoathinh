// sao: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN033',ten:'sao',lo:true,
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#ffd166', '#ffa02c', '#fff3c4', '#f2621b', '#ffffff', '#ffe3a3'], ['#ffe08a', '#ffb347', '#fff8dd', '#f07b1d', '#ffffff', '#ffecb8'], ['#ffcf5c', '#ff9e2c', '#fff0b8', '#e85d1a', '#fdf6e0', '#ffd98a']][v];const r=n=>{const s=Math.sin(n*80.9)*43758.5;return s-Math.floor(s);};
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
const pts=[];for(let i=0;i<10;i++){const a=-1.5708+i*.6283,rr=i%2?11:27;pts.push([Math.cos(a)*rr,36+Math.sin(a)*rr]);}
for(let x=-28;x<=28;x++)for(let y=8;y<=64;y++){let ins=false;
 for(let i=0,j=9;i<10;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins;}
 if(ins)for(let z=-2;z<=2;z++)S(x,y,z,Math.hypot(x,y-36)<9?c3:(x+y)%6===0?c2:c1);}
for(const p of[[-44,58],[46,62],[-50,20],[52,16],[0,72]])for(let d=-4;d<=4;d++){S(p[0]+d,p[1],0,c5);S(p[0],p[1]+d,0,c5);}
for(let i=0;i<16;i++)S(-56+((i*37)%113),6+((i*23)%64),-4,i%2?c6:c4);
  return nh(null,k.ra());}};
