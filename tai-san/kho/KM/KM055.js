import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM055',ten:'cao thủ bay cao',loai:'nguoi',
 dung(o={}){const G=new THREE.Group(),P=new THREE.Group(),da='#eec39c',ao=(x,y,z)=>y<25?'#159a97':(x+y+90)%6===0?'#dceee8':'#f6f8f4';
  const th=new K();th.cot(22,44,y=>noi(y,[[22,5.6],[33,5.4],[40,6.7],[44,3.3]]),y=>noi(y,[[22,3.7],[40,3.6],[44,2.7]]),ao,4);
  th.hop(-6,6,25,28,-4,4,'#159a97');th.hop(-1,1,16,25,4,4,'#f2621b');P.add(th.ra());
  const co=new K();co.cot(43,47,2.4,2.3,da,4);P.add(co.ra());
  chan(P,{quan:'#eef4f2',giay:'#159a97',rong:2.6});tay(P,{da,ao,vien:'#159a97',t:o.t||[XUOI(-1),XUOI(1)],vai:8,day:2.1});
  const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#2b2523',5);
  toc.cot(14,18,2.8,2.6,'#2b2523',3,0,-2);toc.hop(0,0,18,22,-3,-3,'#f2621b');
  const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#2b2523'}),h.ra(),toc.ra());P.add(H);P.userData.khop.dau=H;
  P.position.copy(nh([0,7,0]).position);G.add(P);G.userData.khop=P.userData.khop;
  const may=new K();for(const[dx,dz,r]of[[-9,0,8],[0,2,10],[10,-1,8],[-4,-5,7],[6,5,6]])
   may.cot(0,10,y=>r-Math.abs(y-5)*.85,y=>(r-1)-Math.abs(y-5)*.8,(x,y,z)=>(x+y+z+90)%5===0?'#c4e4f2':'#ffffff',3,dx,dz);
  for(let i=0;i<12;i++)may.set(-16+i*3,2+(i%3),10,'#a6efe4');
  G.add(may.ra());return gomTren(G);}};
