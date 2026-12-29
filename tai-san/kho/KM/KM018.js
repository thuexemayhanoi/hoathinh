// thẩm phán: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM018',ten:'thẩm phán',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa7e',ao=(x,y,z)=>y<26?'#171a20':(x+y+90)%9===0?'#171a20':'#22262e';
  const th=new K();th.cot(22,45,y=>noi(y,[[22,6.3],[33,6.0],[41,7.2],[45,3.4]]),y=>noi(y,[[22,3.8],[41,3.7],[45,2.8]]),(x,y,z)=>y<25?'#22262e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(44,48,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#22262e',giay:'#171a20',rong:3.0});tay(G,{da,ao,vien:'#171a20',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.cot(4,26,y=>10.5-y*.16,y=>7-y*.1,'#22262e',3.4);x0.hop(-2,2,30,43,5,5,'#f6f1e3');G.add(x0.ra());
  const x1=new K();x1.hop(11,12,22,34,4,5,'#8a5a34');x1.hop(8,15,34,38,3,6,'#6e4426');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#d8d2c4',5);toc.cot(13,18,3.4,3.4,'#d8d2c4',2.8,0,-4);
  const m0=new K();for(const dx of[-5,2]){m0.hop(dx,dx+3,8,11,6,6,'#22262e');}m0.hop(-2,1,10,10,6,6,'#22262e');
  const H=nh([0,46.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#d8d2c4'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
