// du khách: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP016',ten:'du khách',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f0c297',ao=(x,y,z)=>(x+y+90)%6===0?'#2e8b6e':'#f2a65a';const r=n=>{const s=Math.sin(n*58.7)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.92],[33,5.71],[40,7.04],[44,3.47]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#2e8b6e':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#7a6b52',giay:'#5a4632',rong:2.7});tay(G,{da,ao,vien:'#2e8b6e',t:o.t||[XUOI(-1),XUOI(1)],vai:8.5,day:2.2});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const H=(...a)=>k.hop(...a);
H(-12,12,18,38,-12,-8,'#2e8b6e');H(-12,12,28,30,-13,-13,'#ffd166');H(-8,8,34,38,-13,-13,'#1f6b54');
H(-5,5,28,35,6,9,'#2b2f36');D(0,32,2.8,10,'#bfe3f2',1);S(3,34,10,'#ffd166');
H(-16,-12,20,30,2,6,'#3588a8');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,14,y=>7-(y-11)*.5,y=>6.6-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#e3c98f',5);
toc.cot(10,10,10.5,9.8,(x,y,z)=>(Math.round(Math.hypot(x,z))%3===0)?'#c9a86a':'#e3c98f',2.2);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#6b4a2f'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
