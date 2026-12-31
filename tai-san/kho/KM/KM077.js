// Giam khao vest tim cam bang diem 9, may bay quanh dau: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM077',ten:'giám khảo say độ cao',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(x+90)%4<2?'#e8d8f0':'#5a4a7a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.5],[32,6.7],[40,7.3],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e8d8f0':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b2f4a',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#e8d8f0',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.2});
  const e=new K();e.hop(-8,8,26,40,6,6,'#f4ead2');e.hop(-8,8,40,40,7,7,'#8a5a34');e.hop(-8,8,26,26,7,7,'#8a5a34');e.hop(-8,-8,26,40,7,7,'#8a5a34');e.hop(8,8,26,40,7,7,'#8a5a34');e.hop(0,1,38,39,8,8,'#c93a2a');e.hop(-2,-1,36,37,8,8,'#c93a2a');e.hop(2,3,36,37,8,8,'#c93a2a');e.hop(0,1,34,35,8,8,'#c93a2a');e.hop(2,3,34,35,8,8,'#c93a2a');e.hop(2,3,32,33,8,8,'#c93a2a');e.hop(-2,-1,30,31,8,8,'#c93a2a');e.hop(0,1,30,31,8,8,'#c93a2a');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.hop(-7,-6,7,11,-4,3,'#8a8a8a').hop(6,7,7,11,-4,3,'#8a8a8a').hop(-6,6,7,10,-7,-6,'#8a8a8a');
  const e2=new K();e2.hop(-6,-1,12,12,7,7,'#333333');e2.hop(-6,-1,9,9,7,7,'#333333');e2.hop(-6,-6,9,12,7,7,'#333333');e2.hop(-1,-1,9,12,7,7,'#333333');e2.hop(1,6,12,12,7,7,'#333333');e2.hop(1,6,9,9,7,7,'#333333');e2.hop(1,1,9,12,7,7,'#333333');e2.hop(6,6,9,12,7,7,'#333333');e2.hop(-1,1,11,11,7,7,'#333333');e2.cot(17,20,7,3.8500000000000005,'#ffffff',2.4,0,0);e2.cot(20,23,4.34,2.94,'#ffffff',2.4,-2.1,0);e2.cot(20,22,3.5,2.8000000000000003,'#ffffff',2.4,3.15,0);
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#8a8a8a'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
