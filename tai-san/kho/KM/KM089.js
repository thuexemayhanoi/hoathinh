// cao thủ lửa Nguoi lon, trang phuc kin dao.
import {THREE} from '../../../nhan-vat/kho/loi.js';
import {K,nh,nguQuan,gomTren} from '../../../nhan-vat/kho/khoi.js';import {noi,hop,tay,chan,XUOI} from '../../../nhan-vat/kho/dan.js';
export default {ma:'KM089',ten:'cao thủ lửa',loai:'nguoi',
 dung(o={}){const G=new THREE.Group();G.userData.khop={};
  const th=new K();th.cot(22,44,y=>noi(y,[[22,6.1],[33,5.8999999999999995],[40,7.0],[44,3.4]]),y=>noi(y,[[22,3.9],[40,3.8],[44,2.9]]),(x,y,z)=>y<25?'#5e2418':((x,y,z)=>y<28?'#ffd23a':(y<34?'#f2621b':'#c93a2a'))(x,y,z),4);G.add(th.ra());
  const va=new K();va.cot(17,24,y=>6.8-(y-17)*.06,y=>4.6-(y-17)*.08,'#8e2434',4);G.add(va.ra());
  const co=new K();co.cot(43,47,2.5,2.4,'#d9a878',4);G.add(co.ra());
  chan(G,{quan:'#5e2418',giay:'#3a1a12',rong:2.8});tay(G,{da:'#d9a878',ao:(x,y,z)=>y<28?'#ffd23a':(y<34?'#f2621b':'#c93a2a'),vien:'#8e2434',t:o.t||[XUOI(-1),XUOI(1)],vai:8.5,day:2.3});
  const dd=new K();dd.cot(26,29,7.2,4.7,'#26303c',3.6);G.add(dd.ra());
  const lt=new K();lt.cot(22,30,4.6,4.6,'#f2621b',2.8,13,5);lt.cot(30,37,3,3,'#ffa02c',2.8,13,5);lt.cot(37,42,1.8,1.8,'#ffd23a',2.6,13,5);G.add(lt.ra());
  const h=hop('#d9a878');
  const toc=new K();toc.cot(9,15,y=>y<13?6.9:13-y+6.4,y=>y<13?6.5:13-y+6.0,(x,y,z)=>z>1&&y<11&&Math.abs(x)<6?undefined:h.co(x,y,z)?undefined:'#8e2434',5);
  for(let i=0;i<12;i++)toc.cot(10-i,11-i,2.6-i*.1,2.6-i*.1,'#8e2434',2.8,0,-7-Math.round(Math.sin(i*.4)*2));
  const H=nh([0,46,.2],nguQuan({cx:o.cx||'cuoi',mauMay:'#8e2434'}),h.ra(),toc.ra());G.add(H);G.userData.khop.dau=H;
  return gomTren(G);}};
