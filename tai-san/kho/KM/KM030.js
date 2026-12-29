// huấn luyện viên lười: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM030',ten:'huấn luyện viên lười',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#c93a2a':(x+y+90)%9===0?'#c93a2a':'#e8452c';
  const th=new K();th.cot(22,34,y=>noi(y,[[22,7.6],[33,7.2],[34,8.3]]),y=>noi(y,[[22,3.8],[34,3.7]]),(x,y,z)=>y<25?'#2b3340':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(33,43,y=>noi(y,[[33,8.3],[43,3.4]]),3.4,ao,4,0,2);G.add(th2.ra());
  const co=new K();co.cot(42,46,2.5,2.4,da,4,0,2);G.add(co.ra());
  chan(G,{quan:'#2b3340',giay:'#f6f1e3',rong:3.6});tay(G,{da,ao,vien:'#c93a2a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.2});
  const x0=new K();x0.hop(-1,1,34,42,5,5,'#e8452c');x0.cot(31,34,1.8,1.4,'#cfd8dc',3,0,5);G.add(x0.ra());
  const x1=new K();x1.cot(41,45,6.4,5,'#f6f1e3',3.6);x1.hop(-6,-3,30,42,4,5,'#e8e0c8');x1.hop(3,6,32,42,4,5,'#e8e0c8');G.add(x1.ra());
  const x2=new K();x2.cot(26,38,y=>7.6-Math.abs(y-32)*.18,y=>6-Math.abs(y-32)*.15,'#e8452c',3,0,1);G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22262e',5);const mu=new K();mu.cot(12,16,y=>7.4-(y-12)*.5,y=>7-(y-12)*.5,'#22262e',2.6);mu.hop(-6,6,11,12,-13,-5,'#22262e');
  
  const H=nh([0,44.6,2.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22262e'}),h.ra(),toc.ra(),mu.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
