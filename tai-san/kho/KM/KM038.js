// thủ thư 90 tuổi: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM038',ten:'thủ thư 90 tuổi',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9c9a8',ao=(x,y,z)=>y<26?'#5a4872':(x+y+90)%9===0?'#5a4872':'#6e5a7d';
  const th=new K();th.cot(22,32,y=>noi(y,[[22,5.2],[33,5.0],[32,5.8]]),y=>noi(y,[[22,3.8],[32,3.7]]),(x,y,z)=>y<25?'#4a3d5e':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(31,41,y=>noi(y,[[31,5.8],[41,3.4]]),3.4,ao,4,0,3);G.add(th2.ra());
  const co=new K();co.cot(40,44,2.5,2.4,da,4,0,3);G.add(co.ra());
  chan(G,{quan:'#4a3d5e',giay:'#332a42',rong:2.5});tay(G,{da,ao,vien:'#5a4872',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(8,15,24,34,4,6,'#7a1f2b');x0.hop(9,14,25,33,6,6,'#f6f1e3');G.add(x0.ra());
  const x1=new K();x1.cot(36,45,y=>8.6-(y-36)*.3,y=>6.4-(y-36)*.25,'#9a7ab8',3.2);G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#eef0f2',5);toc.cot(13,18,3.4,3.4,'#eef0f2',2.8,0,-4);
  const m0=new K();for(const dx of[-5,2]){m0.hop(dx,dx+3,8,11,6,6,'#22262e');}m0.hop(-2,1,10,10,6,6,'#22262e');
  const H=nh([0,42.6,3.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#eef0f2'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
