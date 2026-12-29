// nhân viên nhân đôi: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM027',ten:'nhân viên nhân đôi',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(y%5<2)?'#f6f1e3':'#e86a1e';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.4],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#33506e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#33506e',giay:'#3a2c22',rong:2.7});tay(G,{da,ao,vien:'#f6f1e3',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.cot(22,42,y=>y<33?5.4:6.4,y=>3.6,(x,y,z)=>y%5<2?'#f6f1e3':'#e86a1e',4,17,0);G.add(x0.ra());
  const x1=new K();x1.hop(3,6,36,40,5,5,'#ffd23e');x1.hop(4,5,38,39,5,6,'#b3202a');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);
  const t0=new K();t0.cot(0,13,y=>y<9?6.4:6.4-(y-9)*.8,y=>y<9?6:6-(y-9)*.7,(x,y,z)=>z>1&&y<8&&Math.abs(x)<5?undefined:'#e9b98f',4,17,-1);t0.cot(9,14,y=>y<13?6.9:6.4,y=>y<13?6.5:6,'#22201e',5,17,-1);
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra(),t0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
