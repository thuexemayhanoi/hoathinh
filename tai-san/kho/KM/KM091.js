import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM091',ten:'ba đồng nghiệp',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();
  const nguoi=(dx,da,ao,quan,giay,nam,tocMau,bui,kinh)=>{
   const P=new THREE.Group();
   const th=new K();th.cot(22,44,y=>noi(y,[[22,5.7],[33,5.5],[40,6.8],[44,3.4]]),y=>noi(y,[[22,3.8],[40,3.7],[44,2.8]]),ao,4);
   th.hop(3,5,33,36,4,4,'#f6f1e2');th.set(4,35,5,'#159a97');P.add(th.ra());
   const co=new K();co.cot(43,47,2.5,2.4,da,4);P.add(co.ra());
   chan(P,{quan,giay,rong:2.6});tay(P,{da,ao,vien:quan,t:o.t||[XUOI(-1),XUOI(1)],vai:8,day:2.1});
   const h=hop(da),toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:tocMau,5);
   if(bui)toc.cot(14,18,3.4,3.2,tocMau,3,0,-3);
   if(kinh)for(let i=-5;i<=5;i++)toc.set(i,8,6,'#23262f');
   const H=nh([0,45.6,.2],nguQuan({cx:o.cx||'cuoi',nam,mauMay:'#2b2523'}),h.ra(),toc.ra());P.add(H);P.userData.khop.dau=H;
   P.position.copy(nh([dx,0,0]).position);G.add(P);if(dx===0)G.userData.khop=P.userData.khop;};
  nguoi(-23,'#e9b98f',(x,y,z)=>z>2&&Math.abs(x)<2?'#2f6b8a':(x+y+90)%5===0?'#d8e6ee':'#f1ece0','#3b4152','#2b2f36',1,'#2b2523',0,1);
  nguoi(0,'#eec39c',(x,y,z)=>y<25?'#7a4a5e':(x*2+y+90)%6===0?'#c96b8a':'#e08ca8','#5d4a5e','#4a3626',0,'#3a2f2a',1,0);
  nguoi(23,'#d9a06b',(x,y,z)=>y<25?'#2f4a44':(x+y+90)%4===0?'#3d7a6b':'#2f6b5e','#333a40','#23262f',1,'#8a857c',0,0);
  return gomTren(G);}};
