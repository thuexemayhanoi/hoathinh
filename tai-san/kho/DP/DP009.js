// cô lao công: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP009',ten:'cô lao công',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa76',ao=(x,y,z)=>y%12<2?'#ffd166':'#2e8b6e';const r=n=>{const s=Math.sin(n*49.5)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.80],[33,5.60],[40,6.90],[44,3.40]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffd166':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#33524a',giay:'#2b2f36',rong:2.6});tay(G,{da,ao,vien:'#ffd166',t:o.t||[XUOI(-1),XUOI(1)],vai:8.0,day:2.1});
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};
L(13,30,19,2,7,'#a87c50',2);
for(let i=0;i<9;i++)L(19,8,15+i*1.1,0,7,'#d9b96a',1);
H(-17,-11,14,24,3,9,'#2e8b6e');H(-17,-11,22,24,3,9,'#ffd166');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,15,y=>6.9-(y-11)*.5,y=>6.5-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#2e8b6e',5);
toc.cot(10,10,7.8,7.4,(x,y,z)=>z>3?'#ffd166':undefined,2.6);
for(const s of[-1,1])toc.hop(s*7-1,s*7+1,4,10,-3,2,'#33241c');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#33241c'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
