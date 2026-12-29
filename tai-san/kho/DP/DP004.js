// anh giao hàng: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP004',ten:'anh giao hàng',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e0aa76',ao=(x,y,z)=>y>37?'#1d7874':(x+90)%7===0?'#14756a':'#2a9d8f';const r=n=>{const s=Math.sin(n*42.9)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.80],[33,5.60],[40,6.90],[44,3.40]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffd166':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#2f3a44',giay:'#23262f',rong:2.7});tay(G,{da,ao,vien:'#ffd166',t:o.t||[XUOI(-1),XUOI(1)],vai:8.4,day:2.2});
  const k=new K();const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
H(-11,11,16,34,-11,-7,'#c98a4a');H(-11,11,24,26,-12,-12,'#a87c50');H(-3,3,28,32,-12,-12,'#f7ecd2');
H(9,15,20,27,4,9,'#3588a8');S(12,24,10,'#ffffff');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,15,y=>6.9-(y-11)*.45,y=>6.5-(y-11)*.45,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#1d7874',5);
toc.cot(10,10,7.8,7.4,(x,y,z)=>z>3?'#ffd166':undefined,2.6);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
