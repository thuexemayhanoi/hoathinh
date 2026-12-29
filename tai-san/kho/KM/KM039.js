// sát thủ thư viện: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM039',ten:'sát thủ thư viện',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#171a20':(x+y+90)%9===0?'#171a20':'#22262e';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.5],[33,5.2],[40,6.2],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#1c1f26':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#1c1f26',giay:'#12141a',rong:2.6});tay(G,{da,ao,vien:'#171a20',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(-15,-8,24,34,4,6,'#3d2f5c');x0.hop(-14,-9,25,33,6,6,'#e8e0ff');x0.hop(11,12,20,32,4,4,'#cfd8dc');x0.hop(11,12,15,20,4,4,'#22262e');G.add(x0.ra());
  const x1=new K();x1.cot(24,27,6.6,4.6,'#5d3a26',4);x1.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22262e',5);toc.cot(4,10,7.6,7.2,(x,y,z)=>z>2&&y<10?undefined:'#22262e',4);toc.hop(-7,7,0,5,-8,-6,'#22262e');
  const m0=new K();m0.cot(0,7,6.8,6.4,(x,y,z)=>z>1?'#22262e':undefined,4);
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22262e'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
