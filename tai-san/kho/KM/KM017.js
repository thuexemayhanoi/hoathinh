// ghế gãy luật sư: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM017',ten:'ghế gãy luật sư',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>y<26?'#28405a':(x+y+90)%9===0?'#28405a':'#33506e';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.4],[40,6.5],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#2b3340':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#2b3340',giay:'#3a2c22',rong:2.7});tay(G,{da,ao,vien:'#28405a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const x0=new K();x0.hop(-1,1,28,42,5,5,'#b3202a');x0.hop(-2,2,26,29,5,5,'#b3202a');G.add(x0.ra());
  const x1=new K();x1.hop(-10,10,12,15,-8,-4,'#6e4426');for(const dx of[-9,8])x1.hop(dx,dx+1,15,48,-8,-7,'#8a5a34');x1.hop(-9,9,42,48,-8,-7,'#8a5a34');x1.hop(-9,-8,0,12,-7,-6,'#5d3a26');x1.hop(8,9,0,12,-7,-6,'#5d3a26');x1.hop(-4,-2,0,7,4,5,'#5d3a26');G.add(x1.ra());
  const x2=new K();x2.hop(8,15,24,34,4,6,'#7a1f2b');x2.hop(9,14,25,33,6,6,'#f6f1e3');G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a3a2a',5);
  
  const H=nh([0,45.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#4a3a2a'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
