// ca sĩ đường phố: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP015',ten:'ca sĩ đường phố',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8b98a',ao=(x,y,z)=>(x+90)%4===0?'#ffd166':'#7b3a6e';const r=n=>{const s=Math.sin(n*57.4)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.45],[33,5.26],[40,6.49],[44,3.20]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffd166':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2b2438',giay:'#1c1826',rong:2.5});tay(G,{da,ao,vien:'#ffd166',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};
L(11,28,14,36,6,'#2b2f36',2);B(15,38,6,3.2,3.2,3.2,'#454b52');
B(-13,26,5,6.5,8,2.2,'#c98a4a');D(-13,26,3,8,'#5d4028',1);L(-13,26,2,38,5,'#8a5a34',2);
for(let i=0;i<4;i++)S(-8+i*2,34+i*1.4,6,'#e8e2d4');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(8,15,y=>y<13?7.1:13-y+6.6,y=>y<13?6.7:13-y+6.2,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a2a3a',5);
for(const s of[-1,1])toc.hop(s*7-1,s*7+1,-2,9,-4,3,'#4a2a3a');S(6,13,5,'#ffd166');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#4a2a3a'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
