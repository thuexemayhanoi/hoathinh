// bệnh nhân nhấc giường: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM041',ten:'bệnh nhân nhấc giường',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9c9a8',ao=(x,y,z)=>(y%5<2)?'#e8f4f8':'#bfe0ea';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.5],[33,6.2],[40,7.4],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#8fc3d4':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#8fc3d4',giay:'#e8f4f8',rong:3.1});tay(G,{da,ao,vien:'#e8f4f8',t:o.t||[XUOI(-1),XUOI(1)],vai:9.0,day:2.6});
  const x0=new K();x0.hop(-20,20,54,55,-8,8,'#e8f4f8');x0.hop(-20,20,52,54,8,8,'#d8ecf4');x0.hop(-20,20,55,56,-8,8,'#bfe0ea');x0.hop(-20,-18,40,62,-8,-6,'#9aa7b1');x0.hop(18,20,40,58,-8,-6,'#9aa7b1');for(const dx of[-18,16])x0.hop(dx,dx+2,52,54,6,8,'#333a45');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);for(const[dx,dz]of[[-6,2],[6,1],[-4,-5],[5,-4],[0,5]])toc.cot(12,16,2,2,'#22201e',3,dx,dz);
  const m0=new K();m0.cot(11,14,7.1,6.7,(x,y,z)=>(x+y)%3===0?'#e8dcc4':'#f6f1e3',4);
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra(),m0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
