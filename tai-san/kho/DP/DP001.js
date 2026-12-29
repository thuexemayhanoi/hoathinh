// bác xe ôm: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP001',ten:'bác xe ôm',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#d99e6b',ao=(x,y,z)=>y>39?'#e8a13a':(x+90)%6===0?'#2a6f8e':'#3588a8';const r=n=>{const s=Math.sin(n*39.0)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.03],[33,5.82],[40,7.18],[44,3.54]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#e8a13a':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#3b4152',giay:'#2b2f36',rong:2.8});tay(G,{da,ao,vien:'#e8a13a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.3});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const R=(cx,cy,rr,z,c,th=1)=>{for(let a=0;a<6.283;a+=.9/Math.max(rr,1))for(let d=0;d<th;d++)S(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,z+d,c);};const H=(...a)=>k.hop(...a);
H(-7,7,26,27,5,6,'#c8ccd2');S(0,27,7,'#e8a13a');
for(let i=0;i<4;i++)S(11,22-i*2,4,'#c9972e');R(11,24,2.2,4,'#8a93a0',1);
H(-14,-9,18,27,2,7,'#5a3a26');H(-14,-9,25,27,7,8,'#c9972e');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,14,y=>6.9-(y-11)*.5,y=>6.5-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#e8a13a',5);
toc.cot(10,10,7.6,7.2,(x,y,z)=>z>4?'#c9822e':undefined,2.6);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
