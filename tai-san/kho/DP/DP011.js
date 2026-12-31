// bác sĩ trẻ: người lớn, trang phục kín đáo, đồ nghề riêng nhận diện.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'DP011',ten:'bác sĩ trẻ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),da='#f0c297',ao=(x,y,z)=>Math.abs(x)<2.4&&z>2?'#7fc8bc':y>41?'#e8e2d4':'#f7f4ec';const r=n=>{const s=Math.sin(n*52.1)*43758.5;return s-Math.floor(s);};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.68],[33,5.49],[40,6.76],[44,3.33]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),(x,y,z)=>y<25?'#7fc8bc':ao(x,y,z),4);G.add(th.ra());
  const co=new K();co.cot(43,47,2.5,2.4,da,4);G.add(co.ra());
  chan(G,{quan:'#4a6b7a',giay:'#e8e2d4',rong:2.6});tay(G,{da,ao,vien:'#7fc8bc',t:o.t||[XUOI(-1),XUOI(1)],vai:8.3,day:2.1});
  const k=new K();const D=(cx,cy,rr,z,c,th=1)=>{for(let x=-Math.ceil(rr);x<=rr;x++)for(let y=-Math.ceil(rr);y<=rr;y++)if(x*x+y*y<=rr*rr)for(let d=0;d<th;d++)S(cx+x,cy+y,z+d,c);};const H=(...a)=>k.hop(...a);const S=(x,y,z,c)=>k.set(Math.round(x),Math.round(y),Math.round(z),c);
for(let i=0;i<=10;i++){const a=i/10*3.1416;S(Math.round(Math.cos(a)*5),40-Math.round(Math.sin(a)*7),6,'#3a4a55');}
D(0,32,2.6,7,'#c8ccd2',1);D(0,32,1.4,8,'#5a6b78',1);
H(9,15,20,29,3,5,'#7fc8bc');H(10,14,22,27,6,6,'#ffffff');S(12,25,7,'#e4572e');
  G.add(k.ra());
  const h=hop(da),toc=new K();
toc.cot(10,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  const Hd=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());G.add(Hd);G.userData.khop.dau=Hd;return gomTren(G);}};
