// quan đại thần: người lớn, trang phục kín đáo, dáng và đạo cụ riêng theo tên món.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM003',ten:'quan đại thần',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(y%5<2)?'#c9962e':'#7a1f2b';
  const th=new K();th.cot(22,45,y=>noi(y,[[22,6.3],[33,6.0],[41,7.2],[45,3.4]]),y=>noi(y,[[22,3.8],[41,3.7],[45,2.8]]),(x,y,z)=>y<25?'#4a2a3d':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(44,48,2.5,2.4,da,4,0,0);G.add(co.ra());
  chan(G,{quan:'#4a2a3d',giay:'#2b1d16',rong:3.0});tay(G,{da,ao,vien:'#c9962e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.2});
  const x0=new K();for(let i=0;i<9;i++)x0.hop(-6+i,-4+i,40-i*2,41-i*2,4,5,'#ffd23e');x0.hop(-7,7,25,27,-4,5,'#c9962e');G.add(x0.ra());
  const h=hop(da);const toc=new K();toc.cot(9,14,y=>y<13?6.9:Math.max(2.2,13-y+6.4),y=>y<13?6.5:Math.max(2,13-y+6),(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2c22',5);toc.cot(13,18,3.4,3.4,'#3a2c22',2.8,0,-4);
  const m0=new K();m0.hop(-9,9,13,15,-2,2,'#2b1d16');m0.hop(-8,-6,15,20,-1,1,'#2b1d16');m0.hop(6,8,15,20,-1,1,'#2b1d16');m0.cot(12,15,7,6.6,'#3a2c22',2.6);
  const r1=new K();r1.cot(-9,4,y=>3.4-Math.abs(y)*.12,2.6,'#d8d2c4',3,0,4);
  const H=nh([0,46.6,0.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#3a2c22'}),h.ra(),toc.ra(),m0.ra(),r1.ra());G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
