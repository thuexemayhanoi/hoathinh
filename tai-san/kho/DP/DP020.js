// khán giả áo đỏ: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP020',ten:'khán giả áo đỏ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa76',ao=(x,y,z)=>y>36?'#ffffff':(x+90)%8===0?'#a31e1e':'#d92b2b';const r=n=>{const s=Math.sin(n*63.9)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.97],[33,5.77],[40,7.11],[44,3.50]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f3a5c',giay:'#e8e2d4',rong:2.7});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:8.5,day:2.2});
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
L(12,26,17,48,5,'#8a5a34',1);H(17,31,42,54,4,5,(x,y)=>(x+90)%5===0?'#ffffff':'#d92b2b');
S(0,33,6,'#ffffff');H(-4,4,31,35,5,6,'#ffd166');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1e1812',5);
toc.cot(12,13,7.2,6.8,(x,y,z)=>z>2?'#d92b2b':undefined,3);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1812'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
