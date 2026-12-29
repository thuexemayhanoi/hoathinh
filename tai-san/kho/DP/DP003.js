// chú bán bánh mì: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP003',ten:'chú bán bánh mì',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#c98a5a',ao=(x,y,z)=>y<27?'#8a5a34':(y%6<3?'#f2ead8':'#d9c7a6');const r=n=>{const s=Math.sin(n*41.6)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.38],[33,6.16],[40,7.59],[44,3.74]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#8a5a34':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a4238',giay:'#3f2f26',rong:2.9});tay(G,{da,ao,vien:'#8a5a34',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.4});
  const k=new K();const B=(cx,cy,cz,rx,ry,rz,c)=>{const vol=rx*ry*rz,den=vol>4000?.55:vol>800?.7:.95,sh=vol>4000?.965:vol>800?.93:.8;for(let x=Math.floor(cx-rx);x<=cx+rx;x++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let z=Math.floor(cz-rz);z<=cz+rz;z++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1&&((d>sh&&r(x*131+y*57+z*17)<den)||r(x*71+y*37+z*91)<.03))S(x,y,z,typeof c==='function'?c(x,y,z):c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
H(-13,13,20,22,7,13,'#a87c50');H(-13,13,22,23,7,13,'#c9972e');
for(let i=0;i<4;i++){const x=-9+i*6;B(x,26,10,2.6,2.4,5.4,'#e8b96a');L(x-1,28,x+1,28,10,'#c98a3a',1);}
L(-13,21,-8,30,8,'#86603a',1);L(13,21,8,30,8,'#86603a',1);
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(12,15,y=>6.8-(y-12)*.6,y=>6.4-(y-12)*.6,(x,y,z)=>z>1&&y<13&&Math.abs(x)<6?undefined:'#f2ead8',5);
toc.cot(11,11,7.4,7,(x,y,z)=>z>3?'#d9c7a6':undefined,2.6);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#241c16'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
