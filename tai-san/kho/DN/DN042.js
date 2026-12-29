// bàn làm việc: dựng khối riêng, o.kieu 0/1/2 đổi bảng màu.
import {K,nh} from '../../../nhan-vat/kho/khoi.js';
export default {ma:'DN042',ten:'bàn làm việc',
 dung(o={}){const v=Math.min(2,Math.max(0,o.kieu|0)),[c1,c2,c3,c4,c5,c6]=[['#8a5a34', '#6b4426', '#2b2f36', '#bfe3f2', '#ffd166', '#d92b2b'], ['#7a4a26', '#5d3820', '#23262f', '#d6f0fa', '#ffe08a', '#159a97'], ['#96683e', '#75502e', '#2f3338', '#a8d8ea', '#ffcf5c', '#e4572e']][v];const r=n=>{const s=Math.sin(n*92.7)*43758.5;return s-Math.floor(s);};
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-32,32,27,29,-14,14,(x,y,z)=>y===29?((x+z)%9===0?c2:c1):(Math.abs(z)===14||Math.abs(x)===32?c2:undefined));
H(18,34,0,27,-14,14,(x,y,z)=>z===14||x===34||y%9===0?c2:undefined);for(let i=0;i<3;i++){H(20,32,3+i*8,9+i*8,15,15,c1);H(23,29,6+i*8,6+i*8,16,16,c3);}
for(const s of[-1,1])H(-34,-31,0,27,s*13-1,s*13+1,c2);
H(-34,16,4,5,-13,13,(x,y,z)=>y===5?c2:undefined);
H(-14,8,31,32,-8,4,c3);for(let x=-12;x<=6;x+=3)for(let z=-6;z<=2;z+=3)S(x,33,z,c4);
H(-14,8,33,50,-8,-8,c3);H(-12,6,35,48,-7,-7,(x,y)=>y>43?c5:(x+y)%8===0?c4:c4);
k.cot(30,34,4,4,c6,2.6,26,-8);L(26,34,20,48,-8,c6,2);for(let y=48;y<56;y++){const rr=7-(y-48)*.5;k.cot(y,y,rr,rr,(x,yy,z)=>((x-18)/rr)**2+((z+8)/rr)**2<.7?undefined:c5,2.6,18,-8);}
B(18,47,-8,3.4,2.6,3.4,'#fff3c4');
k.cot(30,35,3,3,c6,2.6,-26,8);H(-28,-24,35,36,6,10,c4);
H(12,24,31,31,6,13,'#f7ecd2');for(let i=0;i<4;i++)H(14,22,32,32,8+i*1.4,8+i*1.4,c3);
H(-8,10,14,17,20,30,c3);H(-8,10,17,38,29,31,(x,y,z)=>z===31||x===-8||x===10||y===38?c3:undefined);k.cot(0,14,1.8,1.8,c3,3,1,25);
for(let i=0;i<5;i++){const a=i/5*6.283;for(let d=0;d<=10;d++)S(1+Math.cos(a)*d,2,25+Math.sin(a)*d,c3);S(1+Math.cos(a)*11,1,25+Math.sin(a)*11,c3);}
  return nh(null,k.ra());}};
