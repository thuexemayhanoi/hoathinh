// sếp nhấc nhà: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM028',ten:'sếp nhấc nhà',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d9a878',ao=(x,y,z)=>y<26?'#3a2149':(x+y+90)%9===0?'#3a2149':'#4a2a5e';
  const th=new K();th.cot(22,45,y=>noi(y,[[22,7.1],[33,6.8],[41,8.2],[45,3.4]]),y=>noi(y,[[22,3.8],[41,3.7],[45,2.8]]),(x,y,z)=>y<25?'#2b2333':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(44,48,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#2b2333',giay:'#1c1624',rong:3.4});tay(G,{da,ao,vien:'#3a2149',t:o.t||[XUOI(-1),XUOI(1)],vai:9.6,day:2.9});
  const x0=new K();x0.hop(-1,1,28,42,5,5,'#ffd23e');x0.hop(-2,2,26,29,5,5,'#ffd23e');G.add(x0.ra());
  const x1=new K();x1.hop(-16,16,57,69,10,10,(x,y)=>y>64?'#f2dfae':'#e8c9a0');x1.hop(-16,16,57,69,-10,-10,'#e8c9a0');x1.hop(-16,-16,57,69,-10,10,'#e0bc92');x1.hop(16,16,57,69,-10,10,'#e0bc92');x1.hop(-19,19,69,71,-12,12,'#b3202a');x1.hop(-14,14,71,73,-9,9,'#a8261f');for(const dx of[-10,6])x1.hop(dx,dx+5,61,67,10,10,'#bfe3f2');x1.hop(-3,3,57,66,10,10,'#6e4426');G.add(x1.ra());
  const x2=new K();for(const dx of[-11,11])x2.cot(34,44,3.6,3.4,'#d9a878',2.8,dx,0);G.add(x2.ra());
  const h=hop(da);const toc=new K();toc.cot(9,13,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#22201e',5);
  
  const H=nh([0,46.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#22201e'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
