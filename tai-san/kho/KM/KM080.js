// chủ tịch hội phù thủy Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM080',ten:'chủ tịch hội phù thủy',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,45,y=>noi(y,[[22,6.2],[33,6.0],[41,7.1000000000000005],[45,3.4]]),y=>noi(y,[[22,3.9],[41,3.8],[45,2.9]]),(x,y,z)=>y<25?'#241a3a':((x,y,z)=>(x*5+y*3+90)%17===0?'#7fe8d8':'#2c2450')(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.9-(y-17)*.06,y=>4.6-(y-17)*.08,'#f2c67a',4);G.add(va.ra());
  const co=new K();co.cot(44,48,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#241a3a',giay:'#1a1228',rong:2.9});tay(G,{da:'#d9a878',ao:(x,y,z)=>(x*5+y*3+90)%17===0?'#7fe8d8':'#2c2450',vien:'#f2c67a',t:o.t||[XUOI(-1),XUOI(1)],vai:8.6,day:2.3});
  const gp=new K();gp.cot(0,52,1.8,1.8,'#5a3a6e',3,13,4);gp.cot(52,59,4.2,4.2,'#7fe8d8',2.8,13,4);gp.cot(59,62,2.2,2.2,'#ffd23a',2.6,13,4);G.add(gp.ra());
  const hh=new K();hh.cot(34,40,3.8,1.6,'#ffd23a',2.8,-5,5);G.add(hh.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#e0e0e0',5);
  toc.hop(-7,7,-16,9,-8,-5,(x,y)=>(x+90)%4===0?'#e0e0e0':'#e0e0e0');toc.hop(-8,-6,-10,8,-3,3,'#e0e0e0');toc.hop(6,8,-10,8,-3,3,'#e0e0e0');
  const H=nh([0,47,.2],nguQuan({cx:o.cx||'cuoi',nam:1,mauMay:'#e0e0e0'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  const rau=new K();rau.cot(-14,3,y=>5.4-Math.max(0,-y)*.22,4.4,(x,y,z)=>z>1?'#e8e8e8':undefined,4,0,2);H.add(rau.ra());
  return gomTren(G);}};
