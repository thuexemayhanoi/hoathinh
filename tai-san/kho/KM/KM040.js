// bác sĩ kiệt sức: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM040',ten:'bác sĩ kiệt sức',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26?'#dde8ec':(x+y+90)%9===0?'#dde8ec':'#f2f6f8';
  const th=new K();th.cot(22,34,y=>noi(y,[[22,5.7],[33,5.4],[34,6.2]]),y=>noi(y,[[22,3.8],[34,3.7]]),(x,y,z)=>y<25?'#2e7fa8':ao(x,y,z),4);G.add(th.ra());
  const th2=new K();th2.cot(33,43,y=>noi(y,[[33,6.2],[43,3.4]]),3.4,ao,4,0,3);G.add(th2.ra());
  const co=new K();co.cot(42,46,2.5,2.4,da,4,0,3);G.add(co.ra());
  chan(G,{quan:'#2e7fa8',giay:'#f6f1e3',rong:2.7});tay(G,{da,ao,vien:'#dde8ec',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();for(let i=0;i<7;i++)x0.set(-5+i,42-Math.round(6*(1-((i-3)/3)**2)),5,'#333a45');x0.cot(32,35,2.2,1.2,'#9aa7b1',2.8,4,5);G.add(x0.ra());
  const x1=new K();x1.hop(3,6,36,40,5,5,'#ffd23e');x1.hop(4,5,38,39,5,6,'#b3202a');G.add(x1.ra());
  const h=hop(da);const toc=new K();toc.cot(9,15,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2c22',5);for(const[dx,dz]of[[-6,2],[6,1],[-4,-5],[5,-4],[0,5]])toc.cot(12,16,2,2,'#3a2c22',3,dx,dz);
  const r0=new K();for(const dx of[-4,3])r0.hop(dx,dx+2,6,7,6,6,'#8a7a8e');
  const H=nh([0,44.6,3.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#3a2c22'}),h.ra(),toc.ra(),r0.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
