// thợ xây: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP008',ten:'thợ xây',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#c98a5a',ao=(x,y,z)=>y%11<2?'#c8ccd2':(x+90)%6===0?'#d97b2e':'#e8a13a';const r=n=>{const s=Math.sin(n*48.2)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.50],[33,6.27],[40,7.73],[44,3.81]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#c8ccd2':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a5560',giay:'#33291f',rong:3.0});tay(G,{da,ao,vien:'#c8ccd2',t:o.t||[XUOI(-1),XUOI(1)],vai:9.0,day:2.5});
  const k=new K();const L=(x0,y0,x1,y1,z,c,th=1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<th;a++)for(let b=0;b<th;b++)S(x+a-(th-1)/2,y+b-(th-1)/2,z,c);}};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-8,8,23,27,4,6,'#5d4028');for(let i=0;i<4;i++)H(-7+i*4,-5+i*4,24,26,7,7,'#8a93a0');
H(10,17,17,24,3,9,'#b5563c');H(11,16,19,22,10,10,'#d97b5c');
L(-12,26,-14,14,4,'#8a5a34',2);H(-16,-12,12,16,3,6,'#6e787e');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,16,y=>7.2-(y-11)*.55,y=>6.8-(y-11)*.55,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#f2c14e',5);
toc.cot(10,10,8.2,7.8,undefined,2.4);toc.cot(10,11,8.2,7.8,(x,y,z)=>Math.abs(x)>5||z<-4?'#d9a82e':undefined,2.4);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#241c16'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
