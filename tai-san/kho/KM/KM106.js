// Chuong mon truoc man hinh giat hinh soc mau lech: nguoi lon, trang phuc kin dao, du khop nhu mau KM.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM106',ten:'chưởng môn giật hình',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e9b98f',ao=(x,y,z)=>(Math.floor((x+90)/3)+Math.floor(y/3))%2?'#2f5d8a':'#cfe0ee';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,4.8],[32,6.0],[40,6.6],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.8]]),(x,y,z)=>y<25?'#2f5d8a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());const rb=new K();rb.cot(1,34,y=>9.2-(34-y)*.16,y=>7.18-(34-y)*.12,(x,y,z)=>(x+y+90)%9===0?'#2f5d8a':'#bcd0e4',3.4);G.add(rb.ra());
  chan(G,{quan:'#3b4a5c',giay:'#222222',rong:2.7});tay(G,{da,ao,vien:'#2f5d8a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const e=new K();e.hop(-17,17,20,56,-10,-9,'#22262e');e.hop(-15,15,23,53,-8,-8,'#2f4a6b');e.hop(-15,15,49,53,-7,-7,'#1f3a5f');e.set(-13,51,-6,'#e83a1e');e.set(-9,51,-6,'#f2c14e');e.set(-5,51,-6,'#f2c14e');e.hop(-14,10,26,29,-7,-7,'#e83a1e');e.hop(-9,6,31,34,-7,-7,'#39d353');e.hop(-14,2,36,39,-7,-7,'#2f9be8');e.hop(-9,10,41,44,-7,-7,'#f2c14e');e.hop(-14,6,46,49,-7,-7,'#e83a1e');if(e.m.size)G.add(e.ra());
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#d8d8d8',5);toc.hop(-7,-6,-16,10,-5,2,'#d8d8d8').hop(6,7,-16,10,-5,2,'#d8d8d8').hop(-6,6,-16,11,-7,-6,'#d8d8d8');
  const e2=new K();e2.hop(-6,-1,12,12,7,7,'#222222');e2.hop(-6,-1,9,9,7,7,'#222222');e2.hop(-6,-6,9,12,7,7,'#222222');e2.hop(-1,-1,9,12,7,7,'#222222');e2.hop(1,6,12,12,7,7,'#222222');e2.hop(1,6,9,9,7,7,'#222222');e2.hop(1,1,9,12,7,7,'#222222');e2.hop(6,6,9,12,7,7,'#222222');e2.hop(-1,1,11,11,7,7,'#222222');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#d8d8d8'}),h.ra(),toc.ra(),e2.m.size?e2.ra():nh(null));G.add(H);G.userData.khop.dau=H;return gomTren(G);}};
