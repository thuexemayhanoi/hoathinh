// Bo ao so mi xanh nhat, kinh, cap da, hop qua: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM094',ten:'bố',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+90)%4<2?'#ffffff':'#bcd8f0';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.6],[32,6.8],[40,7.4],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a4a52',giay:'#3a2a1e',rong:2.7});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.2});
  const e=new K();e.hop(-1,1,36,43,5,5,'#2f5d8a');e.hop(-2,2,30,36,5,5,'#2f5d8a');e.hop(9,17,8,24,2,7,'#6b4423');e.hop(12,14,24,27,4,5,'#8a5a34');e.hop(-14,-9,22,34,5,6,'#c93a2a');e.hop(-12,-11,22,36,6,6,'#f2c14e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.hop(-7,-6,7,11,-4,3,'#5a5a5a').hop(6,7,7,11,-4,3,'#5a5a5a').hop(-6,6,7,10,-7,-6,'#5a5a5a');
  const e2=new K();e2.hop(-6,-1,12,12,7,7,'#333333');e2.hop(-6,-1,9,9,7,7,'#333333');e2.hop(-6,-6,9,12,7,7,'#333333');e2.hop(-1,-1,9,12,7,7,'#333333');e2.hop(1,6,12,12,7,7,'#333333');e2.hop(1,6,9,9,7,7,'#333333');e2.hop(1,1,9,12,7,7,'#333333');e2.hop(6,6,9,12,7,7,'#333333');e2.hop(-1,1,11,11,7,7,'#333333');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#5a5a5a'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
