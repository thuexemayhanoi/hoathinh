// lính địch: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM005',ten:'lính địch',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>((x+90)%4<2)!==((y)%4<2)?'#39424f':'#4a5568';
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.5],[33,5.2],[39,6.2],[43,3.4]]),y=>noi(y,[[22,3.8],[39,3.7],[43,2.8]]),(x,y,z)=>y<25?'#39424f':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(42,46,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#39424f',giay:'#22262e',rong:2.6});tay(G,{da,ao,vien:'#39424f',t:o.t||[XUOI(-1),XUOI(1)],vai:8.0,day:2.2});
  const x0=new K();x0.hop(12,13,2,58,2,3,'#8a5a34');x0.cot(58,66,1.8,1.2,'#cfd8dc',3,12,2);G.add(x0.ra());
  const x1=new K();x1.cot(24,27,6.6,4.6,'#5d3a26',4);x1.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#39424f',5);const mu=new K();mu.cot(12,16,y=>7.4-(y-12)*.5,y=>7-(y-12)*.5,'#39424f',2.6);mu.hop(-6,6,11,12,5,13,'#39424f');
  
  const H=nh([0,44.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#39424f'}),h.ra(),toc.ra(),mu.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
