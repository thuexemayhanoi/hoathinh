// ông lão qua cầu: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM037',ten:'ông lão qua cầu',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>y<26?'#655842':(x+y+90)%9===0?'#655842':'#7a6a52';
  const th=new K();th.cot(22,32,y=>noi(y,[[22,5.2],[33,5.0],[32,5.8]]),y=>noi(y,[[22,3.8],[32,3.7]]),(x,y,z)=>y<25?'#5d5040':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(31,41,y=>noi(y,[[31,5.8],[41,3.4]]),3.4,ao,4,0,4);G.add(th2.ra());
  const co=new K();co.cot(40,44,2.5,2.4,da,4,0,4);G.add(co.ra());
  chan(G,{quan:'#5d5040',giay:'#3a2f24',rong:2.5});tay(G,{da,ao,vien:'#655842',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(12,13,0,34,4,5,'#5d3a26');x0.hop(9,13,34,36,4,5,'#c9962e');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(8,11,7,6.6,(x,y,z)=>z>0?undefined:h.co(x,y,z)?undefined:'#d8d2c4',5);
  const r0=new K();r0.cot(-9,4,y=>3.4-Math.abs(y)*.12,2.6,'#e8e2d4',3,0,4);
  const m1=new K();m1.cot(12,13,11,10.4,'#e8cd92',2.4);m1.cot(13,17,y=>6.8-(y-13)*.4,y=>6.4-(y-13)*.4,'#d8b877',2.6);
  const H=nh([0,42.6,4.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#d8d2c4'}),h.ra(),toc.ra(),r0.ra(),m1.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
