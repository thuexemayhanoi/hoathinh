// bác tổ trưởng: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP023',ten:'bác tổ trưởng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8b98a',ao=(x,y,z)=>Math.abs(x)<1.6&&z>2?'#e8e2d4':y>40?'#5a6b52':'#6b7d62';const r=n=>{const s=Math.sin(n*67.8)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.03],[33,5.82],[40,7.18],[44,3.54]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#e8e2d4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a4238',giay:'#3f2f26',rong:2.7});tay(G,{da,ao,vien:'#e8e2d4',t:o.t||[XUOI(-1),XUOI(1)],vai:8.3,day:2.2});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const H=(...a)=>k.hop(...a);
H(9,16,19,31,3,5,'#6b4426');H(10,15,21,29,6,6,'#f7ecd2');for(let i=0;i<4;i++)H(11,14,23+i*2,23+i*2,7,7,'#5a6b52');
H(-4,4,34,38,5,6,'#e4572e');S(0,36,7,'#ffd166');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,14,y=>6.8-(y-10)*.65,y=>6.4-(y-10)*.65,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:(y>12&&Math.abs(x)<4?undefined:'#8a8378'),5);
for(const s of[-1,1])toc.hop(s*3-2,s*3+2,7,10,7,7,'#3a3f44');toc.hop(-1,1,9,9,7,7,'#3a3f44');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#8a8378'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
