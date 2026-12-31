// anh công an phường: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP010',ten:'anh công an phường',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#e8b98a',ao=(x,y,z)=>y>40?'#2a4a6b':Math.abs(x)<1.4&&z>2?'#1d3852':'#33597e';const r=n=>{const s=Math.sin(n*50.8)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.15],[33,5.94],[40,7.31],[44,3.60]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#ffd166':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#26364a',giay:'#1c2226',rong:2.8});tay(G,{da,ao,vien:'#ffd166',t:o.t||[XUOI(-1),XUOI(1)],vai:8.7,day:2.3});
  const k=new K();const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const H=(...a)=>k.hop(...a);
H(-8,8,24,26,4,6,'#1c2a3a');S(0,25,7,'#ffd166');D(-5,36,1.8,6,'#ffd166',1);
H(10,14,20,28,3,6,'#2b2f36');S(12,26,7,'#e4572e');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(11,15,y=>7.1-(y-11)*.5,y=>6.7-(y-11)*.5,(x,y,z)=>z>1&&y<12&&Math.abs(x)<6?undefined:'#26364a',5);
toc.cot(10,10,8,7.6,(x,y,z)=>z>3?'#1c2a3a':undefined,2.6);S(0,13,7,'#ffd166');
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1812'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
