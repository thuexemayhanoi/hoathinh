// quái vật mất ngủ: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM008',ten:'quái vật mất ngủ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#b8c4a8',ao=(x,y,z)=>y<26?'#382c4a':(x+y+90)%9===0?'#382c4a':'#4a3a5e';
  const th=new K();th.cot(22,45,y=>noi(y,[[22,7.1],[33,6.8],[41,8.2],[45,3.4]]),y=>noi(y,[[22,3.8],[41,3.7],[45,2.8]]),(x,y,z)=>y<25?'#322644':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(44,48,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#322644',giay:'#241c33',rong:3.4});tay(G,{da,ao,vien:'#382c4a',t:o.t||[XUOI(-1),XUOI(1)],vai:9.4,day:2.8});
  const x0=new K();x0.hop(-16,-6,26,40,2,7,'#bfe0ea');x0.hop(-15,-7,28,38,7,7,'#e8f4f8');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,16,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2438',5);for(const dx of[-5,-2,1,4])toc.cot(14,19,1.6,1.6,'#2b2438',3,dx,-1);
  const m0=new K();for(const s of[-1,1]){m0.cot(13,20,1.7,1.7,'#e8dcc4',3,s*6,-1);m0.cot(19,23,1.1,1.1,'#d9c8a8',3,s*7,-1);} 
  const r1=new K();for(const dx of[-4,3])r1.hop(dx,dx+2,6,7,6,6,'#8a7a8e');
  const H=nh([0,46.6,0.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#2b2438'}),h.ra(),toc.ra(),m0.ra(),r1.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
