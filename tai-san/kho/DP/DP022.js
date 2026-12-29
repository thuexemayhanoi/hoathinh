// khán giả cầm loa: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP022',ten:'khán giả cầm loa',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d99e6b',ao=(x,y,z)=>(x+y+90)%5===0?'#f2c14e':'#2e7d46';const r=n=>{const s=Math.sin(n*66.5)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.15],[33,5.94],[40,7.31],[44,3.60]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f2c14e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#33304a',giay:'#2b2f36',rong:2.8});tay(G,{da,ao,vien:'#f2c14e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.7,day:2.3});
  const k=new K();const H=(...a)=>k.hop(...a);
for(let y=26;y<40;y++){const rr=2.6+(y-26)*.62;k.cot(y,y,rr,rr*.82,(x,yy,z)=>yy>36?'#f2c14e':'#e4572e',2.6,13,7);}
k.cot(40,41,11.4,9.4,'#c93a2a',2.6,13,7);H(11,15,20,27,5,9,'#8a1f24');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,15,y=>6.9-(y-11)*.5,y=>6.5-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#2e7d46',5);
toc.cot(10,10,7.8,7.4,(x,y,z)=>z>3?'#f2c14e':undefined,2.6);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
