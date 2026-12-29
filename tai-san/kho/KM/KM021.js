// chú bảo vệ: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM021',ten:'chú bảo vệ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#245854':(x+y+90)%9===0?'#245854':'#2e6f6a';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.3],[33,6.0],[40,7.2],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#2b3a42':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#2b3a42',giay:'#22262e',rong:3.0});tay(G,{da,ao,vien:'#245854',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(3,6,36,40,5,5,'#ffd23e');x0.hop(4,5,38,39,5,6,'#b3202a');G.add(x0.ra());
  const x1=new K();x1.cot(22,32,2,2,'#333a45',3,12,4);x1.cot(32,35,2.4,2.4,'#ffe9a8',2.8,12,4);G.add(x1.ra());
  const x2=new K();x2.cot(24,27,6.6,4.6,'#5d3a26',4);x2.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#245854',5);const mu=new K();mu.cot(12,16,y=>7.4-(y-12)*.5,y=>7-(y-12)*.5,'#245854',2.6);mu.hop(-6,6,11,12,5,13,'#245854');
  
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#245854'}),h.ra(),toc.ra(),mu.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
