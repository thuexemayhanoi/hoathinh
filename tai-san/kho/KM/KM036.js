// hiệu trưởng kẻ ác: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM036',ten:'hiệu trưởng kẻ ác',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#1f1526':(x+y+90)%9===0?'#1f1526':'#2b1d33';
  const th=new K();th.cot(22,46,y=>noi(y,[[22,6.1],[33,5.8],[42,7.0],[46,3.4]]),y=>noi(y,[[22,3.8],[42,3.7],[46,2.8]]),(x,y,z)=>y<25?'#241a2e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(45,49,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#241a2e',giay:'#171020',rong:2.9});tay(G,{da,ao,vien:'#1f1526',t:o.t||[XUOI(-1),XUOI(1)],vai:8.8,day:2.2});
  const x0=new K();x0.hop(-9,9,6,44,-7,-6,(x,y)=>(x+90)%4===0?'#3d2f5c':'#5d4a9e');x0.hop(-7,7,42,46,-6,5,'#7a5fd0');G.add(x0.ra());
  const x1=new K();x1.hop(12,13,0,34,4,5,'#5d3a26');x1.hop(9,13,34,36,4,5,'#c9962e');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,13,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#17131c',5);
  const m0=new K();for(const dx of[-5,2]){m0.hop(dx,dx+3,8,11,6,6,'#22262e');}m0.hop(-5,5,9,10,6,7,'#12141a');m0.hop(-2,1,10,10,6,6,'#22262e');
  const H=nh([0,47.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#17131c'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
