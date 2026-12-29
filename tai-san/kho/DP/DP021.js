// khán giả áo xanh: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP021',ten:'khán giả áo xanh',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f0c297',ao=(x,y,z)=>y>36?'#ffd166':(y%6<3?'#2a7fbf':'#3588c9');const r=n=>{const s=Math.sin(n*65.2)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.51],[33,5.32],[40,6.55],[44,3.23]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffd166':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3a4a5c',giay:'#e8e2d4',rong:2.5});tay(G,{da,ao,vien:'#ffd166',t:o.t||[XUOI(-1),XUOI(1)],vai:7.9,day:2.0});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const H=(...a)=>k.hop(...a);
for(let i=0;i<5;i++)H(10+i,13+i,26+i*4,29+i*4,5,6,i%2?'#ffd166':'#2a7fbf');
H(-15,-10,20,29,3,6,'#ffd166');S(-12,25,7,'#2a7fbf');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(9,15,y=>y<13?7:13-y+6.5,y=>y<13?6.6:13-y+6.1,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#4a2a1c',5);
for(let i=0;i<13;i++)toc.hop(-8,-6,11-i,12-i,-4-Math.round(i*.25),-2-Math.round(i*.25),'#4a2a1c');S(-7,12,4,'#ffd166');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:0,mauMay:'#4a2a1c'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
