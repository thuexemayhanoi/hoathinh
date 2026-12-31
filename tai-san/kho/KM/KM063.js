// Hang xom nho nguoi ao vang, mu luoi trai, om bong: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM063',ten:'bé hàng xóm',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y%5<2?'#e83a1e':'#f2c14e';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,3.8],[32,5.0],[40,5.6],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#e83a1e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f5d8a',giay:'#ffffff',rong:2.7});tay(G,{da,ao,vien:'#e83a1e',t:o.t||[XUOI(-1),XUOI(1)],vai:6.8,day:1.9});
  const e=new K();e.cot(26,34,5,4,'#e83a1e',2.4,13,5);e.hop(11,15,29,31,9,9,'#ffffff');e.hop(-14,-9,18,30,-2,4,'#2f5d8a');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(5,15,y=>y<13?7.1:13-y+6.6,y=>y<13?6.7:13-y+6.2,(x,y,z)=>z>2&&y<11&&Math.abs(x)<5.4?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const e2=new K();e2.cot(12,15,7,6.6,'#f2c14e',3,0,0);e2.hop(-6,6,11,12,6,9,'#e8a81c');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#2b2523'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;G.scale.setScalar(0.86);return gomTren(G);}};
