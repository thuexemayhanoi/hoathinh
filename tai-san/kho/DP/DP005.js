// chị văn phòng: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP005',ten:'chị văn phòng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f2c9a4',ao=(x,y,z)=>Math.abs(x)<2&&z>2?'#f7f2e8':y>40?'#4a3a5c':'#5f4a75';const r=n=>{const s=Math.sin(n*44.2)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.51],[33,5.32],[40,6.55],[44,3.23]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#f7f2e8':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#33304a',giay:'#2b2438',rong:2.5});tay(G,{da,ao,vien:'#f7f2e8',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const H=(...a)=>k.hop(...a);
H(9,16,18,30,3,5,'#8a3b4a');H(10,15,20,28,6,6,'#f7ecd2');for(let i=0;i<4;i++)H(11,14,22+i*2,22+i*2,7,7,'#8a93a0');
H(-15,-10,24,32,2,6,'#2b2f36');S(-12,29,7,'#bfe3f2');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(8,15,y=>y<13?7:13-y+6.5,y=>y<13?6.6:13-y+6.1,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#3a2a20',5);
for(const s of[-1,1])toc.hop(s*7-1,s*7+1,2,10,-4,3,'#3a2a20');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#3a2a20'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
