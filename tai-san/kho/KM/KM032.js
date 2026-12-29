// phái Đi Lùi: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM032',ten:'phái Đi Lùi',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>(y%5<2)?'#f6f1e3':'#2e6f6a';
  const th=new K();th.cot(22,35,y=>noi(y,[[22,5.7],[33,5.4],[35,6.2]]),y=>noi(y,[[22,3.8],[35,3.7]]),(x,y,z)=>y<25?'#2e4a42':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(34,44,y=>noi(y,[[34,6.2],[44,3.4]]),3.4,ao,4,0,-3);G.add(th2.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,-3);G.add(co.ra());
  chan(G,{quan:'#2e4a42',giay:'#3a2c22',rong:2.7});tay(G,{da,ao,vien:'#f6f1e3',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(-14,14,40,42,-7,-6,'#ffd23e');x0.hop(-18,-14,38,44,-7,-6,'#ffd23e');G.add(x0.ra());
  const x1=new K();x1.cot(24,27,6.6,4.6,'#22262e',4);x1.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);toc.cot(13,18,3.4,3.4,'#22201e',2.8,0,-4);
  
  const H=nh([0,45.6,-2.8],nguQuan({cx:o.cx||'cuoi',mauMay:'#22201e'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
