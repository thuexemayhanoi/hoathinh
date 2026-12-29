// sinh viên tình nguyện: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP012',ten:'sinh viên tình nguyện',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f2c9a4',ao=(x,y,z)=>y%13<2?'#c8ccd2':'#2a7fbf';const r=n=>{const s=Math.sin(n*53.4)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.51],[33,5.32],[40,6.55],[44,3.23]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffffff':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f3a5c',giay:'#e8e2d4',rong:2.5});tay(G,{da,ao,vien:'#ffffff',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(9,16,19,31,3,5,'#a87c50');H(10,15,21,29,6,6,'#ffffff');for(let i=0;i<4;i++)H(11,14,23+i*2,23+i*2,7,7,'#8a93a0');
S(0,37,6,'#ffffff');H(-3,3,35,39,5,6,'#2a7fbf');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#241c16',5);
for(let i=0;i<12;i++)toc.hop(6,8,10-i,11-i,-4-Math.round(i*.3),-2-Math.round(i*.3),'#241c16');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#241c16'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
