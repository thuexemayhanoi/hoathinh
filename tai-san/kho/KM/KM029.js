// anh kế toán: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM029',ten:'anh kế toán',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>((x+90)%4<2)!==((y)%4<2)?'#8fc3d4':'#bfe0ea';
  const th=new K();th.cot(22,43,y=>noi(y,[[22,5.2],[33,5.0],[39,6.0],[43,3.4]]),y=>noi(y,[[22,3.8],[39,3.7],[43,2.8]]),(x,y,z)=>y<25?'#3a4450':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(42,46,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#3a4450',giay:'#2b2118',rong:2.5});tay(G,{da,ao,vien:'#8fc3d4',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(8,14,26,34,4,5,'#333a45');x0.hop(9,13,31,33,5,5,'#bfe8c8');for(let i=0;i<3;i++)x0.hop(9+i*2,10+i*2,27,29,5,5,'#f6f1e3');G.add(x0.ra());
  const x1=new K();x1.hop(-1,1,28,42,5,5,'#33506e');x1.hop(-2,2,26,29,5,5,'#33506e');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);
  const m0=new K();for(const dx of[-5,2]){m0.hop(dx,dx+3,8,11,6,6,'#22262e');}m0.hop(-2,1,10,10,6,6,'#22262e');
  const H=nh([0,44.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
