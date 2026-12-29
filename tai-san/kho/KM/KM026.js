// nhân viên tàng hình: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM026',ten:'nhân viên tàng hình',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f0e6da',ao=(x,y,z)=>y<26?'#dde6ea':(x+y+90)%9===0?'#dde6ea':'#eef2f4';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.4],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#e2e8ec':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#e2e8ec',giay:'#d5dde2',rong:2.7});tay(G,{da,ao,vien:'#dde6ea',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();for(let y=4;y<44;y+=4){x0.set(-8,y,0,'#7fb8d8');x0.set(8,y,0,'#7fb8d8');}for(let x=-8;x<=8;x+=4)x0.set(x,44,0,'#7fb8d8');G.add(x0.ra({phat:1}));
  const x1=new K();x1.hop(3,6,36,40,5,5,'#ffd23e');x1.hop(4,5,38,39,5,6,'#b3202a');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#b9c9d6',5);
  
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#b9c9d6'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
