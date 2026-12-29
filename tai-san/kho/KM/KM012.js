// ác nhân mắc nợ Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM012',ten:'ác nhân mắc nợ',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,43,y=>noi(y,[[22,6.2],[33,6.0],[39,7.1000000000000005],[43,3.4]]),y=>noi(y,[[22,3.9],[39,3.8],[43,2.9]]),(x,y,z)=>y<25?'#2c2c34':((x,y,z)=>(x+y+90)%7===0?'#f2c67a':'#5e3a2e')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.9-(y-17)*.06,y=>4.6-(y-17)*.08,'#3a241c',4);G.add(va.ra());
  const co=new K();co.cot(42,46,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#2c2c34',giay:'#1e1e24',rong:2.9});tay(G,{da:'#d9a878',ao:(x,y,z)=>(x+y+90)%7===0?'#f2c67a':'#5e3a2e',vien:'#3a241c',t:o.t||[XUOI(-1),XUOI(1)],vai:8.2,day:2.2});
  const sn=new K();sn.hop(-22,-10,16,34,2,6,'#f4ead2');sn.hop(-20,-12,20,30,7,7,'#c93a2a');G.add(sn.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#1e1a18',5);
  const H=nh([0,45,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#1e1a18'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const kg=new K();kg.hop(-7,7,7,10,6,7,'#151c24');kg.hop(-6,-3,8,9,7,7,'#33404f');kg.hop(3,6,8,9,7,7,'#33404f');H.add(kg.ra());
  return gomTren(G);}};
