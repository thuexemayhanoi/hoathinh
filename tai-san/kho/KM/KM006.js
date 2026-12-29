// trọng tài: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM006',ten:'trọng tài',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(y%5<2)?'#22262e':'#f6f1e3';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.4],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#22262e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#22262e',giay:'#f6f1e3',rong:2.7});tay(G,{da,ao,vien:'#22262e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(-1,1,34,42,5,5,'#e8452c');x0.cot(31,34,1.8,1.4,'#cfd8dc',3,0,5);G.add(x0.ra());
  const x1=new K();x1.hop(9,13,38,46,4,5,'#e8452c');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);
  
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
