// Phi cong mu xanh, kinh bay, cau vai vang, vali: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM049',ten:'phi công',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26||y>41?'#1f3a5f':'#e8eef4';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.2],[32,6.4],[40,7.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#1f3a5f':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#1f3a5f',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#1f3a5f',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.2});
  const e=new K();e.hop(-1,1,36,43,5,5,'#1f3a5f');e.hop(-2,2,30,36,5,5,'#1f3a5f');e.hop(-6,-3,38,40,5,5,'#f2c14e');e.hop(3,6,38,40,5,5,'#f2c14e');e.hop(9,15,14,26,3,7,'#6b4423');e.hop(11,13,26,29,5,5,'#8a5a34');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const e2=new K();e2.cot(12,15,7.2,6.8,'#1f3a5f',3,0,0);e2.hop(-6,6,11,12,6,8,'#16283f');e2.hop(-6,-1,11,11,7,7,'#f2c14e');e2.hop(-6,-1,8,8,7,7,'#f2c14e');e2.hop(-6,-6,8,11,7,7,'#f2c14e');e2.hop(-1,-1,8,11,7,7,'#f2c14e');e2.hop(1,6,11,11,7,7,'#f2c14e');e2.hop(1,6,8,8,7,7,'#f2c14e');e2.hop(1,1,8,11,7,7,'#f2c14e');e2.hop(6,6,8,11,7,7,'#f2c14e');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
