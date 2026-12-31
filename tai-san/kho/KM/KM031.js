// phái Im Lặng: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM031',ten:'phái Im Lặng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26?'#4a5058':(x+y+90)%9===0?'#4a5058':'#5d6470';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.4],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#3d434c':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#3d434c',giay:'#2b2f36',rong:2.7});tay(G,{da,ao,vien:'#4a5058',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.cot(24,27,6.6,4.6,'#22262e',4);x0.hop(-2,2,24,27,4,5,'#ffd23e');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a5058',5);toc.cot(4,10,7.6,7.2,(x,y,z)=>z>2&&y<10?undefined:'#4a5058',4);toc.hop(-7,7,0,5,-8,-6,'#4a5058');
  const m0=new K();m0.hop(-4,4,2,5,6,6,'#d8c9a8');m0.hop(-4,4,3,3,6,7,'#b3202a');
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#4a5058'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
