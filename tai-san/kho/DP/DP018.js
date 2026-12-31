// anh tập thể dục: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP018',ten:'anh tập thể dục',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d99e6b',ao=(x,y,z)=>y>38?'#f2f4ec':(x+90)%5===0?'#e4572e':'#f28c5c';const r=n=>{const s=Math.sin(n*61.3)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.09],[33,5.88],[40,7.25],[44,3.57]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f3a5c',giay:'#e4572e',rong:2.8});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.3});
  const k=new K();const H=(...a)=>k.hop(...a);
H(-8,8,40,42,4,5,'#ffffff');
for(const s of[-1,1]){k.cot(18,20,2.2,2.2,'#2b2f36',2.6,s*13,5);k.cot(20,26,4.6,4.6,'#454b52',2.8,s*13,5);k.cot(26,28,5.2,5.2,'#6e787e',2.8,s*13,5);}
H(-6,6,24,26,5,6,'#2f3a5c');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#241c16',5);
toc.cot(12,13,7.2,6.8,(x,y,z)=>z>2?'#e4572e':undefined,3);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#241c16'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
