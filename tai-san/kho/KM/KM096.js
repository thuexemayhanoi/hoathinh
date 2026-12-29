// Ong tho sua mu xanh, dai dung cu, co le, thung do nghe: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM096',ten:'ông thợ sửa',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#f2c14e':'#4a7ab5';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[32,6.9],[40,7.5],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#f2c14e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f4a6b',giay:'#333333',rong:2.7});tay(G,{da,ao,vien:'#f2c14e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.6});
  const e=new K();e.hop(-6,6,24,30,5,5,'#6b4423');e.hop(-4,-3,30,34,6,6,'#c8d0d4');e.hop(-1,0,30,34,6,6,'#c8d0d4');e.hop(2,3,30,34,6,6,'#c8d0d4');e.hop(10,12,23,25,6,6,'#8d99a5');e.hop(10,12,24,26,6,6,'#8d99a5');e.hop(11,13,25,27,6,6,'#8d99a5');e.hop(11,13,26,28,6,6,'#8d99a5');e.hop(12,14,27,29,6,6,'#8d99a5');e.hop(12,14,28,30,6,6,'#8d99a5');e.hop(13,15,29,31,6,6,'#8d99a5');e.hop(13,15,30,32,6,6,'#8d99a5');e.hop(13,15,31,33,6,6,'#8d99a5');e.hop(14,16,32,34,6,6,'#8d99a5');e.hop(14,16,33,35,6,6,'#8d99a5');e.hop(15,17,34,36,6,6,'#8d99a5');e.hop(15,17,35,37,6,6,'#8d99a5');e.hop(17,17,35,35,6,6,'#aab4bb');e.hop(15,19,36,36,6,6,'#aab4bb');e.hop(15,15,37,37,6,6,'#aab4bb');e.hop(19,19,37,37,6,6,'#aab4bb');e.hop(14,15,38,38,6,6,'#aab4bb');e.hop(19,20,38,38,6,6,'#aab4bb');e.hop(15,15,39,39,6,6,'#aab4bb');e.hop(19,19,39,39,6,6,'#aab4bb');e.hop(15,19,40,40,6,6,'#aab4bb');e.hop(17,17,41,41,6,6,'#aab4bb');e.hop(-16,-10,0,14,0,6,'#c93a2a');e.hop(-14,-12,14,17,3,3,'#8a1820');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.hop(-7,-6,7,11,-4,3,'#8a8a8a').hop(6,7,7,11,-4,3,'#8a8a8a').hop(-6,6,7,10,-7,-6,'#8a8a8a');
  const e2=new K();e2.cot(12,15,7,6.6,'#2f5d8a',3,0,0);e2.hop(-6,6,11,12,6,9,'#1f3a5f');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#8a8a8a'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
